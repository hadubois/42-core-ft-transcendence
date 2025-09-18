export async function createGameID(): Promise<void> {
  const response = await fetch("/api/games", { method: "POST" });
  if (!response.ok) {
    throw new Error("Impossible de créer la partie");
  }
  const data = await response.json();
  const gameId = data.id;

  window.location.hash = `#/lobby/${gameId}`;
}

export async function joinLobby(gameId: string): Promise<void> {
  const response = await fetch(`/api/games/${gameId}/join`, { method: "POST" });
  if (!response.ok) throw new Error("Impossible de rejoindre la partie");

  window.location.hash = `#/lobby/${gameId}`;
}

// buttonCreateGame.addEventListener('click', () => {
//   createGame();
// });
