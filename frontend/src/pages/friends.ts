export function Friends(): string {
  let isLogged: boolean = true;

  if (isLogged) {
    return `
  <div class="w-screen h-screen flex items-center justify-center bg-gray-700 md:bg-[#e5a938] lg:bg-[#e5a938]">
	<div class="flex flex-col items-center p-10 rounded-2xl text-[#e5a938] bg-gray-700 md:shadow-md lg:shadow-md shadow-[#e58638] w-3/4 h-3/4"> 
      
      <!-- Titre -->
      <h1 class="sm:text-3xl md:text-4xl lg:text-4xl m-3 text-center" style="font-family: 'Atari'">
        FRIENDS
      </h1>
      
      <!-- Liste d'amis -->
      <div class="flex-1 w-full overflow-y-auto px-4 sm:px-10" style="font-family: 'Atari'">
        <ul class="text-base sm:text-lg md:text-xl space-y-3">
          <li>You currently have no friends</li> 
          <li>You currently have no friends</li> 
          <li>You currently have no friends</li> 
          <li>You currently have no friends</li> 
          <li>You currently have no friends</li> 
          <li>You currently have no friends</li> 
        </ul>
      </div>
      
      <!-- Bouton -->
      <button 
        type="button"
        class="mt-4 sm:mt-6 bg-[#d9a43b] text-[#353c4a] rounded-full w-40 sm:w-52 h-10 hover:bg-yellow-100 cursor-pointer transition"
        style="font-family: 'Atari'">
        New friend
      </button>
      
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
          FRIENDS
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

export function FriendsAfterRender(): void {
  console.log("Friends page loaded");
}

