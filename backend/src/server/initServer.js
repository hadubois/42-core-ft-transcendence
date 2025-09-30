import fastify from "fastify";
import fs from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
import fastifyWebsocket from "@fastify/websocket";
import fastifyStatic from "@fastify/static";
import { handleWss } from "./HandleWss.js";
import { openDB } from "../db/connections.ts";
import cookie from "@fastify/cookie";
import { handleRoutes } from './routes.js';
import { setupApiRoutes } from './api.js';

const app = fastify({
  logger: false
  /*{
    transport: {
      target: "pino-pretty",
    },
  }
	*/,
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

	// OAuth 42 + other routes in routes.js
	handleRoutes(app);
	setupApiRoutes(app);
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
