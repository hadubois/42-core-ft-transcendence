import { injectConnectButton } from "../components/connectButton.js";
import { NotLogged } from "../components/NotLogged.js";
import { isConnected, t } from "../main.js";
import { handleLocalTournament } from "../components/tournament/localTournamentHandler.js";
import { handleRemoteTournament } from "../components/tournament/remoteTournament.js";
import { ws } from "../components/wsService.js";

export function Tournament(): string {
  let players: string[] = [];
  let matches: Array<[string, string | null]> = [];
  let currentMatchIndex: number = 0;

  const playersSection = `
    <div class="flex flex-col items-center justify-center  w-full h-full flex-1 pb-4">
      <div class="flex mb-3 w-96 items-center justify-center">
        <button 
          id="localTournamentBtn"
          class="bg-[#d9a43b] text-[#353c4a] rounded-lg px-4 py-2 hover:bg-yellow-100 transition"
          style="font-family: 'Atari'"
        >
          ${t("tournament.local")}
        </button>
        <button 
          id="remoteTournamentBtn"
          class="bg-[#d9a43b] text-[#353c4a] rounded-lg px-4 py-2 hover:bg-yellow-100 transition ml-10"
          style="font-family: 'Atari'"
        >
          ${t("tournament.remote")}
        </button>
      </div>
    </div>
  `;

  // Affichage de l'arbre des matchs après tirage
  const tournamentBracket =
    matches.length > 0
      ? `
    <div id="bracket" class="w-full max-w-lg p-4 bg-gray-800 rounded-xl">
      <h2 class="text-xl mb-2" style="font-family: 'Atari'">Matchs</h2>
      <ol class="space-y-1">
        ${matches
          .map(
            ([p1, p2], idx) =>
              `<li${
                idx === currentMatchIndex
                  ? ' class="font-bold text-yellow-300"'
                  : ""
              }>
            ${p1} ${p2 ? "vs" : "BI"} ${p2 ?? "Bye"}
            ${
              idx === currentMatchIndex
                ? '<span class="ml-3">À jouer</span>'
                : ""
            }
          </li>`
          )
          .join("")}
      </ol>
      <button 
        id="nextMatchBtn"
        class="mt-3 bg-green-400 text-gray-900 rounded px-4 py-1 hover:bg-green-300"
      >
        ${t("tournament.done")}
      </button>
    </div>
  `
      : "";

  return `
    <div class="w-screen h-screen flex items-center justify-center bg-gray-700 md:bg-[#e5a938] lg:bg-[#e5a938]">
    <div id="container" class="flex flex-col items-center rounded-2xl text-[#e5a938] bg-gray-700 w-3/4 h-3/4 justify-center"> 
      <h1 class="sm:text-3xl md:text-4xl lg:text-4xl m-3 text-center pb-20" style="font-family: 'Atari'">
        ${t("tournament.tournament")}
      </h1>

      ${
        isConnected
          ? players.length === 0 || matches.length === 0
            ? playersSection
            : tournamentBracket
          : NotLogged()
      }      
	  <a href="/" aria-label="home">
      	<img src="/public/logo/logo.png" alt="Logo" class="h-12 sm:h-20 w-auto mt-6">
	  </a>
    </div>
  </div>`;
}

export function TournamentAfterRender(): void {
  const localBtn = document.getElementById(
    "localTournamentBtn"
  ) as HTMLButtonElement;
  const remoteBtn = document.getElementById(
    "remoteTournamentBtn"
  ) as HTMLButtonElement;
  const containerDiv = document.getElementById("container") as HTMLDivElement;

  localBtn.addEventListener("click", (e) => {
    handleLocalTournament(containerDiv);
  });
  remoteBtn.addEventListener("click", (e) => {
    handleRemoteTournament(containerDiv, ws!);
  });

  /* TODO voir avec adam */
  injectConnectButton();
  // Écouteurs d'événements JS pour gestion des joueurs, du tirage au sort (shuffle), du passage au match suivant, etc.
  // Utilise un algo de shuffle Fisher-Yates pour le tirage
  // À compléter selon ton architecture SPA[2].
  // Attention, doit pouvoir marcher même en local sans user authentification
  // console.log("Tournament page loaded");
}
