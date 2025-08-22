import { PaddleDOM } from "../components/PaddleDOM.js";

export function Game(): string {
  return `
  <div class="w-screen h-screen flex items-center justify-center bg-[#e5a938]">
    <div class="flex flex-col items-center p-10 rounded-2xl text-[#e5a938] bg-gray-700 shadow-md relative shadow-[#e58638] w-3/4 h-3/4"> 
	<div class="grid grid-cols-2 w-3/4 absolute text-center">
	  <p style="font-family: 'Pong-score'" class="text-6xl  text-white">0</p>
	  <p style="font-family: 'Pong-score'" class="text-6xl text-white">0</p>
	</div>

    ${PaddleDOM("paddle1", "left")}
    ${PaddleDOM("paddle2", "right")}
	
	<img src="/public/logo/logo.png" alt="Logo" class="h-20 w-auto">
	</div>
  </div>`;
}

export function GameAfterRender(): void {
  const paddle1 = document.getElementById("paddle1") as HTMLDivElement;
  const paddle2 = document.getElementById("paddle2") as HTMLDivElement;
  
  let paddle1Y = window.innerHeight / 2 - 80;
  let paddle2Y = window.innerHeight / 2 - 80;
  
  const updatePaddles = () => {
	  paddle1.style.top = `${paddle1Y}px`;
	  paddle2.style.top = `${paddle2Y}px`;
  }

  document.addEventListener("keydown", (e) => {
	if (e.key == "ArrowUp") paddle2Y -= 20;;
	if (e.key == "ArrowDown") paddle2Y += 20;;
	if (e.key == "w") paddle1Y -= 20;;
	if (e.key == "s") paddle1Y += 20;;
	updatePaddles();
  });

  updatePaddles();
  console.log("Game page loaded");
}
