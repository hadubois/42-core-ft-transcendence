import fastifyWebsocket from "@fastify/websocket";

export function handleWss(app) {

  app.get("/wss", { websocket: true }, (connection, req) => {
    const ws = connection.socket;
    app.log.info("[debug] socket ctor: %s", ws.constructor.name);

    ws.on("message", (msg) => {
      app.log.info("[ws] recv: %s", msg.toString());
      if (ws.readyState === 1) ws.send("Echo: " + msg.toString());
    });

    ws.on("close", () => app.log.info("[ws] close"));
    ws.send("Bienvenue 👋");
  });
}