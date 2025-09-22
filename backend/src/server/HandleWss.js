import fastifyWebsocket from "@fastify/websocket";
import { handleChatWss } from "./ChatHandler.js";
import { gameRouter } from "./game/router.js";

export function handleWss(app) {
	let ClientsMap = new Map();

	app.get("/wss", { websocket: true }, (connection, req) => {
		const ws = connection;

		let username = "HarifGoat"; /* RECUPERER L'ID Via l'auth 42 */
		ClientsMap.set(ws, username);

		ws.on("message", (raw) => {
			const msg = JSON.parse(raw.toString());
			switch (msg.type) {
				case "pong":
					//ws.isConnected = true;
					break;

				case "chat":
					handleChatWss(ws, raw, username, ClientsMap);
					break;

				default:
					if (/^game_/.test(msg.type))
						gameRouter(ws, msg);
					else
						ws.send(JSON.stringify({ type: "error", data: "[server] Unknow message type: " + msg.type }))
			}
		});

		ws.on("close", () => {
			ClientsMap.delete(ws);
			app.log.info("[ws] close")
		});

		ws.send(JSON.stringify({ type: "ping", data: "[server] first ping" }))
		setInterval(() => {
			ws.send(JSON.stringify({ type: "ping", data: "[server] ping" }))
		}, 1e4)

		/* Gestion d'erreurs */
		ws.on("error", (err) => {
			console.log(`[server] error on client ${connection.id}: ${err.message}`);
		});
		process.on("uncaughtException", (err) => {
			console.error("[server] uncaught exception:", err);
		});
		process.on("unhandledRejection", (err) => {
			console.error("[server] unhandled rejection:", err);
		});
	});
}