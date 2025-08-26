export function MiddleLine(): string {
	let segments = "";
	for (let i = 0; i < 12; i++) {
		segments += `<div class="bg-white w-6 h-14 rounded-md"></div>`;
	}	
  return `<div class="absolute left-1/2 top-0 h-full flex flex-col justify-around items-center">${segments}</div>`;
}