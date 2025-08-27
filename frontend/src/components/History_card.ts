export function HistoryCard(score1: number, score2: number, date: string): string {
	const lost = score1 < score2;	
	if (lost) {
	  return `
	  <div class="bg-gray-800 text-red-600 rounded-xl p-4 sm:p-5 lg:p-6 shadow-md
	  flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
      <span class="text-base sm:text-lg lg:text-xl font-bold" style="font-family: 'Atari'">${date}</span>
      <span class="text-xl sm:text-2xl lg:text-3xl font-extrabold" style="font-family: 'Pong-score'">${score1}-  ${score2}</span>
	  </div>
	  `;
	} else {
	  return `
	  <div class="bg-gray-800 text-green-600 rounded-xl p-4 sm:p-5 lg:p-6 shadow-md
	  flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
      <span class="text-base sm:text-lg lg:text-xl font-bold" style="font-family: 'Atari'">${date}</span>
      <span class="text-xl sm:text-lg lg:text-3xl font-extrabold" style="font-family: 'Pong-score'">${score1}-  ${score2}</span>
	  </div>
	  `;
	}
}
	