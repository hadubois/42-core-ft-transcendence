import fastifyWebsocket from "@fastify/websocket";

export function handleWss(app) {

  app.get("/wss", { websocket: true }, (connection, req) => {
    const ws = connection;

    ws.on("message", (raw) => {
      const msg = JSON.parse(raw.toString());
      app.log.info("[ws] recv: %s", msg.type);
      if (msg.type === "chat")
        ws.send(JSON.stringify({ type: "chat", data: "[echo]" + msg.data }))
    });

    ws.on("close", () => app.log.info("[ws] close"));
    ws.send(JSON.stringify({type: "hello", data: "Hello from [server]"}))
  });
}