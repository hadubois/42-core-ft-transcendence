import { initWebSocket } from "./wsService.js";

export let ws: WebSocket | null = null;

export function logUser(): void {
  initWebSocket()
    .then((socket) => { ws = socket; })
    .catch((err) => {
      console.error("initWebSocket failed:", err);
      ws = null;
    });
}

logUser();

export function checkLogged(): boolean {
  return !!(ws && ws.readyState === WebSocket.OPEN);
}
