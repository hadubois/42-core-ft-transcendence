export async function createGame() {
  const response = await fetch("/api/games", { method: "POST" });
  const data = await response.json();
  const gameId = data.id;
  window.location.hash = `#/game/${gameId}`;
}

// buttonCreateGame.addEventListener('click', () => {
//   createGame();
// });
