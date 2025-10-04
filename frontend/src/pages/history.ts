import { injectConnectButton } from "../components/connectButton.js";
import { HistoryCard } from "../components/History_card.js";
import { NotLogged } from "../components/NotLogged.js";
import { isConnected, t, currentUser } from "../main.js";

let historyList: Array<{
  player1Score: number;
  player2Score: number;
  date: string;
  winner_id: string;
}> = [];

export function History(): string {
  const content =
    historyList.length === 0
      ? `<p class="flex-1 w-full overflow-y-auto text-xl px-4 sm:px-10" style="font-family: 'Atari'">${t(
          "history.noHistory"
        )}</p>`
      : historyList
          .map((h) => HistoryCard(h.player1Score, h.player2Score, h.date, h.winner_id, currentUser.username))
          .join("");
  
  const loggedContent: string = `
    <div class="p-10 space-y-5 w-full flex-grow overflow-y-auto">
      ${content}
    </div>
  `;
  
  return `
    <div class="w-screen h-screen flex items-center justify-center bg-gray-700 md:bg-[#e5a938] lg:bg-[#e5a938]">

      <div class="flex flex-col items-center p-4 sm:p-10 rounded-2xl text-[#e5a938] bg-gray-700 w-11/12 md:w-3/4 h-3/4">
        <h1 class="sm:text-3xl md:text-4xl lg:text-4xl m-3 text-center" style="font-family: 'Atari'">
          ${t("history.matchHistory")}
        </h1>
        ${isConnected ? loggedContent : NotLogged()}
        <a href="/" aria-label="home">
          <img src="/public/logo/logo.png" alt="Logo" class="h-12 sm:h-20 w-auto mt-6">
        </a>
      </div>
    </div>`;
}

export async function HistoryAfterRender(): Promise<void> {
  injectConnectButton();
  
  if (isConnected && currentUser && currentUser.username) {
    try {
		// console.log(currentUser.username);
      const res = await fetch(`/api/users/${encodeURIComponent(currentUser.username)}/history`, {
     	method: "GET",
		credentials: "include",
      });
      
      if (res.ok) {
        const data = await res.json();
        
        historyList = data.map((item: any) => ({
          player1Score: item.player1Score || item.score1 || 0,
          player2Score: item.player2Score || item.score2 || 0,
          date: item.started_at_fmt,
          winner_id: item.winner_id,
        }));
        // console.log(historyList)
        const appElement = document.getElementById("app");
        if (appElement) {
          appElement.innerHTML = History();
        }
        
        // console.log("History loaded:", historyList);
      } else {
        console.error("Error while trying to get history", res.status);
      }
    } catch (e) {
      console.error("Fetch history error", e);
    }
  }
  
  // console.log("History page loaded");
}