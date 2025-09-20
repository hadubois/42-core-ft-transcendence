import { isConnected, setConnection } from "../main.js"; import { appendMessage } from "../pages/chat.js";
import { lobbyRouter } from "../pages/lobby.js";

export let ws: WebSocket | null = null;
initWebSocket().then((value) => {
    ws = value;
})

export function initWebSocket(): Promise<WebSocket> {
    const url = "wss://" + location.host + "/wss";
    const ws = new WebSocket(url);

    return new Promise((resolve, reject) => {
        ws.onopen = () => {
            setConnection(true);
            resolve(ws);
        };

        ws.onmessage = (raw) => {
            const msg = JSON.parse(raw.data);

            switch (msg.type) {
                case "ping":
                    console.log(msg.data);
                    ws.send(JSON.stringify({ type: "pong", data: "[client] pong" }))
                    break;

                case "chat":
                    appendMessage(msg);
                    break;

                case "error":
                    console.debug(msg.data);
                    break;

                default:
                    if (/^game_/.test(msg.type))
                        lobbyRouter(msg);
                    else
                        console.debug("[client] Unknow message type: " + msg.type)
            }
        };

        ws.onerror = () => {
            reject(new Error("Can not connect to server."))
        };

        ws.onclose = () => {
            setConnection(false);
        };
    })
}