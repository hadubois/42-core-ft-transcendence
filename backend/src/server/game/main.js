// frontend
import { config } from "./config.js";
import { GameRenderer } from './renderer.js';
// backend
import { state, paddle1, paddle2, ball, resetGame } from './logic.js';
import { updateState } from './logic.js';

export function GameAfterRender() {
  const canvas = document.getElementById("gameCanvas");
  canvas.width = config.canvasWidth;
  canvas.height = config.canvasHeight;
  
  const renderer = new GameRenderer(canvas);

  function gameLoop() {
    updateState(state, paddle1, paddle2, ball, config);
    renderer.draw(state, paddle1, paddle2, ball);
    
    requestAnimationFrame(gameLoop);
  }

  document.addEventListener("keydown", (e) => {
    state.keys.add(e.key);
    if (e.key === " " && state.gameOver) {
      resetGame();
      state.gameOver = false;
    }
  });
  document.addEventListener("keyup", (e) => state.keys.delete(e.key));

  gameLoop();
}

GameAfterRender();