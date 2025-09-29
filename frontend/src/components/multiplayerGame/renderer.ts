export class multiplayerGameRenderer {
  private canvas: HTMLCanvasElement;
  private context: CanvasRenderingContext2D;
  private config: any;

  constructor(canvas: HTMLCanvasElement) {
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
    this.context.font = "30px Atari";
    this.context.fillStyle = "white";
  }

  public setConfig(config: any) {
    this.config = config;
  }

  public loagind() {
    this.reloadCanvas();
    this.context.fillText("LOADING...", this.canvas.width * 1 / 2, this.canvas.height / 2);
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
    console.debug("[displaing winner]")
    this.reloadCanvas();
    this.context.fillText(`${state.winner} won`, this.canvas.width * 3/8, this.canvas.height/2);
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
    this.context.fillText(`${state.players[0].score?? 0}`, this.canvas.width * 1/4, 60);
    this.context.fillText(`${state.players[1].score?? 0}`, this.canvas.width * 3/4, 60);
  }
}