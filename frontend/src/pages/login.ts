export function Login(): string {
  return `
  <div class="w-screen h-screen flex items-center justify-center bg-[#e5a938]">
    <div class="flex flex-col items-center p-10 rounded-2xl text-[#e5a938] bg-gray-700 shadow-md shadow-white w-3/4 h-3/4"> 
  	  <h1 class="text-4xl m-3" style="font-family: 'Atari'">
	  	SIGN IN
	  </h1>
	  <p>PAGE USELESS QUI VA DISPARAITRE</p>
	<img src="/public/logo/logo.png" alt="Logo" class="h-20 w-auto">
	</div>
  </div>`;
}

export function LoginAfterRender(): void {

  console.log("Login page loaded");
}
