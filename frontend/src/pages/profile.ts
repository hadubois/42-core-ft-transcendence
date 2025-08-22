export function Profile(): string {
  return `
  <div class="w-screen h-screen flex items-center justify-center bg-[#e5a938]">
    <div class="flex flex-col items-center p-10 rounded-2xl text-[#e5a938] bg-gray-700 shadow-md shadow-[#e58638] w-3/4 h-3/4"> 
      <h1 class="sm:text-3xl md:text-4xl lg:text-4xl m-3 text-center" style="font-family: 'Atari'">
        PROFILE
      </h1>

      <div class="flex flex-col sm:flex-row flex-1 justify-center items-center sm:items-start w-full gap-6 sm:gap-12 px-4 sm:px-10" style="font-family: 'Atari'">
        
        <div class="flex flex-col items-center justify-center">
          <img src="https://avatar.iran.liara.run/public" class="w-28 h-28 sm:w-36 sm:h-36 rounded-full object-cover"/>	
          
          <label 
            for="avatar-upload"
            class="mt-4 text-sm sm:text-base flex justify-center items-center text-center bg-[#d9a43b] text-[#353c4a] rounded-full w-40 sm:w-52 h-8 hover:bg-yellow-100 cursor-pointer transition">
            New picture
          </label>
          <input id="avatar-upload" type="file" accept="image/*" class="hidden" />
        </div>
        
        <div class="flex flex-col text-center sm:text-left">
          <p class="my-2 sm:my-3">Nickname:</p>
          <p class="font-bold">GOOGLE NAME</p>
          
          <p class="my-2 sm:my-3">Elo:</p>
          <p class="font-bold">1125</p>
          
          <p class="my-2 sm:my-3">W/L:</p>
          <p class="font-bold">5/5</p>
          
          <p class="my-2 sm:my-3">Win rate:</p>
          <p class="font-bold">50%</p>
        </div>
      </div>
      
      <img src="/public/logo/logo.png" alt="Logo" class="h-12 sm:h-20 w-auto mt-6">
    </div>
  </div>`;
}


export function ProfileAfterRender(): void {

  console.log("Profile page loaded");
}
