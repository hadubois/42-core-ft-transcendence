export function Home(): string {
  return `
  <div class="w-screen h-screen flex items-center justify-center bg-[#e5a938]">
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
	  	<a href="https://thumbsup.com/cdn/shop/files/ThumbsUp_-_PONG_-_Image_1A_-_040424_-_Daniel_700x700.jpg?v=1750761333"
	  	   class="bg-[#dc4b2b] rounded-xl p-2 text-[#e3dcd4] font-semibold shadow-gray-700 shadow-md">
	  		Get Started!
	  	</a>
	  </div>
	  <img src="/public/logo/logo.png" alt="Logo" class="h-20 w-auto">
	</div>
  </div>`;
}

export function HomeAfterRender(): void {
  console.log("Home page loaded");
}