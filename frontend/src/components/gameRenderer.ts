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
    // this._drawScore(state.score1, state.score2);
    // this._drawMidline();
  }

  //   private _drawScore(score1: number, score2: number) : void {
  // 	   this.context.font = "40px PongScore";
  //     this.context.fillText(String(score1), (this.canvas.width * 1) / 5, 30);
  //     this.context.fillText(String(score2), (this.canvas.width * 4) / 5, 30);
  //   }

//   private _drawMidline() {
//     const dashWidth = paddle1.width * 0.8;
//     const dashHeight = paddle1.height * 0.8;
//     const gap = 20;

//     const x = this.canvas.width / 2 - dashWidth / 2;
//     for (let y = 10; y < this.canvas.height; y += dashHeight + gap) {
//       this.context.fillRect(x, y, dashWidth, dashHeight);
//     }
//   }

  private drawEndScreen(state: GameState): void {
    this.context.fillStyle = "#e5a938";
    if (state.winner) {
      console.log(state.winner + " wins");
      //   this.context.fillText(
      // 	`${username ? username + " wins" : "player " + state.winner + " wins"}`,
      //     this.canvas.width * 1/3,
      //     this.canvas.height * 1/3
      //   )
    }
    this.context.textAlign = "center";
  }

  public displayText(text1: string, text2: string) {
     this.context.fillText(text1, this.canvas.width * 1/2, this.canvas.height/2);
     this.context.fillText(text2, this.canvas.width * 1/2, this.canvas.width/2);
  }
}