export function MiddleLine(): string {
  let segments = "";
  for (let i = 0; i < 10; i++) {
    segments += `<div class="bg-white w-6 sm:h-4 md:h-6 lg:h-14 rounded-md"></div>`;
  }
  return `<div class="absolute left-1/2 top-0 h-full flex flex-col justify-around items-center">${segments}</div>`;
}
