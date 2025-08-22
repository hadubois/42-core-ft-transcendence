import { HistoryCard } from "../components/history_card.js";


export function History(): string {
  return `
    <div class="w-screen h-screen flex items-center justify-center bg-[#e5a938]">
    <div class="flex flex-col items-center p-10 rounded-2xl text-[#e5a938] bg-gray-700 shadow-md shadow-[#e58638] w-3/4 h-3/4"> 
  	  <h1 class="text-4xl m-3" style="font-family: 'Atari'">
	  	MATCH HISTORY
	  </h1>
	  <div class="p-10 space-y-5 w-full">
		${HistoryCard(4, 2, "2025-08-20")}
		${HistoryCard(1, 5, "2025-08-18")}
		${HistoryCard(3, 3, "2025-08-15")}
	  </div>
	<img src="/public/logo/logo.png" alt="Logo" class="h-20 w-auto">
	</div>
  </div>`;
}


export function HistoryAfterRender(): void {

  console.log("History page loaded");
}