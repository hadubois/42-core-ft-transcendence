import { NotLogged } from "../components/NotLogged.js";
import { initWebSocket } from "../components/wsService.js";
import { isConnected } from "../main.js";
import { t } from "../main.js";
import { ws } from "../components/wsService.js";

let joiningGame = false;
let creatingGame = false;

export function Lobby(): string {
  let isLogged: boolean = true;

  const creationContent: string = ``;

  const joinContent: string = ``;

  if (!joiningGame && !creatingGame) {

  } else if (creatingGame) {

  } else if (joiningGame) {
    
  }

  const loggedContent: string = `
  <div class="p-10 space-y-5 w-full h-full flex flex-1 flex-col items-center justify-center">
    <button type="button"
        id="createGameBtn"
        class="mt-4 sm:mt-6 bg-[#d9a43b] text-[#353c4a] rounded-full  sm:w-60 h-12 hover:bg-yellow-100 cursor-pointer transition"
        style="font-family: 'Atari'"> ${t("lobby.create")}</button>
    <button type="button"
        id="joinGameBtn"
        class="mt-4 sm:mt-6 bg-[#d9a43b] text-[#353c4a] rounded-full  sm:w-60 h-12 hover:bg-yellow-100 cursor-pointer transition"
        style="font-family: 'Atari'"> ${t("lobby.join")}</button>
  </div>
  `;

  return `
    <div class="w-screen h-screen flex items-center justify-center bg-gray-700 md:bg-[#e5a938] lg:bg-[#e5a938]">
      <div class="flex flex-col items-center p-10 rounded-2xl text-[#e5a938] bg-gray-700 w-3/4 h-3/4"> 
        <h1 class="sm:text-3xl md:text-4xl lg:text-4xl m-3 text-center" style="font-family: 'Atari'">
        ${t("lobby.lobby")}
      </h1>
      
      ${isLogged ? loggedContent : NotLogged()}
    
      <a href="/" aria-label="home">
        <img src="/public/logo/logo.png" alt="Logo" class="h-12 sm:h-20 w-auto mt-6">
      </a>
    
    </div>
  </div>`;
}

export async function LobbyAfterRender(): Promise<void> {
  const createGame = document.getElementById("createGameBtn");
  const joinGame = document.getElementById("joinGameBtn");

  if (createGame) {
    createGame.addEventListener("click", () => {
      console.log("New game creation asked");
      creatingGame = true;
    });
  }

  if (joinGame) {
    joinGame.addEventListener("click", () => {
      console.log("Join existing game asked");
      joiningGame = true;
    });
  }

  /* regex test */
  const foo: string = "salut les gars";
  const bar: string = "game_create";
  const jul: string = "master_game";
  const pul: string = "gamepoulet";
  const foobar = [foo, bar, jul, pul];

  if (isConnected) {
    foobar.forEach((elt) => {
      ws.send(JSON.stringify({ type: elt }));
    });
  }

  console.log("Lobby page loaded");
}

export function lobbyRouter(msg: object) {
};