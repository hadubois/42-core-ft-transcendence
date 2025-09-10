import { NotLogged } from "../components/NotLogged.js";

export function Chat(): string {
  let isLogged: boolean = true;

  const loggedContent: string = `
  <div class="py-5 flex flex-col h-full w-full">
    <div class="flex-1 bg-gray-500 w-3/4 content-center rounded-t-lg mx-auto"></div>
    <div class="flex mb-3 w-3/4 mx-auto mt-auto">
      <input 
        type="text"
        id="playerName"
        placeholder="Hello World..."
        class="border rounded-bl-lg px-4 py-2 flex-1"
        style="font-family: 'Atari'"
      />
      <button 
        id="addPlayerBtn"
        class="bg-[#d9a43b] text-[#353c4a] rounded-br-lg px-4 py-2 hover:bg-yellow-100 transition"
        style="font-family: 'Atari'"
      >
        SEND
      </button>
    </div>
  </div>`;

  return `
    <div class="w-screen h-screen flex items-center justify-center bg-gray-700 md:bg-[#e5a938] lg:bg-[#e5a938]">
      <div class="flex flex-col items-center p-10 rounded-2xl text-[#e5a938] bg-gray-700 w-3/4 h-3/4"> 
        <h1 class="sm:text-3xl md:text-4xl lg:text-4xl m-3 text-center" style="font-family: 'Atari'">
        LIVE CHAT
        </h1>
      
      ${isLogged ? loggedContent : NotLogged()}
    
      <a href="/" aria-label="home">
        <img src="/public/logo/logo.png" alt="Logo" class="h-12 sm:h-20 w-auto mt-6">
      </a>
    
    </div>
  </div>`;
}

export function ChatAfterRender(): void {}
