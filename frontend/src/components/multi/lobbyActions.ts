import {
  updatePlayersDisplay,
  playersReady,
  setCreatingGame,
  setJoiningGame,
  getLoggedContent,
  LobbyAfterRender,
} from "../../pages/lobby.js";

export function onPlayerJoined(player: { id: string; nickname: string }) {
  playersReady.push({ ready: false, nickname: player.nickname });
  updatePlayersDisplay();
}

export function onPlayerReady(playerId: string, ready: boolean) {
  const player = playersReady.find((p:any) => p.nickname === playerId);
  if (player) {
    player.ready = ready;
    updatePlayersDisplay();
  }
}

export function onGameStarting(gameId: string) {
  window.location.hash = `#/game/${gameId}`;
}

export function onPlayerLeft(playerId: string) {
  const index = playersReady.findIndex((p: any) => p.nickname === playerId);
  if (index !== -1) {
    playersReady.splice(index, 1);
    updatePlayersDisplay();
    // console.log(`Player ${playerId} left the lobby`);
  }
}

export function onGameCreated(gameId: string) {
  // console.log(`Game created with ID: ${gameId}`);
  setCreatingGame(true);
  setJoiningGame(false);

  window.location.hash = `#/lobby/${gameId}`;

  const lobbyRoot = document.getElementById("lobbyRoot");
  if (lobbyRoot) {
    lobbyRoot.innerHTML = getLoggedContent();
    LobbyAfterRender();
  }
}

export function handleLobbyMessage(msg: any) {
  switch (msg.data.action) {
    case "player_joined":
      onPlayerJoined(msg.data.player);
      break;
    case "player_left":
      onPlayerLeft(msg.data.playerId);
      break;
    case "player_ready":
      onPlayerReady(msg.data.playerId, msg.data.ready);
      break;
    case "game_starting":
      onGameStarting(msg.data.gameId);
      break;
    case "game_created":
      onGameCreated(msg.data.gameId);
      break;
    default:
      // console.log("Unknown lobby action:", msg.data.action);
  }
}
