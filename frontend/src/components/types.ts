export interface GameState {
  score1: number;
  score2: number;
  winner: string;
  gameOver: boolean;
  keys: Set<string>;
}

export interface GameObject {
  x: number;
  y: number;
  width: number;
  height: number;
  velocityY?: number;
  velocityX?: number;
}

// La configuration du jeu
export interface GameConfig {
  canvasWidth: number;
  canvasHeight: number;
  toWin: number;
  paddleMargin: number;
  paddleVelocityY: number;
  paddleHeight: number;
  paddleWidth: number;
  ballVelocityX: number;
  ballVelocityY: number;
  ballWidth: number;
  ballHeight: number;
}