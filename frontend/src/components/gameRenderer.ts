import { paddle1 } from "./gameLogic.js";
import { type GameState, type GameObject } from "./types.js";

let username = "";

export class GameRenderer {
  private canvas: HTMLCanvasElement;
  private context: CanvasRenderingContext2D;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      throw new Error("Impossible to get 2d Context");
    } else {
      this.context = ctx;
      this.context.font = "30px";
    }
  }

  public draw(
    state: GameState,
    p1: GameObject,
    p2: GameObject,
    b: GameObject
  ): void {
    this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);

    if (state.gameOver) {
      this.drawEndScreen(state);
      return;
    }

    this.context.fillStyle = "white";
    this.context.fillRect(p1.x, p1.y, p1.width, p1.height);
    this.context.fillRect(p2.x, p2.y, p2.width, p2.height);
    this.context.fillRect(b.x, b.y, b.width, b.height);
  }

  private drawEndScreen(state: GameState): void {
    this.context.fillStyle = "#e5a938";
    if (state.winner) {}
    this.context.textAlign = "center";
  }

  public displayText(text1: string, text2: string) {
     this.context.fillText(text1, this.canvas.width * 1/2, this.canvas.height/2);
     this.context.fillText(text2, this.canvas.width * 1/2, this.canvas.width/2);
  }
}