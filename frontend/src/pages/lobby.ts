import { NotLogged } from "../components/NotLogged.js";
import { initWebSocket } from "../components/wsService.js";
import { isConnected } from "../main.js";
import { t } from "../main.js";
import { ws } from "../components/wsService.js";
import { multiplayerGameRenderer } from "../components/multiplayerGame/renderer.js";
import { createGameID, joinLobby } from "../components/createGame.js";
import { injectConnectButton } from "../components/connectButton.js";

let joiningGame = false;
let creatingGame = false;

let playersReady = [
  { ready: false, nickname: "John" },
  { ready: true, nickname: "Jane" },
];

function getGameIdFromHash(): string | null {
  const match = window.location.hash.match(/#\/lobby\/([^/]+)/);
  return match ? match[1] ?? null : null;
}

export function getLoggedContent(): string {
  let loggedContent = "";

  if (!joiningGame && !creatingGame) {
    return (loggedContent = `
    <div class="p-6 sm:p-10 space-y-6 w-full h-full flex flex-1 flex-col items-center justify-center">

      <button type="button"
          id="createGameBtn"
          class="bg-[#d9a43b] text-[#353c4a] rounded-full w-64 h-12 sm:h-14 hover:bg-yellow-100 cursor-pointer transition mb-2 sm:mb-4"
          style="font-family: 'Atari'">
          ${t("lobby.create")}
      </button>

      <button type="button"
          id="joinGameBtn"
          class="bg-[#d9a43b] text-[#353c4a] rounded-full w-64 h-12 sm:h-14 hover:bg-yellow-100 cursor-pointer transition"
          style="font-family: 'Atari'">
          ${t("lobby.join")}
      </button>
    </div>
  `);
  } else if (creatingGame) {
    const gameID = getGameIdFromHash();
    return (loggedContent = `
    <div class="p-6 sm:p-10 space-y-6 w-full h-full flex flex-1 flex-col items-center justify-center">

      <p class="px-4 text-base sm:text-lg md:text-xl text-center" style="font-family: 'Atari'">
        ${t("lobby.share")} <span class="font-bold">${gameID}</span>
      </p>

      <div class="flex flex-col sm:flex-row justify-center gap-6 sm:gap-16 mt-6">
        <div id="waitingColumn" class="text-red-500 text-base sm:text-lg md:text-xl text-center" style="font-family: 'Atari'">
          <p class="font-bold">${t("lobby.playerWaiting")}</p>
        </div>
        <div id="readyColumn" class="text-green-500 text-base sm:text-lg md:text-xl text-center" style="font-family: 'Atari'">
          <p class="font-bold">${t("lobby.playerReady")}</p>
        </div>
      </div>

      <div id="loadingBar" class="hidden mt-6 sm:mt-8 w-full sm:w-96">
        <progress max="100" value="0" class="w-full"></progress>
      </div>

      <button type="button"
          id="readyBtn"
          class="bg-[#d9a43b] text-[#353c4a] rounded-full w-64 h-12 hover:bg-yellow-100 cursor-pointer transition"
          style="font-family: 'Atari'">
          ${t("lobby.ready")}
      </button>
    </div>
  `);
  } else if (joiningGame) {
    return (loggedContent = `
      <div class="p-6 sm:p-10 space-y-6 w-full h-full flex flex-1 flex-col items-center justify-center">

        <p class="px-4 text-base sm:text-lg md:text-xl text-center mb-2 sm:mb-4" style="font-family: 'Atari'">
          ${t("lobby.joinExisting")}
        </p>

        <div class="flex flex-col sm:flex-row w-full sm:w-3/4 lg:w-1/2 mt-4 gap-3 sm:gap-0">
          <input 
            type="text"
            id="gameID_input"
            placeholder="GAMEID..."
            class="border rounded-lg sm:rounded-l-lg sm:rounded-r-none px-4 py-2 h-12 sm:h-14 flex-1 text-center sm:text-left"
            style="font-family: 'Atari'"
          />
          <button
            id="joinLobby"
            class="bg-[#d9a43b] text-[#353c4a] rounded-lg sm:rounded-r-lg sm:rounded-l-none px-4 py-2 h-12 sm:h-14 min-w-[120px] sm:min-w-[150px] hover:bg-yellow-100 transition"
            style="font-family: 'Atari'">
            ${t("lobby.join")}
          </button>
        </div>
      </div>
      `);
  }
  return "";
}

export function Lobby(): string {
  let isLogged: boolean = true;

  return `
    <div class="w-screen h-screen flex items-center justify-center bg-gray-700 md:bg-[#e5a938] lg:bg-[#e5a938]">
      <div id="container" class="flex flex-col items-center p-10 rounded-2xl text-[#e5a938] bg-gray-700 w-3/4 h-3/4"> 
        <h1 class="sm:text-3xl md:text-4xl lg:text-4xl m-3 text-center" style="font-family: 'Atari'">
          ${t("lobby.lobby")}
        </h1>
        
        <div id="lobbyRoot" class="flex flex-1">
          ${isLogged ? getLoggedContent() : NotLogged()}
        </div>
      
        <a href="/" aria-label="home">
          <img src="/public/logo/logo.png" alt="Logo" class="h-12 sm:h-20 w-auto mt-6">
        </a>
      
      </div>
    </div>`;
}

export async function LobbyAfterRender(): Promise<void> {
  injectConnectButton();

  function updatePlayersDisplay() {
    const waitingCol = document.getElementById("waitingColumn");
    const readyCol = document.getElementById("readyColumn");
    const loadingBar = document.getElementById("loadingBar");
    const progress = loadingBar?.querySelector("progress");

    if (!waitingCol || !readyCol || !loadingBar || !progress) return;

    waitingCol.innerHTML = `<p class="font-bold">${t(
      "lobby.playerWaiting"
    )}</p>`;
    readyCol.innerHTML = `<p class="font-bold">${t("lobby.playerReady")}</p>`;

    playersReady.forEach((p) => {
      const pElem = document.createElement("p");
      pElem.textContent = p.nickname;
      if (p.ready) {
        readyCol.appendChild(pElem);
      } else {
        waitingCol.appendChild(pElem);
      }
    });

    if (playersReady.every((p) => p.ready)) {
      loadingBar.classList.remove("hidden");

      let value = 0;
      progress.value = 0;

      const interval = setInterval(() => {
        value += 10;
        progress.value = value;
        if (value >= 100) {
          clearInterval(interval);
          const gameId = getGameIdFromHash();
          if (gameId) {
            window.location.hash = `#/game/${gameId}`;
            console.log("Game started!");
          } else {
            console.error("No gameID found in URL");
          }
        }
      }, 300);
    } else {
      loadingBar.classList.add("hidden");
    }
  }

  const readyBtn = document.getElementById("readyBtn");
  if (readyBtn) {
    readyBtn.addEventListener("click", () => {
      playersReady[0]!.ready = true;
      updatePlayersDisplay();
    });
  }

  const renderLobby = () => {
    const lobbyRoot = document.getElementById("lobbyRoot");
    if (!lobbyRoot) return;

    let isLogged = true;

    lobbyRoot.innerHTML = isLogged ? getLoggedContent() : NotLogged();

    LobbyAfterRender();
  };

  const createGame = document.getElementById("createGameBtn");
  if (createGame) {
    createGame.addEventListener("click", async () => {
      ws?.send(
        JSON.stringify({
          type: "game_create",
          data: { username: "MORTYauthentique" },
        })
      );
      console.log("New game creation asked");
      try {
        const gameId = await createGameID();
        window.location.hash = `#/lobby/${gameId}`;
        renderLobby;
      } catch (e) {
        console.error("Error creating game");
      }
    });
  }

  const joinGame = document.getElementById("joinGameBtn");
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
      renderLobby();
    });
  }

  const joinLobbyBtn = document.getElementById("joinLobby");
  if (joinLobbyBtn) {
    joinLobbyBtn.addEventListener("click", async () => {
      const input = document.getElementById("gameID_input") as HTMLInputElement;
      const gameId = input.value.trim();
      if (!gameId) return;

      try {
        await joinLobby(gameId);
      } catch (e) {
        alert("Erreur: " + e);
      }
    });
  }

  updatePlayersDisplay();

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
export function initRenderer(config: any) {
  const container = document.getElementById("container") as HTMLDivElement;
  gameConfig = config;
  container.innerHTML = `
  <canvas id="gameCanvas" class="w-full h-full bg-red-700 rounded-2xl"></canvas>
  `;
  const canvas = document.getElementById("gameCanvas") as HTMLCanvasElement;
  const renderer = new multiplayerGameRenderer(canvas);
  console.log(config);
  renderer.setConfig(config);
  renderer.loagind();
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
      initRenderer(msg.data);
      break;

    case "game_loop":
      console.log(msg.data);
      break;

    case "error":
      console.log(msg.data);
      break;

    default:
      console.debug("[client] Unknow message type: " + msg.type);
  }
}
