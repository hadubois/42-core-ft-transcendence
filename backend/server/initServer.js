import fastify from "fastify";
import fs from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
import fastifyWebsocket from "@fastify/websocket";
import fastifyStatic from "@fastify/static";
import { handleWss } from "./handleWss.js";

const app = fastify({
  logger: {
    transport: {
      target: "pino-pretty",
    },
  },
  https: {
    key: fs.readFileSync("/certs/server.key"),
    cert: fs.readFileSync("/certs/server.crt"),
  },
});

async function start() {
  /* gestion des websockets */
  await app.register(fastifyWebsocket);
  handleWss(app);

  /* gestion fichiers statiques */
  const __filename = fileURLToPath(import.meta.url);
  const __dirname = dirname(__filename);
  await app.register(fastifyStatic, {
    root: join(__dirname, "public"),
  });

  /* ROUTES */
  app.get("/name/:id", (req) => {
    app.log.info(req.params);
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