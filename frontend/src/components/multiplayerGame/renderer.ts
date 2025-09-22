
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
      this.context.font = "30px";
      this.context.fillStyle = "white";
    }
  }

  private scaleX(x: number, config: any) {
    return x * this.canvas.width/ config.GAME.WIDTH;
  }

  private scaleY(y: number, config: any) {
    return y * this.canvas.height / config.GAME.HEIGHT;
  }
  
  private reloadCanvas() {
    this.canvas.width = this.canvas.clientWidth;
    this.canvas.height = this.canvas.clientHeight;
    this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
  }

  public setConfig(config: any) {
    this.config = config;
  }

  public loagind() {
    this.reloadCanvas();
    this.context.fillText("LOADING...", this.canvas.width * 1/2, this.canvas.height/2);
  }

  public draw(state: any) {
    this.reloadCanvas();
  }

}