import { NotLogged } from "../components/NotLogged.js";
import { config } from "../components/gameConfig.js";
import { GameRenderer } from "../components/gameRenderer.js";
import { state, ball, paddle1, paddle2, updateState, resetGame } from "../components/gameLogic.js";

export function Game(): string {
  let isLogged: boolean = true;

  const loggedContent: string = `
    <canvas id="gameCanvas" class="w-full h-full bg-gray-700 rounded-2xl"></canvas>
	<div id="overlay" class="absolute inset-0 flex items-center justify-center ${state.gameOver ? "" : "hidden"}">
	  <h1 class="text-4xl text-[#e5a938]" style="font-family: 'Atari'"></h1>
	</div>
  `;

  return `
  <div class="w-screen h-screen flex items-center justify-center bg-gray-700 md:bg-[#e5a938] lg:bg-[#e5a938]">
    <div id="game-screen" class="flex flex-col items-center  rounded-2xl text-[#e5a938] bg-gray-700 md:shadow-md lg:shadow-md relative shadow-[#e58638] w-3/4 h-3/4"> 

    ${
      isLogged
        ? loggedContent
        : `<h1 class="sm:text-3xl md:text-4xl lg:text-4xl m-3 text-center" style="font-family: 'Atari'">
          GAME
        </h1>` + NotLogged()
    }
	</div>
  </div>`;
}

export function GameAfterRender(): void {
  const canvas = document.getElementById("gameCanvas") as HTMLCanvasElement;
  const overlay = document.getElementById("overlay") as HTMLDivElement;
  const overlayText = overlay?.querySelector("h1");

  if (!canvas) {
  	  console.error("Canvas not found")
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
  }

  const hideOverlay = () => {
	overlay?.classList.add("hidden");
  }

  const renderer = new GameRenderer(canvas);

 const resizeCanvas = () => {
  const dpr = window.devicePixelRatio || 1;
  const dimensions = canvas.getBoundingClientRect();
  const newWidth = Math.round(dimensions.width * dpr);
  const newHeight = Math.round(dimensions.height * dpr);
  if (canvas.width !== newWidth || canvas.height !== newHeight) {
	canvas.width = newWidth;
	canvas.height = newHeight;
	config.canvasWidth = newWidth;
	config.canvasHeight = newHeight;

	const ctx = canvas.getContext("2d");
  	if (ctx) {
		ctx.scale(dpr,dpr);
	}

    console.log('Canvas resized:', config.canvasWidth, config.canvasHeight);
  }
  
  function gameLoop () : void {
	if (state.gameOver) {
		if (state.winner) {
			showOverlay(`PLAYER ${state.winner.toUpperCase()} WON`);
		} else {
			showOverlay("PRESS SPACE TO START")
		}
	} else {
		handleInput();
		updateState(state, paddle1, paddle2, ball, config);
		hideOverlay();
	}

	renderer.draw(state, paddle1, paddle2, ball);
  	requestAnimationFrame(gameLoop);
  }

  gameLoop();
  };

  const resizeObserver = new ResizeObserver(() => {
  resizeCanvas();
});

  resizeObserver.observe(canvas);
  resizeCanvas();
  console.log("Game page loaded");
}
