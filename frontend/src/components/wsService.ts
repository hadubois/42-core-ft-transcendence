import { isConnected, setConnection } from "../main.js";
import { appendMessage } from "../pages/chat.js";

export function initWebSocket(): Promise<WebSocket> {
    const url = "wss://" + location.host + "/wss";
    const ws = new WebSocket(url);
    return new Promise((resolve, reject) => {
        ws.onopen = () => {
            setConnection(true);
            console.log("Connection opened");
            resolve(ws);
        };

        ws.onmessage = (raw) => {
            const msg = JSON.parse(raw.data);
            console.log("Received msg type == " + msg.type);
            if (msg.type === "chat")
                appendMessage(msg);
        };

        ws.onerror = () => {
            reject(new Error("Can not connect to server."))
        }

        ws.onclose = () => {
            setConnection(false);
        }
    })
}