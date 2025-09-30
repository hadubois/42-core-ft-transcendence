import crypto from "crypto";

function nowSec() {
  return Math.floor(Date.now() / 1000);
}
function randomBase64Url(n = 24) {
  return crypto
    .randomBytes(n)
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

export function handleRoutes(app) {
  const insState = app.db.prepare(
    "INSERT INTO oauth_states(state, redirect_to, created_at, expires_at) VALUES (?, ?, ?, ?)"
  );
  const selState = app.db.prepare(
    "SELECT state, redirect_to, expires_at FROM oauth_states WHERE state=?"
  );
  const delState = app.db.prepare("DELETE FROM oauth_states WHERE state=?");
  const upsertUser = app.db.prepare(
    "INSERT INTO users (provider_name, provider_user_id, email, username, avatar_url) VALUES ('42', @pid, @mail, @uname, @avatar)\
	ON CONFLICT(provider_name, provider_user_id) DO UPDATE SET email=excluded.email, avatar_url=excluded.avatar_url, updated_at=strftime('%s','now')"
  );
  const getUserId = app.db.prepare(
    "SELECT user_id FROM users WHERE provider_name='42' AND provider_user_id=?"
  );
  const insSession = app.db.prepare(
    "INSERT INTO sessions (session_id, user_id, expires_at, last_ip, last_ua) VALUES (?, ?, ?, ?, ?)"
  );

  // GET ------------------------------------------------------------------------------

  app.get("/api/me", async (req, reply) => {
    const cookieName = process.env.COOKIE_NAME || "session_id";
    const sid = req.cookies?.[cookieName];
    if (!sid) return reply.code(401).send({ error: "not authenticated" });

    const session = app.db
      .prepare("SELECT * FROM sessions WHERE session_id=?")
      .get(sid);
    if (!session) return reply.code(401).send({ error: "invalid session" });

    const user = app.db
      .prepare(
        "SELECT user_id, email, username, avatar_url FROM users WHERE user_id=?"
      )
      .get(session.user_id);
    if (!user) return reply.code(401).send({ error: "user not found" });
    const totalGamesResult = app.db
      .prepare(
        `
    SELECT COUNT(*) as count FROM matches
    WHERE (player1_id = ? OR player2_id = ?) AND match_status = 'finished'
  `
      )
      .get(session.user_id, session.user_id);
    const totalGames = totalGamesResult.count;
    const winsResult = app.db
      .prepare(
        `
    SELECT COUNT(*) as count FROM matches
    WHERE winner_id = ? AND match_status = 'finished'
  `
      )
      .get(session.user_id);
    const wins = winsResult.count;
    const winrate = totalGames > 0 ? Math.round((wins / totalGames) * 100) : 0;

    return reply.send({
      user_id: user.user_id,
      username: user.username,
      email: user.email,
      avatar_url: user.avatar_url,
      stats: {
        totalGames,
        wins,
        losses: totalGames - wins,
        winrate,
      },
    });
  });

//   app.get("/api/history", async (req, reply) => {
//     const cookieName = process.env.COOKIE_NAME || "session_id";
//     const sid = req.cookies?.[cookieName];
//     if (!sid) return reply.code(401).send({ error: "not authenticated" });

//     const session = app.db
//       .prepare("SELECT * FROM sessions WHERE session_id=?")
//       .get(sid);
//     if (!session) return reply.code(401).send({ error: "invalid session" });

//     const history = app.db
//       .prepare(
//         `
//     SELECT 
//       match_id,
//       player1_id,
//       player2_id,
//       winner_id,
//       started_at,
//       ended_at
//     FROM matches
//     WHERE (player1_id = ? OR player2_id = ?) AND match_status = 'finished'
//     ORDER BY ended_at DESC
//   `
//       )
//       .all(session.user_id, session.user_id);

//     const formattedHistory = history.map((m) => ({
//       matchId: m.match_id,
//       player1Id: m.player1_id,
//       player2Id: m.player2_id,
//       winnerId: m.winner_id,
//       startedAt: m.started_at,
//       endedAt: m.ended_at,
//       won: m.winner_id === session.user_id,
//     }));

//     return reply.send({ history: formattedHistory });
//   });

  app.get("/logout", async (req, reply) => {
    const cookieName = process.env.COOKIE_NAME || "session_id";
    const sid = req.cookies?.[cookieName];
    if (sid) {
      app.db.prepare("DELETE FROM sessions WHERE session_id=?").run(sid);
      reply.clearCookie(cookieName, {
        path: "/",
        httpOnly: true,
        secure: true,
        sameSite: "lax",
      });
    }
    reply.redirect("/");
  });

  // POST ------------------------------------------------------------------------------
  app.post("/api/user/avatar-url", async (req, reply) => {
    try {
      const cookieName = process.env.COOKIE_NAME || "session_id";
      const sid = req.cookies?.[cookieName];
      if (!sid) return reply.code(401).send({ error: "not authenticated" });

      const session = app.db
        .prepare("SELECT * FROM sessions WHERE session_id=?")
        .get(sid);
      if (!session) return reply.code(401).send({ error: "invalid session" });

      const { avatar_url } = req.body;
      if (!avatar_url || typeof avatar_url !== "string") {
        return reply.code(400).send({ error: "Invalid avatar URL" });
      }

      if (!avatar_url.startsWith("http")) {
        return reply
          .code(400)
          .send({ error: "Avatar URL must start with http or https" });
      }

      app.db
        .prepare(
          "UPDATE users SET avatar_url=?, updated_at=strftime('%s','now') WHERE user_id=?"
        )
        .run(avatar_url, session.user_id);

      reply.send({ success: true, avatar_url });
    } catch (err) {
      req.log.error(err);
      reply.code(500).send({ error: "Internal Server Error" });
    }
  });

  app.post("/api/user/username", async (req, reply) => {
    try {
      const cookieName = process.env.COOKIE_NAME || "session_id";
      const sid = req.cookies?.[cookieName];
      if (!sid) return reply.code(401).send({ error: "not authenticated" });

      const session = app.db
        .prepare("SELECT * FROM sessions WHERE session_id=?")
        .get(sid);
      if (!session) return reply.code(401).send({ error: "invalid session" });

      const { username } = req.body;
      if (!username || typeof username !== "string") {
        return reply.code(400).send({ error: "Invalid username" });
      }

      const existing = app.db
        .prepare("SELECT user_id FROM users WHERE username=?")
        .get(username);
      if (existing && existing.user_id !== session.user_id) {
        return reply.code(409).send({ error: "Username already taken" });
      }

      app.db
        .prepare(
          "UPDATE users SET username=?, updated_at=strftime('%s','now') WHERE user_id=?"
        )
        .run(username, session.user_id);

      reply.send({ success: true, username });
    } catch (err) {
      req.log.error(err);
      reply.code(500).send({ error: "Internal Server Error" });
    }
  });

  // 42 Oauthy2 ------------------------------------------------------------------------------

  app.get("/auth/42", async (req, reply) => {
    const authUrl = process.env["42_AUTH_URL"];
    const clientId = process.env["42_CLIENT_ID"];
    const redirectUri = process.env["42_REDIRECT_URI"];
    if (!authUrl || !clientId || !redirectUri) {
      return reply.code(500).send({ error: "server env misconfigured" });
    }

    // 1) Générer et stocker le state (TTL ~5 min)
    const state = randomBase64Url(24);
    const now = nowSec();
    const redirectTo = req.query?.redirect_to || "/"; // où revenir après login
    insState.run(state, redirectTo, now, now + 300);

    // 2) Construire l'URL de redirection vers 42
    const url = new URL(authUrl);
    url.searchParams.set("client_id", clientId);
    url.searchParams.set("redirect_uri", redirectUri);
    url.searchParams.set("response_type", "code");
    url.searchParams.set("scope", "public");
    url.searchParams.set("state", state);

    // 3) Rediriger
    return reply.redirect(url.toString());
  });

  app.get("/auth/42/callback", async (req, reply) => {
    const { code, state } = req.query;
    if (!code || !state)
      return reply.code(400).send({ error: "missing code/state" });
    const row = selState.get(state);
    if (!row) return reply.code(400).send({ error: "invalid state" });
    if (row.expires_at < nowSec()) {
      delState.run(state); // on nettoie même expiré
      return reply.code(400).send({ error: "state expired" });
    }
    delState.run(state);

    const tokenUrl = process.env["42_TOKEN_URL"];
    const clientId = process.env["42_CLIENT_ID"];
    const clientSecret = process.env["42_CLIENT_SECRET"];
    const redirectUri = process.env["42_REDIRECT_URI"];
    const meUrl = process.env["42_ME_URL"];

    if (!tokenUrl || !clientId || !clientSecret || !redirectUri || !meUrl)
      return reply.code(500).send({ error: "server env misconfigured" });

    const form = new URLSearchParams({
      grant_type: "authorization_code",
      client_id: clientId,
      client_secret: clientSecret,
      code: String(code),
      redirect_uri: redirectUri,
    });
    const tRes = await fetch(tokenUrl, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: form,
    });

    if (!tRes.ok)
      return reply.code(502).send({ error: "token exchange failed..." });
    const tokens = await tRes.json();

    const mRes = await fetch(meUrl, {
      method: "GET",
      headers: { Authorization: `Bearer ${tokens.access_token}` },
    });
    if (!mRes.ok) return reply.code(502).send({ error: "me fetch failed..." });
    const me = await mRes.json();

    // Actualisation de la DB pour users.
    upsertUser.run({
      pid: String(me.id),
      mail: me.email,
      uname: me.login,
      avatar: me?.image?.link ?? me?.image_url ?? null,
    });

    // Actualisation de la DB pour sessions.
    const userID =
      app.db
        .prepare(
          "SELECT user_id FROM users WHERE provider_user_id=? AND provider_name='42'"
        )
        .get(String(me.id))?.user_id ?? null;
    if (!userID) return reply.code(500).send({ error: "no local user row" });
    const sid = randomBase64Url(48);
    const ttl = Number(process.env.SESSION_TTL_SECONDS || 1209600);
    insSession.run(
      sid,
      userID,
      nowSec() + ttl,
      req.ip,
      req.headers["user-agent"] || ""
    );

    // Creation du cookie session_id
    const cookieName = process.env.COOKIE_NAME || "session_id";
    reply.setCookie(cookieName, sid, {
      httpOnly: true,
      secure: true,
      sameSite: "lax",
      path: "/",
      maxAge: ttl,
    });

    return reply.redirect("/");
  });

  // 42 Oauthy2 ------------------------------------------------------------------------------
}
