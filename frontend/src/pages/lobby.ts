import { NotLogged } from "../components/NotLogged.js";
import { initWebSocket } from "../components/wsService.js";
import { isConnected } from "../main.js";
import { t } from "../main.js";
import { ws } from "../components/wsService.js";
import { multiplayerGameRenderer } from "../components/multiplayerGame/renderer.js";
import { injectConnectButton } from "../components/connectButton.js";

let joiningGame = false;
let creatingGame = false;

export function Lobby(): string {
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
      <div id="container" class="flex flex-col items-center p-10 rounded-2xl text-[#e5a938] bg-gray-700 w-3/4 h-3/4"> 
        <h1 class="sm:text-3xl md:text-4xl lg:text-4xl m-3 text-center" style="font-family: 'Atari'">
        ${t("lobby.lobby")}
      </h1>
      
      ${isConnected ? loggedContent : NotLogged()}
    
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
      ws?.send(
        JSON.stringify({
          type: "game_create",
          data: { username: "MORTYauthentique" },
        })
      );
      console.log("New game creation asked");
    });
  }

  if (joinGame) {
    joinGame.addEventListener("click", () => {
      const container = document.getElementById("container") as HTMLDivElement;
      container.innerHTML = `
      <input id="gameIdInput" type="text" placeHolder="gameId"/>
      <button id=sumbitGameId>submit</button>
      `;
      const button = document
        .getElementById("sumbitGameId")
        ?.addEventListener("click", () => {
          const input = document.getElementById(
            "gameIdInput"
          ) as HTMLInputElement;
          ws?.send(
            JSON.stringify({
              type: "game_join",
              data: { roomId: input.value, username: "LUCASindomptable" },
            })
          );
          input.value = "";
        });
      console.log("Join existing game asked");
    });
  }
  injectConnectButton();

  console.log("Lobby page loaded");
}

export function displayWaitPlayer2(gameId: string) {
  const container = document.getElementById("container") as HTMLDivElement;
  container.innerHTML = `
    <p>
      Your gameId is: ${gameId} <br>
      waiting for a 2nd player
    </p>
  `;
}

export let gameConfig: any = null;
export let renderer: any | null = null;

export function initRenderer(config: any, state: any): any {
  const container = document.getElementById("container") as HTMLDivElement;
  gameConfig = config;
  container.innerHTML = `
    <canvas id="gameCanvas" class="w-full h-full bg-red-700 rounded-2xl"></canvas>
  `;
  const canvas = document.getElementById("gameCanvas") as HTMLCanvasElement;
  const initRenderer = new multiplayerGameRenderer(canvas);
  initRenderer.setConfig(config);
  initRenderer.loagind();
  initRenderer.draw(state);

  window.addEventListener("keydown", (e) => {
    if (e.code === "ArrowUp")
      ws?.send(JSON.stringify({ type: "game_move", data: "up" }));
    else if (e.code === "ArrowDown")
      ws?.send(JSON.stringify({ type: "game_move", data: "down" }));
  });

  window.addEventListener("keyup", (e) => {
    if (e.code === "ArrowUp" || e.code === "ArrowDown")
      ws?.send(JSON.stringify({ type: "game_move", data: "stop" }));
  });

  return initRenderer;
}

export function lobbyRouter(msg: any) {
  console.log("[" + msg.type + "]");
  switch (msg.type) {
    case "game_created":
      displayWaitPlayer2(msg.data);
      creatingGame = true;
      break;

    case "game_joined":
      joiningGame = true;
      break;

    case "game_init":
      renderer = initRenderer(msg.data.config, msg.data.state);
      break;

    case "game_update":
      renderer.draw(msg.data);
      break;

    case "error":
      console.log(msg.data);
      break;

    default:
      console.debug("[client] Unknow message type: " + msg.type);
  }
}
