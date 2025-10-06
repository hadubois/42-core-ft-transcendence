import { config } from "./config.js";

export const state = {
  players: [
    {
      id: 1,
      x: config.PADDLE.MARGIN,
      y: config.GAME.HEIGHT/2 - config.PADDLE.HEIGHT/2,
      score: 0,
      dir: 0,
      name: null,
	  userId: -1,
    },
    {
      id: 2,
      x: config.GAME.WIDTH - config.PADDLE.WIDTH - config.PADDLE.MARGIN,
      y: config.GAME.HEIGHT/2 - config.PADDLE.HEIGHT/2,
      score: 0,
      dir: 0,
      name: null,
	  userId: -1,
    }
  ],

  ball: {
    x: config.GAME.WIDTH/2 - config.BALL.SIZE/2,
    y: config.GAME.HEIGHT/2 - config.BALL.SIZE/2,
    velocity_x: config.BALL.VELOCITY_X,
    velocity_y: config.BALL.VELOCITY_Y,
  },

  isRunning: false,
  winner: null
};