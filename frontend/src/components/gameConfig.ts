export const config = {
  canvasWidth: 600,
  canvasHeight: 300,
  toWin: 3,

  paddleMargin: 6,
  paddleVelocityY: 3,
  get paddleHeight() { return this.canvasHeight / 10; },
  get paddleWidth() { return this.paddleHeight / 10; },

  ballVelocityX: 2,
  ballVelocityY: 2,
  get ballWidth() { return this.paddleWidth; },
  get ballHeight() { return this.paddleWidth; },
};