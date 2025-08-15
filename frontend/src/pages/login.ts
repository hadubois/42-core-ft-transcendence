export function Login(): string {
  return `
  <div class="w-screen h-screen flex items-center justify-center bg-[#e5a938]">
    <div class="flex flex-col items-center p-10 rounded-2xl text-[#e5a938] bg-gray-700 shadow-md shadow-white w-3/4 h-3/4"> 
  	  <h1 class="text-4xl m-3" style="font-family: 'Atari'">
	  	HELLO WORLD
	  </h1>
	  <p class="text-3xl" style="font-family: 'Atari'">
	  	A 42 PONG GAME
	  </p>
	  <img src="/public/logo/logo.png" alt="Logo" class="h-20 w-auto">
	</div>
  </div>`;
}

export function LoginAfterRender(): void {
  //   const left = document.getElementById("paddle-left");
  //   const right = document.getElementById("paddle-right");
  //   const ball = document.getElementById("ball");

  //   if (left) left.innerHTML = PaddleDOM();
  //   if (right) right.innerHTML = PaddleDOM();
  //   if (ball) ball.innerHTML = BallDOM();
  console.log("Login page loaded");
}
