import { NotLogged } from "../components/NotLogged.js";
import { config } from "../components/gameConfig.js";
import { GameRenderer } from "../components/gameRenderer.js";
import { state, ball, paddle1, paddle2, updateState } from "../components/gameLogic.js";

export function Game(): string {
  let isLogged: boolean = true;

  const loggedContent: string = `
    <canvas id="gameCanvas" class="w-full h-full bg-gray-700 rounded-2xl"></canvas>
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

  const handleInput = () => {
	paddle1.y = 0;
	paddle2.y = 0;

	// Catch bien l'input mais le remet a 0 instant, il bouge puis reprend sa position initiale
    if (keyPressed.has("ArrowUp")) paddle2.y -= 5;
    if (keyPressed.has("ArrowDown")) paddle2.y += 5;
    if (keyPressed.has("w")) paddle1.y -= 5;
    if (keyPressed.has("s")) paddle1.y += 5;
  };

  const renderer = new GameRenderer(canvas);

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
		ctx.scale(dpr,dpr);
	}

    console.log('Canvas resized:', config.canvasWidth, config.canvasHeight);
  }
  
  function gameLoop () : void {
	handleInput();
  	updateState(state, paddle1, paddle2, ball, config);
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
