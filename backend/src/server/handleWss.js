import fastifyWebsocket from "@fastify/websocket";

export function handleWss(app) {

  app.get("/wss", { websocket: true }, (connection, req) => {
    const ws = connection.socket;
    app.log.info("[debug] socket ctor: %s", ws.constructor.name);

    ws.on("message", (raw) => {
      const msg = JSON.parse(raw.toString());
      app.log.info("[ws] recv: %s", msg.type);
      if (ws.readyState === 1) ws.send(ws.toString());
    });

    ws.on("close", () => app.log.info("[ws] close"));
    ws.send("[server] ft_transcendance vol.1");
  });
}