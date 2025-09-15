import { GameRenderer } from "./gameRenderer.js";
export function handleGame() {
    document.getElementById("container").innerHTML = `
        <canvas id="gameCanvas" width="600" height="300" style="background-color: gray;"></canvas>
    `;
    const canvas = document.getElementById("gameCanvas");
    const renderer = new GameRenderer(canvas);
    renderer.wait();
};