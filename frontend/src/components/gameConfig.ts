export const config = {
  canvasWidth: 600,
  canvasHeight: 300,
  toWin: 3,

  paddleMargin: 15,
  paddleVelocityY: 3,
  get paddleHeight() { return this.canvasHeight / 4; },
  get paddleWidth() { return this.paddleHeight / 5; },

  ballVelocityX: 2,
  ballVelocityY: 2,
  get ballWidth() { return this.paddleWidth; },
  get ballHeight() { return this.paddleWidth; },
};