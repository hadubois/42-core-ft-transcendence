import { setCreatingGame, setJoiningGame } from "../../pages/lobby.js";
import { ws } from "../connect.js";

export async function createGameID(): Promise<void> {
  return new Promise((resolve, reject) => {
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(
        JSON.stringify({
          type: "lobby",
          data: {
            action: "create_game",
          },
        })
      );
      const originalHandler = ws.onmessage;
      ws.onmessage = (event) => {
        const msg = JSON.parse(event.data);
        if (msg.type === "lobby" && msg.data.action === "game_created") {
          resolve(msg.data.gameID);
          ws!.onmessage = originalHandler;
        }
      };
    } else {
      reject(new Error("WebSocket not connected"));
    }
  });
}

export async function joinLobby(gameId: string): Promise<void> {
  if (ws && ws.readyState === WebSocket.OPEN) {
    ws.send(
      JSON.stringify({
        type: "lobby",
        data: {
          action: "join_game",
          gameId: gameId,
        },
      })
    );
    setJoiningGame(false);
    setCreatingGame(true);
    window.location.hash = `#/lobby/${gameId}`;
  } else {
    throw new Error("WebSocket not connected");
  }
}
