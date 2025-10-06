import { NotLogged } from "../components/NotLogged.js";
import { initWebSocket } from "../components/wsService.js";
import { isConnected } from "../main.js";
import { t } from "../main.js";
import { ws } from "../components/wsService.js";
import { multiplayerGameRenderer } from "../components/multiplayerGame/renderer.js";
import { injectConnectButton } from "../components/connectButton.js";

let stateBuffer: any[] = [];
const BUFFER_MS = 20;

let joiningGame = false;
let creatingGame = false;
let stopRender = false;
let container: HTMLDivElement | null = null;

export let gameConfig: any = null;
export let renderer: any | null = null;

/* ========================================[ PAGE ]========================================*/
export function Lobby(): string {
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
  container = document.getElementById("container") as HTMLDivElement;

  if (createGame) {
    createGame.addEventListener("click", () => {
      ws?.send(
        JSON.stringify({
          type: "game_create",
          data: {},
        })
      );
      // console.log("New game creation asked");
    });
  }

  if (joinGame) {
    joinGame.addEventListener("click", () => {
      if (!container) return;

      // Même wrapper que les autres pages
      container.className =
        "flex flex-col items-center p-10 rounded-2xl text-[#e5a938] bg-gray-700 w-3/4 h-3/4";

      container.innerHTML = `
      <h1 class="sm:text-3xl md:text-4xl lg:text-4xl m-3 text-center" style="font-family: 'Atari'">
        ${t("lobby.lobby")}
      </h1>

      <div class="flex-1 flex flex-col justify-center items-center w-full" style="font-family: 'Atari'">
        <p class="text-base sm:text-lg md:text-xl text-center mb-6">
          ${t("lobby.joinExisting")}
        </p>

        <div class="w-full flex sm:justify-center flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-0">

          <input
            id="gameIdInput"
            type="text"
            placeholder="gameId"
            class="w-full sm:w-64 sm:max-w-xs rounded-full sm:rounded-l-full sm:rounded-r-none border border-gray-400 sm:border-r-0 px-4 py-3 text-black text-base focus:outline-none focus:ring-2 focus:ring-[#e5a938]"
            style="font-family: 'Atari'"
          />

          <button
            id="submitGameId"
            class="w-full sm:w-auto bg-[#d9a43b] text-[#353c4a] rounded-full sm:rounded-r-full sm:rounded-l-none h-12 px-6 hover:bg-yellow-100 cursor-pointer transition flex items-center justify-center"
            style="font-family: 'Atari'">
            ${t("lobby.joinBtn")}
          </button>
        </div>
      </div>

      <a href="/" aria-label="home">
        <img src="/public/logo/logo.png" alt="Logo" class="h-12 sm:h-20 w-auto mt-6">
      </a>
    `;

      // Listeners
      const button = document.getElementById("submitGameId");
      const input = document.getElementById("gameIdInput") as HTMLInputElement;

      button?.addEventListener("click", () => {
        if (!input.value.trim()) {
          alert("Please enter a gameId");
          return;
        }

        ws?.send(
          JSON.stringify({
            type: "game_join",
            data: {
              roomId: input.value,
            },
          })
        );
        input.value = "";
      });

      // Enter key support
      input?.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          button?.click();
        }
      });

      // console.log("Join existing game asked");
    });
  }

  injectConnectButton();

  // console.log("Lobby page loaded");
}

/* ========================================[ ROUTER ]========================================*/
export function lobbyRouter(msg: any) {
  let lastTimestamp: number | null = null;
//   console.debug(`[${msg.type}]`, msg.data)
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
      stateBuffer = [];
      lastTimestamp = null;
      stopRender = false;
      break;

    case "game_start":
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
      ws?.send(JSON.stringify({type: "tournament_gOver", data: { gameId: msg.data.gameId, winner: msg.data.state.winner}}))
      stopRender = true;
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      displayWinner(msg.data.state);
      break;

    case "game_history":
      // console.log(`${msg.type}`, msg.data)
      break;

    case "error":
      // console.log(msg.data);
      break;

    default:
      console.debug("[client] Unknow message type: " + msg.type);
  }
}

