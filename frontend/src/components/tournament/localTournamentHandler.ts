import { LocalTournament } from "./LocalTournament.js";
import { Game, GameAfterRender } from "../../pages/game.js";

import { config } from "../gameConfig.js";
import { GameRenderer } from "../gameRenderer.js";
import {
  state,
  ball,
  paddle1,
  paddle2,
  updateState,
  resetGame,
} from "../gameLogic.js";
import { MiddleLine } from "../MiddleLine.js";
import { isConnected, t } from "../../main.js";
import { setupAliasFormListener } from "../askAlias.js";

export let tournament: LocalTournament | null = null;

export function handleLocalTournament(container: HTMLDivElement) {
  tournament = new LocalTournament();
  tournament.container = container;

  container.innerHTML = `
    <div class="flex p-20 mb-3 w-auto items-center justify-center"> 
      <input 
        type="text"
        id="playerName"
        placeholder="${t("tournament.addPlayer")}"
        class="border rounded-l-lg px-4 py-2 flex-1"
        style="font-family: 'Atari'"
      />
      <button 
        id="addPlayerBtn"
        class="bg-[#d9a43b] text-[#353c4a] rounded-r-lg px-4 py-2 hover:bg-yellow-100 transition"
        style="font-family: 'Atari'"
      >
        +
      </button>
    </div>
    <ul id="listPlayers" class="space-y-1 text-lg mb-3" style="font-family: 'Atari'">
    </ul>
      <div id="readyDiv" class="flex-1 flex flex-col justify-end w-full items-center">
      </div>
  `;

  const nameInput = document.getElementById("playerName") as HTMLInputElement;
  const addPlayerBtn = document.getElementById(
    "addPlayerBtn"
  ) as HTMLButtonElement;

  addPlayerBtn.addEventListener("click", () => {
    askForPlayers();
  });
  nameInput.addEventListener("keydown", (e) => {
    if (e.code === "Enter") askForPlayers();
  });
  handleLaunch();
}

function askForPlayers() {
  const nameInput = document.getElementById("playerName") as HTMLInputElement;
  const addPlayerBtn = document.getElementById(
    "addPlayerBtn"
  ) as HTMLButtonElement;
  const listPlayers = document.getElementById(
    "listPlayers"
  ) as HTMLUListElement;

  if (nameInput.value.trim() !== "" && tournament!.getPlayers().length < 4) {
    const li = document.createElement("li");
    li.textContent = nameInput.value;
    tournament?.pushPlayer(`${nameInput.value}`);
    listPlayers.appendChild(li);
    nameInput.value = "";

    if (tournament?.getPlayers().length === 4) {
      nameInput.disabled = true;
      addPlayerBtn.disabled = true;
      addPlayerBtn.style.backgroundColor = "gray";
    }
  }
}

// Fisher-Yates Algho
export function shuffleArray<T>(array: T[]): T[] {
  const a = [...array];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const vi = a[i];
    const vj = a[j];
    if (vi === undefined || vj === undefined) continue;
    a[i] = vj;
    a[j] = vi;
  }
  return a;
}

function handleLaunch() {
  const readyDiv = document.getElementById("readyDiv") as HTMLDivElement;
  readyDiv.innerHTML = `
      <div class="p-20">
        <button 
          id="startDrawBtn"
          type="button"
          class="mt-2 bg-[#d9a43b] text-[#353c4a] rounded-full w-72 h-10 hover:bg-yellow-100"
          style="font-family: 'Atari'"
        >
          ${t("tournament.launch")}
        </button>
      </div>
      `;

  const startBtn = document.getElementById("startDrawBtn") as HTMLButtonElement;
  startBtn.addEventListener("click", () => {
    tournament?.setPlayers(shuffleArray(tournament.getPlayers()));
    tournament?.setQuarter();
    const app = document.getElementById("app")!;
    app.innerHTML = Game();

    for (let i = 0; i < 3; i++) {
      /* TODO chopper les gagnants et attendre la fin des games */
      let winner = GameAfterRender(
        tournament?.getNextMatching().p1,
        tournament?.getNextMatching().p2
      );
      tournament?.setMatchWinner(1, winner);
    }

    /*
    tournament.container.innerHTML = `
      <canvas id="gameCanvas" class="w-full h-full bg-gray-700 rounded-2xl"></canvas>
    `;
    */
  });
}

function displayNextMatch() {
  tournament!.container!.innerHTML = `
      <p> 
        ${tournament?.getNextMatching()}
      </p>
    `;
}
