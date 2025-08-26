export function Profile(): string {
  let isLogged: boolean = true;

  if (isLogged) {
    return `
  <div class="w-screen h-screen flex items-center justify-center bg-gray-700 md:bg-[#e5a938] lg:bg-[#e5a938]">
    <div class="flex flex-col items-center p-10 rounded-2xl text-[#e5a938] bg-gray-700 md:shadow-md lg:shadow-md shadow-[#e58638] w-3/4 h-3/4"> 
      <h1 class="sm:text-3xl md:text-4xl lg:text-4xl m-3 text-center pb-20" style="font-family: 'Atari'">
        PROFILE
      </h1>

      <div class="flex flex-col sm:flex-row flex-1 justify-center items-center sm:items-start w-full gap-6 sm:gap-12 px-4 sm:px-10" style="font-family: 'Atari'">
        
        <div class="flex flex-col items-center justify-center lg:pr-10">
          <img src="https://avatar.iran.liara.run/public" class="w-28 h-28 sm:w-36 sm:h-36 rounded-full object-cover"/>	
          
          <label 
            for="avatar-upload"
            class="mt-4 text-sm sm:text-base flex justify-center items-center text-center bg-[#d9a43b] text-[#353c4a] rounded-full w-40 sm:w-52 h-8 hover:bg-yellow-100 cursor-pointer transition">
            New picture
          </label>
          <input id="avatar-upload" type="file" accept="image/*" class="hidden" />
        </div>
        
        <div class="flex flex-col text-center sm:text-left">
          <p class="my-2 sm:my-3">NICKNAME:</p>
		  <input placeholder="GOOGLE NAME"
		  		 class="mb-3 w-full sm:w-40 md:w-64 lg:w-auto border border-gray-400 rounded-lg p-2 h-10"></input
          
          <p class="my-2 sm:my-3">ELO:</p>
          <p class="font-bold">1125</p>
          
          <p class="my-2 sm:my-3">W/L:</p>
          <p class="font-bold">1/2</p>
          
          <p class="my-2 sm:my-3">WIN RATE:</p>
          <p class="font-bold">33%</p>
        </div>
      </div>
      
	  <a href="/" aria-label="home">
      	<img src="/public/logo/logo.png" alt="Logo" class="h-12 sm:h-20 w-auto mt-6">
	  </a>
    </div>
  </div>`;
	} else {
		return `
    <div class="w-screen h-screen flex items-center justify-center bg-gray-700 md:bg-[#e5a938] lg:bg-[#e5a938]">
      <div class="flex flex-col items-center p-10 rounded-2xl text-[#e5a938] bg-gray-700 md:shadow-md lg:shadow-md shadow-[#e58638] w-3/4 h-3/4"> 

        <h1 class="sm:text-3xl md:text-4xl lg:text-4xl m-3 text-center" style="font-family: 'Atari'">
          PROFILE
        </h1>

        <div class="flex flex-col items-center justify-center h-full w-full">
          <p class="sm:text-2xl md:text-3xl lg:text-3xl m-10 font-semibold text-center">
            Please login to acces this page!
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


export function ProfileAfterRender(): void {

  console.log("Profile page loaded");
}
