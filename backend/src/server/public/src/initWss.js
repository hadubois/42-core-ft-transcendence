import { toChatBox } from "./handleChat.js"
export function initWebSocket(type, alias) {
    const url = "wss://" + location.host + "/wss";
    const ws = new WebSocket(url);

    ws.onopen = () => {
        ws.send(JSON.stringify({ type, name: alias }));
    };

    ws.onmessage = (raw) => {
        const msg = JSON.parse(raw.data);
        if (msg.type === "chat")
            toChatBox(ws, msg.data)
    };
    return ws;
}