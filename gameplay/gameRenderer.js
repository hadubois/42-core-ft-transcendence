export class GameRenderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.context = canvas.getContext('2d');
    this.context.font = "30px monospace";
  }

  draw(state, p1, p2, b) {
    this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);

    if (state.gameOver) {
      this.drawEndScreen(state);
      return;
    }

    this.context.fillStyle = "white";
    this.context.fillRect(p1.x, p1.y, p1.width, p1.height);
    this.context.fillRect(p2.x, p2.y, p2.width, p2.height);
    this.context.fillRect(b.x, b.y, b.width, b.height);
    this._drawScore(state.score1, state.score2);
    this._drawMidline();
  }

  _drawScore(score1, score2) {
    this.context.fillText(score1, (this.canvas.width * 1) / 5, 30);
    this.context.fillText(score2, (this.canvas.width * 4) / 5, 30);
  }

  _drawMidline() {
    for (let i = 10; i < this.canvas.height; i += 26) {
      this.context.fillRect(this.canvas.width / 2 - 1, i, 5, 5);
    }
  }

  drawEndScreen(state) {
    this.context.fillStyle = "skyblue";
    if (state.winner) {
      console.log(state.winner);
      this.context.fillText(
        `player ${state.winner} wins`,
        this.canvas.width * 1/3,
        this.canvas.height * 1/3
      )
    }
    this.context.fillText("press space to start",
      this.canvas.width * 1/5,
      this.canvas.height / 2
    );
  }
}