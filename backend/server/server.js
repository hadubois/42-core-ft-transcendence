import fastify from "fastify";
import fs from "fs";
import fastifyStatic from "@fastify/static";
import { fileURLToPath } from "url";
import { join, dirname } from "path";
import fastifyWebsocket from "@fastify/websocket"

/* initialisation serveur/plugins */
const app = fastify({
  /*
  logger: {
    transport: {
      target: "pino-pretty",
    },
  },
  */
  https: {
    key: fs.readFileSync("/certs/server.key"),
    cert: fs.readFileSync("/certs/server.crt"),
  },
});

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename)
app.register(fastifyStatic, {
  root: join(__dirname, "public"),
});

app.register(fastifyWebsocket);

/* gestion des routes/hooks */

/* lancer/arreter serveur */
const start = async () => {
  try {
    await app.listen({ port: 443, host: '0.0.0.0' });
    console.log("[server] up on https://localhost")
  } catch (err) {
    app.log.error(err)
    process.exit(1)
  }
}
start();

["SIGINT", "SIGTERM"].forEach((signal) => {
  process.on(signal, async () => {
    await app.close();
    console.log("[server] down")
    process.exit(0);
  })
});