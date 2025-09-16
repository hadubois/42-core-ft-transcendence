import { NotLogged } from "../components/NotLogged.js";
import { t } from "../main.js";

let joiningGame = false;
let creatingGame = false;

let playersReady = [
  { ready: false, nickname: "John" },
  { ready: true, nickname: "Jane" },
];

export function getLoggedContent(): string {
  let loggedContent = "";

  if (!joiningGame && !creatingGame) {
    return (loggedContent = `
      <div class="p-10 space-y-5 w-full h-full flex flex-1 flex-col items-center justify-center">
        <button type="button"
            id="createGameBtn"
            class="mt-4 sm:mt-6 bg-[#d9a43b] text-[#353c4a] rounded-full  sm:w-60 h-12 hover:bg-yellow-100 cursor-pointer transition"
            style="font-family: 'Atari'">${t("lobby.create")}
        </button>
        <button type="button"
            id="joinGameBtn"
            class="mt-4 sm:mt-6 bg-[#d9a43b] text-[#353c4a] rounded-full  sm:w-60 h-12 hover:bg-yellow-100 cursor-pointer transition"
            style="font-family: 'Atari'">${t("lobby.join")}
        </button>
      </div>
      `);
  } else if (creatingGame) {
    return (loggedContent = `
      <div class="p-10 space-y-5 w-full h-full flex flex-1 flex-col items-center justify-center">
          <p class="px-5 text-2xl" style="font-family: 'Atari'">
            ${t("lobby.share")} GAMEID
          </p>
        <div class="flex flex-row justify-center">
          <div id="waitingColumn" class=" text-red-500 px-16 text-2xl py-10" style="font-family: 'Atari'">
            <p class="font-bold ">
            ${t("lobby.playerWaiting")}</p>
          </div>
          <div id="readyColumn" class="text-green-500 px-16 text-2xl py-10" style="font-family: 'Atari'">
            <p class="font-bold">
            ${t("lobby.playerReady")}</p>
          </div>
        </div>
        <div id="loadingBar" class="hidden mt-8">
          <progress max="100" value="0" class="w-96"></progress>
        </div>
        <button type="button"
            id="readyBtn"
            class="mt-4 sm:mt-6 bg-[#d9a43b] text-[#353c4a] rounded-full  sm:w-60 h-12 hover:bg-yellow-100 cursor-pointer transition"
            style="font-family: 'Atari'">
            ${t("lobby.ready")}
        </button>
      </div>
      `);
  } else if (joiningGame) {
    return (loggedContent = `
      <div class="p-10 space-y-5 w-full h-full flex flex-1 flex-col items-center justify-center">
        <p class="px-5 text-2xl" style="font-family: 'Atari'">
          ${t("lobby.joinExisting")}
        </p>
        <div class="flex mb-3 w-3/4 mx-auto mt-auto">
          <input 
            type="text"
            id="message_input"
            placeholder="GAMEID..."
            class="border rounded-l-lg px-4 py-2 flex-1 break-words"
            style="font-family: 'Atari'"
          />
          <button
            id="joinLobby"
            class="bg-[#d9a43b] text-[#353c4a] rounded-r-lg px-4 py-2 hover:bg-yellow-100 transition"
            style="font-family: 'Atari'"
          >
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
      <div class="flex flex-col items-center p-10 rounded-2xl text-[#e5a938] bg-gray-700 w-3/4 h-3/4"> 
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

export function LobbyAfterRender(): void {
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
          console.log("Partie commencée !");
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
    createGame.addEventListener("click", () => {
      console.log("New game creation asked");
      creatingGame = true;
      renderLobby();
    });
  }

  const joinGame = document.getElementById("joinGameBtn");
  if (joinGame) {
    joinGame.addEventListener("click", () => {
      console.log("Join existing game asked");
      joiningGame = true;
      renderLobby();
    });
  }

  updatePlayersDisplay();

  console.log("Lobby page loaded");
}
