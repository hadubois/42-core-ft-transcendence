import fastifyWebsocket from "@fastify/websocket";
import { handleChatWss } from "./ChatHandler.js";


export  function handleWss(app) {
  let ClientsMap = new Map();
  app.get("/wss", { websocket: true }, (connection, req) => {
    const ws = connection;

	let username = "HarifGoat"; /* RECUPERER L'ID Via l'auth 42 */ 
    ws.on("message", (raw) => {
		ClientsMap.set(ws, username);
		console.log("Came here " + raw);
      	const msg = JSON.parse(raw.toString());
      	if (msg.type === "chat")
			handleChatWss(ws, raw, username, ClientsMap);
	//   if (msg.type == "game")
		/* ta fonction pour gerer la game */
	});

    ws.on("close", () => {
		ClientsMap.delete(ws);
		app.log.info("[ws] close")
  	});
    ws.send(JSON.stringify({type: "hello", data: "Hello from [server]"}))
  });
}


