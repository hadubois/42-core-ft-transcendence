import { PaddleDOM } from "../components/PaddleDOM.js";
import { BallDOM } from "../components/BallDOM.js";

export function Home(): string {
  return `
  <div class="w-screen h-screen flex items-center justify-center bg-[#e5a938]">
	    <!-- <div id="paddle-left" class="absolute left-32 top-1/2 -translate-y-1/2"></div>
    <div id="paddle-right" class="absolute right-32 top-1/2 -translate-y-1/2"></div>
	<div id="ball" class="absolute left-1/2 top-1/2">	</div> -->
    <div class="flex flex-col items-center p-10 rounded-2xl text-[#e5a938] bg-gray-700 shadow-md shadow-white w-3/4 h-3/4"> 
  	  <h1 class="text-4xl m-3" style="font-family: 'Atari'">
	  	WELCOME TO FT_TRANSCENDANCE
	  </h1>
	  <p class="text-3xl" style="font-family: 'Atari'">
	  	A 42 PONG GAME
	  </p>
	  <div class="flex flex-col items-center justify-center h-full w-full">
	  	<p class="text-3xl m-10 font-semibold">
	  		Discover our features and enjour your experience!
	  	</p>
		<a href="#/login" data-link
   		   class="bg-blue-600 rounded-xl p-2 text-white font-semibold shadow-gray-700 shadow-md w-52 text-center">
			Connect with google
		</a>
	  </div>
	  <img src="/public/logo/logo.png" alt="Logo" class="h-20 w-auto">
	</div>
  </div>`;
}

export function HomeAfterRender(): void {
  //   const left = document.getElementById("paddle-left");
  //   const right = document.getElementById("paddle-right");
  //   const ball = document.getElementById("ball");

  //   if (left) left.innerHTML = PaddleDOM();
  //   if (right) right.innerHTML = PaddleDOM();
  //   if (ball) ball.innerHTML = BallDOM();
  console.log("Home page loaded");
}
