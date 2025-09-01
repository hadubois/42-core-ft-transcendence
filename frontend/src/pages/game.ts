import { MiddleLine } from "../components/MiddleLine.js";
import { NotLogged } from "../components/NotLogged.js";

export function Game(): string {
  let isLogged: boolean = true;

  const loggedContent: string = `
    <canvas id="gameCanvas" class="w-full h-full bg-gray-700 rounded-2xl"></canvas>

	<div class="grid grid-cols-2 w-3/4 absolute text-center">
		<p style="font-family: 'Pong-score'" class="text-6xl  text-white m-6">0</p>
		<p style="font-family: 'Pong-score'" class="text-6xl text-white m-6">0</p>
	</div>

	${MiddleLine()}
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
  if (!canvas)
	return;
  const ctx = canvas.getContext("2d");
  	if (!ctx)
	  return;

  const dimensions = canvas.getBoundingClientRect();
  canvas.width = dimensions.width;
  canvas.height = dimensions.height;

  const paddleWidth = 20, paddleHeight = 100;
  let paddle1Y = canvas.height / 2 - paddleHeight / 2;
  let paddle2Y = canvas.height / 2 - paddleHeight / 2;

  const draw = () => {
	ctx.clearRect(0, 0, canvas.width, canvas.height);
	ctx.fillStyle = 'white';
	ctx.fillRect(0, paddle1Y, paddleWidth, paddleHeight);
	ctx.fillRect(canvas.width - paddleWidth, paddle2Y, paddleWidth, paddleHeight);
  }

  const keyPressed = new Set();
  document.addEventListener("keydown", (e) => {
    keyPressed.add(e.key);
  });
  document.addEventListener("keyup", (e) => {
    keyPressed.delete(e.key);
  });

  const update = () => {
    if (keyPressed.has("ArrowUp")) paddle2Y -= 5;
    if (keyPressed.has("ArrowDown")) paddle2Y += 5;
    if (keyPressed.has("w")) paddle1Y -= 5;
    if (keyPressed.has("s")) paddle1Y += 5;

    paddle1Y = Math.max(0, Math.min(paddle1Y, canvas.height - paddleHeight));
    paddle2Y = Math.max(0, Math.min(paddle2Y, canvas.height - paddleHeight));

	draw();
    requestAnimationFrame(update);
  };

  update();
  console.log("Game page loaded");
}
