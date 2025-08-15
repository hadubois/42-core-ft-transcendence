export function Friends(): string {
  return `
  <div class="w-screen h-screen flex items-center justify-center bg-[#e5a938]">
    <div class="flex flex-col items-center p-10 rounded-2xl text-[#e5a938] bg-gray-700 shadow-md shadow-white w-3/4 h-3/4"> 
  	  <h1 class="text-4xl m-3" style="font-family: 'Atari'">
	  	FRIENDS
	  </h1>
	  <div class="flex flex-1 justify-start items-start w-full m-10 px-30" style="font-family: 'Atari'">
	  	<div class="flex flex-col">
		  <ul>
		 	<li class="my-5">You currently have no friends</li> 
		 	<li class="my-5">You currently have no friends</li> 
		 	<li class="my-5">You currently have no friends</li> 
		 	<li class="my-5">You currently have no friends</li> 
		  </ul>
		</div>
	  </div>
	<button 
			type="button"
			class="my-3 justify-center items-center text-center bg-[#d9a43b] text-[#353c4a] rounded-full w-52 h-8 hover:bg-yellow-100 cursor-pointer"
			style="font-family: 'Atari'">
			New friend
	</button>

	<img src="/public/logo/logo.png" alt="Logo" class="h-20 w-auto">
	</div>
  </div>`;
}

export function FriendsAfterRender(): void {

  console.log("Friends page loaded");
}