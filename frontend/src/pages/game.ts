import { NotLogged } from "../components/NotLogged.js";
import { config } from "../components/gameConfig.js";
import { GameRenderer } from "../components/gameRenderer.js";
import {
  state,
  ball,
  paddle1,
  paddle2,
  updateState,
  resetGame,
} from "../components/gameLogic.js";
import { MiddleLine } from "../components/MiddleLine.js";
import { t } from "../main.js";

export function Game(): string {
  let isLogged: boolean = true;

  const loggedContent: string = `
	<div class="relative w-full h-full">
  	  <div class="absolute top-0 left-0 grid grid-cols-2 w-full px-4 py-6 text-white text-6xl font-bold z-10" style="font-family: 'Pong-Score'">
    	<div class="flex justify-center items-center">
      	  <span id="score1">0</span>
    	</div>
    	<div class="flex justify-center items-center">
    	  <span id="score2">0</span>
    	</div>
      </div>

  	  <canvas id="gameCanvas" class="w-full h-full bg-gray-700 rounded-2xl"></canvas>
 	  <div id="middle-line">${MiddleLine()}</div>
   	  <div id="overlay" class="absolute inset-0 flex items-center justify-center ${
        state.gameOver ? "" : "hidden"
      }">
	    <h1 class="text-4xl text-[#e5a938]" style="font-family: 'Atari'"></h1>
	  </div>
	</div>
	`;

  return `
  <div class="w-screen h-screen flex items-center justify-center bg-gray-700 md:bg-[#e5a938] lg:bg-[#e5a938]">
    <div id="game-screen" class="flex flex-col items-center  rounded-2xl text-[#e5a938] bg-gray-700 relative w-3/4 h-3/4"> 

    ${
      isLogged
        ? loggedContent
        : `<h1 class="sm:text-3xl md:text-4xl lg:text-4xl m-3 text-center" style="font-family: 'Atari'">
          ${t("game.game")}
        </h1>` + NotLogged()
    }
	</div>
  </div>`;
}

export function GameAfterRender(): void {
  const canvas = document.getElementById("gameCanvas") as HTMLCanvasElement;
  const overlay = document.getElementById("overlay") as HTMLDivElement;
  const overlayText = overlay?.querySelector("h1");
  const score1El = document.getElementById("score1") as HTMLSpanElement;
  const score2El = document.getElementById("score2") as HTMLSpanElement;
  const middleLine = document.getElementById("middle-line") as HTMLDivElement;

  if (!canvas) {
    console.error("Canvas not found");
    return;
  }

  const keyPressed = new Set<String>();
  document.addEventListener("keydown", (e) => {
    keyPressed.add(e.key);
  });
  document.addEventListener("keyup", (e) => {
    keyPressed.delete(e.key);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === " ") {
      if (state.gameOver) {
        resetGame(state, paddle1, paddle2, ball, config);
        overlay?.classList.add("hidden");
      }
    }
  });

  const handleInput = () => {
    paddle1.velocityY = 0;
    paddle2.velocityY = 0;

    if (keyPressed.has("w")) paddle1.velocityY = -config.paddleVelocityY;
    if (keyPressed.has("s")) paddle1.velocityY = config.paddleVelocityY;
    if (keyPressed.has("ArrowUp")) paddle2.velocityY = -config.paddleVelocityY;
    if (keyPressed.has("ArrowDown")) paddle2.velocityY = config.paddleVelocityY;
  };

  const showOverlay = (message: string) => {
    if (overlay && overlayText) {
      overlayText.textContent = message;
      overlay.classList.remove("hidden");
    }
  };

  const hideOverlay = () => {
    overlay?.classList.add("hidden");
  };

  const renderer = new GameRenderer(canvas);

  const handleReload = () => {
    if (!state.gameOver) {
      event?.preventDefault();
    }
  };

  window.addEventListener("beforeunload", handleReload);

  const resizeCanvas = () => {
    const dpr = window.devicePixelRatio || 1;
    const dimensions = canvas.getBoundingClientRect();

    const newWidth = Math.round(dimensions.width * dpr);
    const newHeight = Math.round(dimensions.height * dpr);

    if (canvas.width !== newWidth || canvas.height !== newHeight) {
      canvas.width = newWidth;
      canvas.height = newHeight;

      config.canvasWidth = dimensions.width;
      config.canvasHeight = dimensions.height;

      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }

      paddle1.x = config.paddleMargin;
      paddle1.y = config.canvasHeight / 2 - paddle1.height / 2;
      paddle2.x = config.canvasWidth - paddle2.width - config.paddleMargin;
      paddle2.y = config.canvasHeight / 2 - paddle2.height / 2;
      console.log("Canvas resized:", config.canvasWidth, config.canvasHeight);
    }
  };

  function gameLoop(): void {
    if (middleLine) {
      if (state.gameOver) {
        middleLine.classList.add("hidden");
      } else {
        middleLine.classList.remove("hidden");
      }
    }
    if (state.gameOver) {
      if (state.winner) {
        showOverlay(
          t("game.playerWins").replace("{{player}}", state.winner.toUpperCase())
        );
      } else {
        showOverlay(t("game.start"));
      }
    } else {
      handleInput();
      updateState(state, paddle1, paddle2, ball, config);
      hideOverlay();
    }

    score1El.textContent = String(state.score1);
    score2El.textContent = String(state.score2);
    renderer.draw(state, paddle1, paddle2, ball);
    requestAnimationFrame(gameLoop);
  }

  gameLoop();

  const resizeObserver = new ResizeObserver(() => {
    resizeCanvas();
  });

  resizeObserver.observe(canvas);
  resizeCanvas();
  console.log("Game page loaded");
}
