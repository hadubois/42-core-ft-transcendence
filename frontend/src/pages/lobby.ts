import { NotLogged } from "../components/NotLogged.js";
import { initWebSocket } from "../components/wsService.js";
import { isConnected } from "../main.js";
import { t } from "../main.js";
import { ws } from "../components/wsService.js";
import { multiplayerGameRenderer } from "../components/multiplayerGame/renderer.js";
import { injectConnectButton } from "../components/connectButton.js";

const stateBuffer: any[] = [];
const BUFFER_MS = 50;

let joiningGame = false;
let creatingGame = false;
let stopRender = false;

export let gameConfig: any = null;
export let renderer: any | null = null;

/* ========================================[ PAGE ]========================================*/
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
      <div id="container" class="flex flex-col items-center rounded-2xl text-[#e5a938] bg-gray-700 w-3/4 h-3/4"> 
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
      <input id="gameIdInput" type="text" placeHolder="gameId"
      class="rounded-lg px-4 py-2 m-10"
      style="font-family: 'Atari'"
      />
      <button id=sumbitGameId
      class="bg-[#d9a43b] text-[#353c4a] rounded-lg px-4 py-2 hover:bg-yellow-100 transition m-10"
      style="font-family: 'Atari'"
      >submit</button>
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

/* ========================================[ ROUTER ]========================================*/
export function lobbyRouter(msg: any) {
  let lastTimestamp: number | null = null;
  switch (msg.type) {
    case "game_created":
      displayWaitPlayer2(msg.data);
      creatingGame = true;
      break;

    case "game_joined":
      joiningGame = true;
      handleReadyBtn();
      break;

    case "game_init":
      renderer = initRenderer(msg.data.config, msg.data.state);
      lastTimestamp = Date.now();
      break;

    case "game_start":
      console.log("let's go");
      requestAnimationFrame(renderLoop);
      lastTimestamp = Date.now();
      break;

    case "game_update":
      if (msg.data.isRunning && msg.data.timestamp > (lastTimestamp ?? 0)) {
        stateBuffer.push(msg.data);
        lastTimestamp = Date.now();
      }
      break;

    case "game_over":
      console.debug("[game_over]: ", msg.data)
      stopRender = true;
      renderer.displayWinner(msg.data);
      console.debug("[after display]")
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      break;

    case "error":
      console.log(msg.data);
      break;

    default:
      console.debug("[client] Unknow message type: " + msg.type);
  }
}

/* ========================================[ UTILS FUNCTIONS ]========================================*/
export function displayWaitPlayer2(gameId: string) {
  const container = document.getElementById("container") as HTMLDivElement;
  container.innerHTML = `
    <p
      class="m-10"
      style="font-family: 'Atari'"
    >
      Your gameId is: ${gameId} <br>
      waiting for a 2nd player
    </p>
  `;
}

function handleReadyBtn() {
  const container = document.getElementById("container") as HTMLDivElement;
  container.innerHTML = `
    <button id="readyBtn"
      class="bg-[#d9a43b] text-[#353c4a] rounded-lg px-4 py-2 hover:bg-yellow-100 transition m-10"
      style="font-family: 'Atari'"
    />
    ready
    </button>
  `;

  const readyBtn = document.getElementById("readyBtn") as HTMLButtonElement;
  readyBtn.addEventListener("click", () => {
    ws?.send(JSON.stringify({ type: "game_ready", data: "no data" }))
  });
}

export function initRenderer(config: any, state: any): any {
  const container = document.getElementById("container") as HTMLDivElement;
  gameConfig = config;
  container.innerHTML = `
    <canvas id="gameCanvas" class="w-full h-full bg-gray-700 rounded-2xl"></canvas>
  `;
  const canvas = document.getElementById("gameCanvas") as HTMLCanvasElement;
  renderer = new multiplayerGameRenderer(canvas);
  renderer.setConfig(config);
  renderer.loagind();

  /* TODO deplacer au game_start */
  window.addEventListener("keydown", onKeyDown);
  window.addEventListener("keyup", onKeyUp);
  return renderer;
}

function renderLoop() {
  if (stopRender) return ;
  const now = Date.now();
  const renderTime = now - BUFFER_MS;

  while (stateBuffer.length >= 2 && stateBuffer[1].timestamp <= renderTime) {
    stateBuffer.shift();
  }

  const [older, newer] = stateBuffer;
  if (older && newer) {
    const ratio = (renderTime - older.timestamp) / (newer.timestamp - older.timestamp);

    const interpState = {
      ball: {
        x: older.ball.x + (newer.ball.x - older.ball.x) * ratio,
        y: older.ball.y + (newer.ball.y - older.ball.y) * ratio
      },
      players: older.players.map((p, i) => ({
        x: p.x + (newer.players[i].x - p.x) * ratio,
        y: p.y + (newer.players[i].y - p.y) * ratio,
        score: newer.players[i].score
      }))
    };

    if (older && newer && renderer) {
      renderer.draw(interpState);
    }
  }

  requestAnimationFrame(renderLoop);
}

function onKeyDown(e: any) {
  if (e.code === "ArrowUp")
    ws?.send(JSON.stringify({ type: "game_move", data: "up" }));
  else if (e.code === "ArrowDown")
    ws?.send(JSON.stringify({ type: "game_move", data: "down" }));
}

function onKeyUp(e: any) {
  if (e.code === "ArrowUp" || e.code === "ArrowDown")
    ws?.send(JSON.stringify({ type: "game_move", data: "stop" }));
}