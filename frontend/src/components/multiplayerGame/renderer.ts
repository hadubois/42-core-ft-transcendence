export class multiplayerGameRenderer {
  private canvas: HTMLCanvasElement;
  private context: CanvasRenderingContext2D;
  private config: any;
  private fontSize: number;

  constructor(canvas: HTMLCanvasElement) {
    this.fontSize = 0;
    this.canvas = canvas;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error("Impossible to get 2d Context");
    } else {
      this.context = ctx;
    }
  }

  private scaleX(x: number) {
    return x * this.canvas.width / this.config.GAME.WIDTH;
  }

  private scaleY(y: number) {
    return y * this.canvas.height / this.config.GAME.HEIGHT;
  }

  private reloadCanvas() {
    this.canvas.width = this.canvas.clientWidth;
    this.canvas.height = this.canvas.clientHeight;
    this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.setFontSize()
    this.context.font = `${this.fontSize}px Atari`;
    this.context.fillStyle = "white";
  }

  public setConfig(config: any) {
    this.config = config;
  }

  public loading() {
    this.reloadCanvas();
    this.context.fillText("...", this.canvas.width * 1/2, this.canvas.height / 2);
  }

  public draw(state: any) {
    this.reloadCanvas();

    state.players.forEach((elt: any) => {
      this.context.fillRect(
        this.scaleX(elt.x),
        this.scaleY(elt.y),
        this.scaleX(this.config.PADDLE.WIDTH),
        this.scaleY(this.config.PADDLE.HEIGHT)
      );
    });

    this.context.fillRect(
      this.scaleX(state.ball.x),
      this.scaleY(state.ball.y),
      this.scaleX(this.config.BALL.SIZE),
      this.scaleY(this.config.BALL.SIZE)
    );

    this.drawScore(state);
    this.drawMiddleLine();
  }

  public displayWinner(state: any) {
    this.reloadCanvas();
    this.context.fillText(`${state.winner}`, this.canvas.width * 1/3, this.canvas.height/2);
    this.context.fillText(`won`, this.canvas.width * 1/3, this.canvas.height/2 + this.fontSize * 1.25);
  }
  
  private setFontSize() {
    this.fontSize = 5 * (this.canvas.height / this.config.GAME.HEIGHT);
  }

  public drawMiddleLine() {
    for (let y = 0; y < this.config.GAME.HEIGHT; y += this.config.BALL.SIZE * 3) {
      this.context.fillRect(
        this.scaleX(this.config.GAME.WIDTH / 2 - this.config.BALL.SIZE / 2),
        this.scaleY(y),
        this.scaleX(this.config.BALL.SIZE / 2),
        this.scaleY(this.config.BALL.SIZE * 2)
      );
    }
  }

  public drawScore(state: any) {
    this.context.fillText(`${state.players[0].score?? 0}`, this.canvas.width * 3/4, this.fontSize * 1,25);
    this.context.fillText(`${state.players[1].score?? 0}`, this.canvas.width * 1/4, this.fontSize * 1,25);
  }
}