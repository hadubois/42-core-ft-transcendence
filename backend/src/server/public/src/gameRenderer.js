export class GameRenderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.context = canvas.getContext('2d');
    this.context.font = "30px monospace";
  };

  setConfig(conf) {
    this.config = conf;
  }

  wait() {
    this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.context.fillStyle = "white";
    this.context.fillText("waiting for a second player ... ", this.canvas.width * 1/10, this.canvas.height * 1/2);
  };

  draw() {
    console.log(this.canvas.width);
    console.log(scale(this.canvas.width));
  };
  scaleX(x) {
    return x * (this.canvas.width / this.config.GAME.WIDTH)
  };
  /*
  scaleY() {

  };
  */
};