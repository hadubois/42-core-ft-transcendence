import { PaddleDOM } from "../components/PaddleDOM.js";
import { MiddleLine } from "../components/MiddleLine.js";

export function Game(): string {
  let isLogged: boolean = true;

  if (isLogged) {
    return `
  <div class="w-screen h-screen flex items-center justify-center bg-gray-700 md:bg-[#e5a938] lg:bg-[#e5a938]">
    <div class="flex flex-col items-center p-10 rounded-2xl text-[#e5a938] bg-gray-700 md:shadow-md lg:shadow-md relative shadow-[#e58638] w-3/4 h-3/4"> 
		<div class="grid grid-cols-2 w-3/4 absolute text-center">
		  <p style="font-family: 'Pong-score'" class="text-6xl  text-white">0</p>
		  <p style="font-family: 'Pong-score'" class="text-6xl text-white">0</p>
		</div>

    ${PaddleDOM("paddle1", "left")}
    ${PaddleDOM("paddle2", "right")}

	${MiddleLine()}
	
	</div>
  </div>`;
  } else {
    return `
	    <div class="w-screen h-screen flex items-center justify-center bg-gray-700 md:bg-[#e5a938] lg:bg-[#e5a938]">
      <div class="flex flex-col items-center p-10 rounded-2xl text-[#e5a938] bg-gray-700 md:shadow-md lg:shadow-md shadow-[#e58638] w-3/4 h-3/4"> 

        <h1 class="sm:text-3xl md:text-4xl lg:text-4xl m-3 text-center" style="font-family: 'Atari'">
          GAME
        </h1>

        <div class="flex flex-col items-center justify-center h-full w-full">
          <p class="sm:text-2xl md:text-3xl lg:text-3xl m-10 font-semibold text-center">
            Please login to access this page!
          </p>
          <a href="https://developers.google.com/identity/protocols/oauth2?hl=fr" 
            class="bg-blue-600 rounded-xl p-2 text-white font-semibold shadow-gray-700 shadow-md w-52 text-center">
            Connect with Google
          </a>
        </div>

	  <a href="/" aria-label="home">
      	<img src="/public/logo/logo.png" alt="Logo" class="h-12 sm:h-20 w-auto mt-6">
	  </a>

      </div>
    </div>`;
  }
}

export function GameAfterRender(): void {
  const paddle1 = document.getElementById("paddle1") as HTMLDivElement;
  const paddle2 = document.getElementById("paddle2") as HTMLDivElement;

  let paddle1Y = window.innerHeight / 2 - 80;
  let paddle2Y = window.innerHeight / 2 - 80;

  const updatePaddles = () => {
    paddle1.style.top = `${paddle1Y}px`;
    paddle2.style.top = `${paddle2Y}px`;
  };

  document.addEventListener("keydown", (e) => {
    if (e.key == "ArrowUp") paddle2Y -= 20;
    if (e.key == "ArrowDown") paddle2Y += 20;
    if (e.key == "w") paddle1Y -= 20;
    if (e.key == "s") paddle1Y += 20;
    updatePaddles();
  });

  updatePaddles();
  console.log("Game page loaded");
}
