import fastify from "fastify";
import fs from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
import fastifyWebsocket from "@fastify/websocket";
import fastifyStatic from "@fastify/static";
import { handleWss } from "./handleWss.js";
import { openDB } from "../db/connections.ts";
import cookie from "@fastify/cookie";

const app = fastify({
  logger: {
    transport: {
      target: "pino-pretty",
    },
  },
  https: {
    key: fs.readFileSync("/app/certs/server.key"),
    cert: fs.readFileSync("/app/certs/server.crt"),
  },
});

const { db } = openDB();
app.decorate("db", db);
app.register(cookie, { secret: process.env.SESSION_SECRET });

async function start() {
  /* gestion des websockets */
  await app.register(fastifyWebsocket);
  handleWss(app);

  /* gestion fichiers statiques */
  const __filename = fileURLToPath(import.meta.url);
  const __dirname = dirname(dirname(dirname(__filename)));
  console.log(__dirname);
  await app.register(fastifyStatic, {
    root: join(__dirname, "public"),
  });

  /* ROUTES */
  app.get("/name/:id", (req) => {
    app.log.info(req.params);
  });
  app.get("/debug/users", () => {
//   app.db.prepare("INSERT INTO users (email, username) VALUES ('morty@gmail.com', 'morty')").all();
  const stmt = app.db.prepare("SELECT user_id, email, username FROM users");
  app.log.info({ reader: stmt.reader }, "users stmt");
  return stmt.all(); // doit marcher si reader === true
  });
  // GET /debug/messages?sender=1&receiver=2
	app.get("/debug/messages", (req) => {
	const { sender, receiver } = req.query ?? {};
	const sql = `
		SELECT msg_id, sender_id, receiver_id, content, created_at
		FROM messages
		WHERE (? IS NULL OR sender_id = ?)
		AND (? IS NULL OR receiver_id = ?)
		ORDER BY created_at ASC
		LIMIT 100
	`;
	return app.db.prepare(sql).all(
		sender ?? null, sender ?? null,
		receiver ?? null, receiver ?? null
	);
	});

  /* demarrage serv */
  await app.listen({ port: 443, host: "0.0.0.0" });
  console.log("up on https://localhost");
}

start().catch(err => { 	
  app.log.error(err);
  process.exit(1);
});

["SIGINT", "SIGTERM"].forEach((signal) => {
  process.on(signal, async () => {
    await app.close();
    console.log("[server] down")
    process.exit(0);
  })
});