/* ========================================[ HELPERS ]========================================*/
export function displayWaitPlayer2(gameId: string) {
  if (!container) {
    return;
  }
  container.className =
    "flex flex-col items-center rounded-2xl text-[#e5a938] bg-gray-700 w-3/4 h-3/4";
  container.innerHTML = `
    <h1 class="sm:text-3xl md:text-4xl lg:text-4xl m-3 text-center" style="font-family: 'Atari'">
      ${t("lobby.lobby")}
    </h1>

    <div class="flex-1 flex flex-col justify-center items-center space-y-6 text-center px-4" style="font-family: 'Atari'">
      <h2 class="text-xl md:text-2xl lg:text-3xl">
        ${t("lobby.share")} <span class="font-bold">${gameId}</span>
      </h2>
      <p class="text-lg md:text-xl">${t("lobby.waiting2ndPlayer")}</p>
    </div>

    <a href="/" aria-label="home">
      <img src="/public/logo/logo.png" alt="Logo" class="h-12 sm:h-20 w-auto mt-6">
    </a>
  `;
}

function handleReadyBtn() {
  container!.innerHTML = `
    <button id="readyBtn"
      class="bg-[#d9a43b] text-[#353c4a] rounded-lg px-4 py-2 hover:bg-yellow-100 transition m-10"
      style="font-family: 'Atari'"
    />
    ready
    </button>
  `;

  const readyBtn = document.getElementById("readyBtn") as HTMLButtonElement;
  readyBtn.addEventListener("click", () => {
    ws?.send(JSON.stringify({ type: "game_ready", data: "no data" }));
  });
}

export function initRenderer(config: any, state: any): any {
  gameConfig = config;
  container = document.getElementById("container") as HTMLDivElement;
  container!.innerHTML = `
    <canvas id="gameCanvas" class="w-full h-full bg-gray-700 rounded-2xl"></canvas>
  `;
  const canvas = document.getElementById("gameCanvas") as HTMLCanvasElement;
  renderer = new multiplayerGameRenderer(canvas);
  renderer.setConfig(config);
  renderer.loading();

  /* TODO deplacer au game_start */
  window.addEventListener("keydown", onKeyDown);
  window.addEventListener("keyup", onKeyUp);
  return renderer;
}

function renderLoop() {
  if (stopRender) return;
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
        y: older.ball.y + (newer.ball.y - older.ball.y) * ratio,
      },
      players: older.players.map((p: any, i: number) => ({
        x: p.x + (newer.players[i].x - p.x) * ratio,
        y: p.y + (newer.players[i].y - p.y) * ratio,
        score: newer.players[i].score,
      })),
    };

    renderer.draw(interpState);
  }
  else if (older) {
    renderer.draw(older);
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

function displayWinner(state: any) {
  container = document.getElementById("container") as HTMLDivElement;
  container!.innerHTML = `
  <p
    class="m-10"
    style="font-family: 'Atari'"
  >
  ${t("game.playerWins").replace("{{player}}", state.winner)}
  </p>
  <button type="button"
    id="homeBtn"
    class="mt-4 sm:mt-6 bg-[#d9a43b] text-[#353c4a] rounded-full  sm:w-60 h-12 hover:bg-yellow-100 cursor-pointer transition"
    style="font-family: 'Atari'"> ${t("menu.home")}
  </button>
  `
  const homeBtn = document.getElementById("homeBtn") as HTMLButtonElement;
  homeBtn.addEventListener( "click", () => {
    window.location.hash = `#/`;
  }
  , { once: true });
}

function loading() {
  container = document.getElementById("container") as HTMLDivElement;
  container!.innerHTML = `
  <p
    class="m-10"
    style="font-family: 'Atari'"
  >
    ...
  </p>
  `
}

// 1) Contenu "logged" identique à celui utilisé dans Lobby()
export function getLoggedContent(): string {
  return `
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
}

// 2) Stubs "no-op" (aucun changement de comportement si rien n'était implémenté)
export function updatePlayersDisplay(): void {
  // no-op: implémenter ici si tu veux réellement mettre à jour l'UI de la liste
}

export const playersReady: any[] = [];

// Minimal setters so other modules can toggle these flags
export function setCreatingGame(v: boolean): void { creatingGame = v; }
export function setJoiningGame(v: boolean): void { joiningGame = v; }
