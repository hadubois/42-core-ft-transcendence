// flux OAuth 2.0 (URLs, state, échange code→token, profil)
import type { FastifyPluginCallback } from "fastify";
import crypto from "crypto";
import { openDB } from "../db/connections.ts";

function nowSec() { return Math.floor(Date.now() / 1000); }
function randomBase64Url(bytes = 48) {
  return crypto.randomBytes(bytes)
    .toString("base64")
    .replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/,"");
}

const oauth42Plugin: FastifyPluginCallback = (app, _opts, done) => {
  const db = openDB();

  // --- Statements SQL (better-sqlite3)
  const selState = db.prepare(
    "SELECT state, redirect_to, expires_at FROM oauth_states WHERE state=?"
  );
  const delState = db.prepare("DELETE FROM oauth_states WHERE state=?");

  // users: provider_name+provider_user_id uniques (déjà dans 001_init.sql)
  const upsertUser = db.prepare(`
    INSERT INTO users (provider_name, provider_user_id, email, username, avatar_url)
    VALUES ('42', @pid, @mail, @uname, @avatar)
    ON CONFLICT(provider_name, provider_user_id) DO UPDATE SET
      email=excluded.email,
      avatar_url=excluded.avatar_url,
      updated_at=strftime('%s','now')
  `);
  const getUserId = db.prepare(
    "SELECT user_id FROM users WHERE provider_name=? AND provider_user_id=?"
  );

  // sessions: déjà créée dans 001_init.sql (session_id, user_id, expires_at, last_ip, last_ua)
  const insSession = db.prepare(`
    INSERT INTO sessions (session_id, user_id, expires_at, last_ip, last_ua)
    VALUES (?, ?, ?, ?, ?)
  `);

  app.get("/auth/42/callback", async (req, reply) => {
    const { code, state } = req.query as { code?: string; state?: string };
    if (!code || !state) return reply.code(400).send({ error: "missing code/state" });

    // --- Vérif anti-CSRF: state
    const row = selState.get(state);
    const now = nowSec();
    if (!row || row.expires_at < now) {
      return reply.code(400).send({ error: "invalid or expired state" });
    }
    delState.run(state); // usage unique

    // --- Env (tes noms)
    const tokenUrl     = process.env["42_TOKEN_URL"]     || "https://api.intra.42.fr/oauth/token";
    const meUrl        = process.env["42_ME_URL"]        || "https://api.intra.42.fr/v2/me";
    const redirectUri  = process.env["42_REDIRECT_URI"]  || "";
    const clientId     = process.env["42_CLIENT_ID"]     || process.env["OAUTH42_CLIENT_ID"];
    const clientSecret = process.env["42_CLIENT_SECRET"] || process.env["OAUTH42_CLIENT_SECRET"];
    if (!clientId || !clientSecret) {
      app.log.error("Missing 42 client id/secret in env");
      return reply.code(500).send({ error: "server misconfigured" });
    }

    // --- Échange code -> tokens (x-www-form-urlencoded)
    const body = new URLSearchParams({
      grant_type: "authorization_code",
      client_id: clientId,
      client_secret: clientSecret,
      code: String(code),
      redirect_uri: redirectUri,
    });

    const tRes = await fetch(tokenUrl, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body
    });
    if (!tRes.ok) {
      app.log.error({ status: tRes.status, text: await tRes.text() }, "token exchange failed");
      return reply.code(502).send({ error: "token exchange failed" });
    }
    const tokens: any = await tRes.json(); // { access_token, expires_in, ... }

    // --- Profil 42
    const mRes = await fetch(meUrl, { headers: { Authorization: `Bearer ${tokens.access_token}` } });
    if (!mRes.ok) {
      app.log.error({ status: mRes.status, text: await mRes.text() }, "me fetch failed");
      return reply.code(502).send({ error: "me fetch failed" });
    }
    const me: any = await mRes.json();
    // attendu: me.id (number), me.login (string), me.email?, me.image?.link?

    // --- Upsert user local
    upsertUser.run({
      pid: String(me.id),
      mail: me.email || null,
      uname: me.login, // défini à l'insertion; on ne l'écrase pas en update
      avatar: me?.image?.link || null
    });
    const uidRow = getUserId.get("42", String(me.id));
    const userId = uidRow.user_id as number;

    // --- Créer session + cookie
    const sid = randomBase64Url(48);
    const ttl = Number(process.env.SESSION_TTL_SECONDS || "1209600"); // 14j par défaut
    insSession.run(sid, userId, now + ttl, req.ip, req.headers["user-agent"] || "");
    const cookieName = process.env.COOKIE_NAME || "session_id";
    reply.setCookie(cookieName, sid, {
      httpOnly: true,
      secure: true,
      sameSite: "lax",
      path: "/",
      maxAge: ttl
    });

    // --- Redirection finale
    return reply.redirect(row.redirect_to || "/");
  });

  done();
};

export default oauth42Plugin;
