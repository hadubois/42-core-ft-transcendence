import fastify from "fastify";
import fs from "fs";

/* initialisation serveur/plugins */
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

/* gestion des routes/hooks */
app.get("/", async (req, reply) => {
  return { hello: "world" };
});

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