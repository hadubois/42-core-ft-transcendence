import { injectConnectButton } from "../components/connectButton.js";
import { HistoryCard } from "../components/History_card.js";
import { NotLogged } from "../components/NotLogged.js";
import { t } from "../main.js";

export function History(): string {
  let isLogged: boolean = true;

  const loggedContent: string = `
  <div class="p-10 space-y-5 w-full flex-grow overflow-y-auto">
    ${HistoryCard(11, 2, "2025-08-20")}
    ${HistoryCard(1, 11, "2025-08-18")}
    ${HistoryCard(3, 11, "2025-08-15")}
  </div>
  `;

  return `
    <div class="w-screen h-screen flex items-center justify-center bg-gray-700 md:bg-[#e5a938] lg:bg-[#e5a938]">
      <div class="flex flex-col items-center p-10 rounded-2xl text-[#e5a938] bg-gray-700 w-3/4 h-3/4"> 
        <h1 class="sm:text-3xl md:text-4xl lg:text-4xl m-3 text-center" style="font-family: 'Atari'">
        ${t("history.matchHistory")}
      </h1>
      
      ${isLogged ? loggedContent : NotLogged()}
    
      <a href="/" aria-label="home">
        <img src="/public/logo/logo.png" alt="Logo" class="h-12 sm:h-20 w-auto mt-6">
      </a>
    
    </div>
  </div>`;
}

export function HistoryAfterRender(): void {
  injectConnectButton();
  console.log("History page loaded");
}
