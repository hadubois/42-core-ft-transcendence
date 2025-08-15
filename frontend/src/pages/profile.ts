export function Profile(): string {
  return `
  <div class="w-screen h-screen flex items-center justify-center bg-[#e5a938]">
    <div class="flex flex-col items-center p-10 rounded-2xl text-[#e5a938] bg-gray-700 shadow-md shadow-white w-3/4 h-3/4"> 
  	  <h1 class="text-4xl m-3" style="font-family: 'Atari'">
	  	PROFILE
	  </h1>
	  <div class="flex flex-1 justify-start items-start w-full m-10 px-30" style="font-family: 'Atari'">
	  	<div class="flex flex-col mx-60 items-center justify-center">
	  		<img src="https://avatar.iran.liara.run/public" class="w-36 h-w-36"/>	
	  		<label 
				for="avatar-upload"
				class="my-3 justify-center items-center text-center bg-[#d9a43b] text-[#353c4a] rounded-full w-52 h-8 hover:bg-yellow-100 cursor-pointer">
				New picture
			</label>
			<input id="avatar-upload" type="file" accept="image/*" class="hidden" />
	  	</div>
	  	<div class="flex flex-col">
		  <p class="my-5">Nickname:</p>
		  <p>GOOGLE NAME</p>
		  <p class="my-5">Elo:</p>
		  <p>1125</p>
		  <p class="my-5">W/L:</p>
		  <p>5/5</p>
		  <p class="my-5">Win rate:</p>
		  <p>50%</p>
		</div>
	  </div>
	<img src="/public/logo/logo.png" alt="Logo" class="h-20 w-auto">
	</div>
  </div>`;
}

export function ProfileAfterRender(): void {

  console.log("Profile page loaded");
}
