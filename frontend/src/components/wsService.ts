import { setConnection } from "../main.js";
import { appendMessage } from "../pages/chat.js";

export function initWebSocket():WebSocket {
    const url = "wss://" + location.host + "/wss";
    const ws = new WebSocket(url);
    ws.onopen = () => {
        setConnection(true);
		console.log("Connection opened");
    };

    ws.onmessage = (raw) => {
        console.log("Received raw " + raw);
        const msg = JSON.parse(raw.data);
        console.log("Received msg type == " + msg.type);
		if (msg.type === "chat")
			appendMessage(msg);
    };

    ws.onclose = () => {
       setConnection(false);
    }
    return ws;
}