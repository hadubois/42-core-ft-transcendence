import { initWebSocket } from "./wsService.js";

export let ws: WebSocket | null = null;

export function logUser(): void {
  // AUTH;
  ws = initWebSocket();
}

logUser();

export function checkLogged(): boolean {
  if (ws && ws.readyState === WebSocket.OPEN) {
    return true;
  } 
  return false;
}
