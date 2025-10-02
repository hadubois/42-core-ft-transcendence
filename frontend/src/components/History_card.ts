export function HistoryCard(
  score1: number,
  score2: number,
  date: string,
  winner_id: string,
  self: string
): string {
  const color = winner_id === self ? "text-green-600" : "text-red-600";
  return `
    <div 
      class="bg-gray-800 ${color} rounded-xl p-4 sm:p-5 lg:p-6
      flex flex-col sm:flex-row sm:justify-between sm:items-center
      gap-2 sm:gap-4 transition-all duration-200">
      
      <span class="text-sm md:text-lg lg:text-xl  text-center sm:text-left" style="font-family: 'Atari'">
        ${date}
      </span>
      
      <span class="text-xl sm:text-2xl lg:text-3xl font-extrabold text-center sm:text-right" style="font-family: 'Pong-score'">
        ${score1}- ${score2}
      </span>
    </div>
  `;
}
