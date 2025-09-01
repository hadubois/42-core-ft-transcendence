import { PaddleDOM } from "../components/PaddleDOM.js";
import { MiddleLine } from "../components/MiddleLine.js";
import { NotLogged } from "../components/NotLogged.js";

export function Game(): string {
  let isLogged: boolean = true;

  const loggedContent: string = `
  		<div class="grid grid-cols-2 w-3/4 absolute text-center">
		  <p style="font-family: 'Pong-score'" class="text-6xl  text-white">0</p>
		  <p style="font-family: 'Pong-score'" class="text-6xl text-white">0</p>
		</div>

    ${PaddleDOM("paddle1", "left")}
    ${PaddleDOM("paddle2", "right")}

	${MiddleLine()}
	
  `;

  return `
  <div class="w-screen h-screen flex items-center justify-center bg-gray-700 md:bg-[#e5a938] lg:bg-[#e5a938]">
    <div id="game-screen" class="flex flex-col items-center p-10 rounded-2xl text-[#e5a938] bg-gray-700 md:shadow-md lg:shadow-md relative shadow-[#e58638] w-3/4 h-3/4"> 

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
// GAME SCREEN SIZE FOR BACK
  const gameScreen = document.getElementById("game-screen") as HTMLDivElement;
  if (gameScreen) {
	const dimensions = gameScreen.getBoundingClientRect();
  	console.log("Dimensions à envoyer au backend :", dimensions);
  }

// PADDLE MANAGEMENT
  const paddle1 = document.getElementById("paddle1") as HTMLDivElement;
  const paddle2 = document.getElementById("paddle2") as HTMLDivElement;

  let paddle1Y = window.innerHeight / 2 - 80;
  let paddle2Y = window.innerHeight / 2 - 80;

  const updatePaddles = () => {
    paddle1.style.top = `${paddle1Y}px`;
    paddle2.style.top = `${paddle2Y}px`;
  };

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

    updatePaddles();
    requestAnimationFrame(update);
  };

  update();
  console.log("Game page loaded");
}
