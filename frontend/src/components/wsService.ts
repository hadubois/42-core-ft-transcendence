import { setConnection } from "../main.js";
import { appendMessage } from "../pages/chat.js";
import { lobbyRouter } from "../pages/lobby.js";
import { tournamentRouter } from "./tournament/tournamentRouter.js";

export let ws: WebSocket | null = null;

export function setWs(newWs: WebSocket | null) {
  ws = newWs;
}

export function getWs(): WebSocket | null {
  return ws;
}

export function initWebSocket(): Promise<WebSocket> {
  if (ws && ws.readyState === WebSocket.OPEN) {
    return Promise.resolve(ws);
  }

  if (ws && ws.readyState === WebSocket.CONNECTING) {
    return new Promise((resolve, reject) => {
      ws!.addEventListener("open", () => resolve(ws!));
      ws!.addEventListener("error", () => reject(new Error("WebSocket error")));
    });
  }

  ws = new WebSocket("wss://" + location.host + "/wss");

  return new Promise((resolve, reject) => {
    ws!.onopen = () => {
      setConnection(true);
      resolve(ws!);
    };

    ws!.onmessage = (raw) => {
      const msg = JSON.parse(raw.data);

      switch (msg.type) {
        case "ping":
          console.log(msg.data);
          ws!.send(JSON.stringify({ type: "pong", data: "[client] pong" }));
          break;

        case "chat":
          appendMessage(msg);
          break;

        case "error":
          console.debug(msg.data);
          break;

        default:
          if (/^game_/.test(msg.type)) lobbyRouter(msg);
          else if (/^tournament_/.test(msg.type))
            tournamentRouter(msg);
          else console.debug("[client] Unknown message type: " + msg.type);
      }
    };

    ws!.onerror = () => {
      reject(new Error("Can not connect to server."));
    };

    ws!.onclose = () => {
      setConnection(false);
    };
  });
}
