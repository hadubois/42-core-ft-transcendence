import { PaddleDOM } from "../components/PaddleDOM.js";
import { BallDOM } from "../components/BallDOM.js";

export function Home(): string {
  let isLogged: boolean = false;

  if (isLogged) {
    return `
    <div class="w-screen h-screen flex items-center justify-center bg-[#e5a938]">
      <div class="flex flex-col items-center p-10 rounded-2xl text-[#e5a938] bg-gray-700 shadow-md shadow-[#e58638] w-3/4 h-3/4"> 

        <h1 class="sm:text-3xl md:text-4xl lg:text-4xl m-3 text-center" style="font-family: 'Atari'">
          WELCOME BACK GOOGLE NAME!
        </h1>
        
        <div class="flex flex-col gap-4 items-center justify-center h-full w-full">
          <a href="#/game" data-link
            class="rounded-xl p-2 text-[#e5a938] font-semibold shadow-gray-700 shadow-md w-52 text-center" style="font-family: 'Atari'">
            -PLAY GAME-
          </a>
          <a href="#/profile" data-link
            class="rounded-xl p-2 text-[#e5a938] font-semibold shadow-gray-700 shadow-md w-52 text-center" style="font-family: 'Atari'">
            -PROFILE-
          </a>
          <a href="#/logout" data-link
            class="rounded-xl p-2 text-[#e5a938] font-semibold shadow-gray-700 shadow-md w-52 text-center" style="font-family: 'Atari'">
            -LOGOUT-
          </a>
        </div>

	  <a href="/" aria-label="home">
      	<img src="/public/logo/logo.png" alt="Logo" class="h-12 sm:h-20 w-auto mt-6">
	  </a>

      </div>
    </div>`;
  } else {
    return `
    <div class="w-screen h-screen flex items-center justify-center bg-[#e5a938]">
      <div class="flex flex-col items-center p-10 rounded-2xl text-[#e5a938] bg-gray-700 shadow-md shadow-[#e58638] w-3/4 h-3/4"> 

        <h1 class="sm:text-3xl md:text-4xl lg:text-4xl m-3 text-center" style="font-family: 'Atari'">
          WELCOME TO FT_TRANSCENDANCE
        </h1>
        <p class="sm:text-2xl md:text-3xl lg:text-3xl" style="font-family: 'Atari'">
          A 42 PONG GAME
        </p>

        <div class="flex flex-col items-center justify-center h-full w-full">
          <p class="sm:text-2xl md:text-3xl lg:text-3xl m-10 font-semibold text-center">
            Discover our features and enjoy your experience!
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


export function HomeAfterRender(): void {
    // const left = document.getElementById("paddle-left");
    // const right = document.getElementById("paddle-right");
    // const ball = document.getElementById("ball");

    // if (left) left.innerHTML = PaddleDOM();
    // if (right) right.innerHTML = PaddleDOM();
    // if (ball) ball.innerHTML = BallDOM();
  console.log("Home page loaded");
}
