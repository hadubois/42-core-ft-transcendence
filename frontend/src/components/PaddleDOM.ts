export function PaddleDOM(id: string, side: "left" | "right") {
  const position = side === "left" ? "left-20" : "right-20";
  return `
    <div id="${id}" class="paddle absolute ${position} top-1/2 -translate-y-1/2 w-7 h-40 rounded-xl bg-white"></div>
  `;
}