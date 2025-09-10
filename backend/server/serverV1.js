import Fastify from "fastify";
import websocket from "@fastify/websocket";
import { readFile } from "fs/promises";

const fastify = Fastify();
await fastify.register(websocket);

const clients = new Set();
let id = 0;


fastify.get("/", async (req, reply) => {
  const buf = await readFile("./public/index.html");
  return reply.type("text/html").send(buf);
});

fastify.get("/ws", { websocket: true }, (connection, req) => {
  connection.socket.send("[server] ft_transcendance v.1.0");

  connection.id = id++;
  clients.add(connection);

  broadcast(`[server] client ${connection.id} just arrived`, connection);

  connection.socket.on("message", (msg) => {
      broadcast(`[client ${connection.id}] ${msg.toString()}`, connection);
  });

  connection.socket.on("close", () => {
    clients.delete(connection);
    broadcast(`[server] client ${connection.id} just left`, connection);
  });


  /* Gestion d'erreurs */
  connection.socket.on("error", (err) => {
    console.log(`[server] error on client ${connection.id}: ${err.message}`);
  });
  process.on("uncaughtException", (err) => {
    console.error("[server] uncaught exception:", err);
  });
  process.on("unhandledRejection", (err) => {
    console.error("[server] unhandled rejection:", err);
  });
});

/* fermer proprement */
["SIGINT", "SIGTERM"].forEach((signal) => {
  process.on(signal, async () => {
    await fastify.close();

    console.log(" ") // bricolage pour /n
    console.log("[server] down")
    process.exit(0);
  })
});

/* Démarrer le serveur */
const start = async () => {
  try {
    await fastify.listen({ port: 3000, host: '0.0.0.0' });
    console.log("[server] up")
  } catch (err) {
    fastify.log.error(err)
    process.exit(1)
  }
}

start();

/* UTILS */
function broadcast(msg, exclude = null) {
  console.log(msg);
  clients.forEach(client => {
    if (client !== exclude)
      client.socket.send(msg)
  });
}