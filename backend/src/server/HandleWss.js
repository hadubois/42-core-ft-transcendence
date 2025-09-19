import fastifyWebsocket from "@fastify/websocket";
import { handleChatWss } from "./ChatHandler.js";

export function handleWss(app) {
	let ClientsMap = new Map();

	app.get("/wss", { websocket: true }, (connection, req) => {
		const ws = connection;

		let username = "HarifGoat"; /* RECUPERER L'ID Via l'auth 42 */
		ClientsMap.set(ws, username);

		ws.on("message", (raw) => {
			const msg = JSON.parse(raw.toString());
			if (msg.type === "chat")
				handleChatWss(ws, raw, username, ClientsMap);
			if (/^game/.test(msg.type))
				ws.send(JSON.stringify({type: msg.type}))
			else {
				ws.send(JSON.stringify({type: "invalid type " + msg.type}))
			}
		});

		ws.on("close", () => {
			ClientsMap.delete(ws);
			app.log.info("[ws] close")
		});

		ws.send(JSON.stringify({ type: "hello", data: "Hello from [server]" }))
	});
}