import { config } from "./config.js";
import { state as initialState } from "./state.js";

export class Game {
  constructor(id, ws) {
    this.id = id;
    this.player1 = ws;
    this.player2 = null;
    this.inTournament = false;

    this.state = JSON.parse(JSON.stringify(initialState));

    if (this.state.ball.width === undefined) this.state.ball.width = config.BALL.SIZE;
    if (this.state.ball.height === undefined) this.state.ball.height = config.BALL.SIZE;
    if (this.state.ball.velocity_x === undefined) this.state.ball.velocity_x = config.BALL.VX ?? 25;
    if (this.state.ball.velocity_y === undefined) this.state.ball.velocity_y = config.BALL.VY ?? 25;
    this.state.players.forEach(p => {
      if (p.width === undefined) p.width = config.PADDLE.WIDTH;
      if (p.height === undefined) p.height = config.PADDLE.HEIGHT;
    });

    this.readyCount = 2; // remettre a 0
    this.interval = null;
    this.lastNow = Date.now();
  }

  /* getters/ setters */
  setPlayer2(ws) { this.player2 = ws; }

  setRandomVelocity() {
    const possibleX = [-1, 1];
    const possibleY = [-1, 1];
    const dirX = possibleX[Math.floor(Math.random() * possibleX.length)];
    const dirY = possibleY[Math.floor(Math.random() * possibleY.length)];
    this.state.ball.velocity_x = dirX * (config.BALL.VELOCITY_X ?? 200);
    this.state.ball.velocity_y = dirY * (config.BALL.VELOCITY_Y ?? 150);
  }

  addReadyPlayer() { this.readyCount++; }

  getReadyCount() { return this.readyCount; }

  getPaddleDirection(key) {
    const step = config.PADDLE?.VELOCITY_Y ?? 5;
    if (key === "up") return -step;
    else if (key === "down") return step;
    return 0;
  }

  findPlayerId(ws) {
    if (ws === this.player1) return 1;
    else if (ws === this.player2) return 2;
    return null;
  }

  /* game states */
  init() {
    const payload = JSON.stringify({ type: "game_init", data: { config, state: this.state } });
    this.player1?.send(payload);
    this.player2?.send(payload);
  }

  run() {
    this.state.isRunning = true;
    this.lastNow = Date.now();
    this.interval = setInterval(() => this.update(), 1000 / 60);
  }

  stop() {
    this.state.isRunning = false;
    clearInterval(this.interval);
  }

  score() {
    if (this.state.ball.x <= 0)
      this.state.players[0].score++;
    else if (this.state.ball.x >= config.GAME.WIDTH - this.state.ball.width)
      this.state.players[1].score++;
  }

  restart() {
    this.state.ball.x = config.GAME.WIDTH / 2;
    this.state.ball.y = config.GAME.HEIGHT / 2;
    this.setRandomVelocity();
  }

  /* game logic */
  update() {
    this.updateBall();

    if (this.state.ball.y <= 0 || this.state.ball.y >= config.GAME.HEIGHT - config.BALL.SIZE)
      this.state.ball.velocity_y *= -1;

    if (this.state.ball.x <= 0 || this.state.ball.x >= config.GAME.WIDTH - this.state.ball.width) {
      this.score();

      this.state.players.forEach((p) => {
        if (p.score >= 3) {
          this.state.winner = `player${p.id}`;
          this.broadcast("game_over", this.state.winner);
          this.stop();
        }
      })

      if (this.state.isRunning)
        this.restart();
    }

    this.state.players.forEach(player => {
      const paddle = {
        x: player.x,
        y: player.y,
        width: player.width ?? config.PADDLE.WIDTH,
        height: player.height ?? config.PADDLE.HEIGHT
      };
      this.handleCollision(this.state.ball, paddle);
    });

    const payload = JSON.stringify({ type: "game_update", data: this.state });
    this.player1?.send(payload);
    this.player2?.send(payload);
  }

  updateBall() {
    const now = Date.now();
    const dt = (now - this.lastNow) / 1000;
    this.lastNow = now;

    this.state.ball.x += this.state.ball.velocity_x * dt;
    this.state.ball.y += this.state.ball.velocity_y * dt;
  }

  updatePaddle(ws, key) {
    const playerId = this.findPlayerId(ws);

    if (!playerId) {
      ws.send(JSON.stringify({ type: "error", data: "ws not found, can't update thisState" }));
      return;
    }

    const step = this.getPaddleDirection(key);
    const idx = playerId - 1;
    const newPos = this.state.players[idx].y + step;
    if (!this.outOfBounds(newPos)) {
      this.state.players[idx].y = newPos;
      
    } /* else if (newPos >= config.GAME.HEIGHT - config.GAME.HEIGHT)
      newPos
      */

    this.state.players.forEach(player => {
      const paddle = {
        x: player.x,
        y: player.y,
        width: player.width ?? config.PADDLE.WIDTH,
        height: player.height ?? config.PADDLE.HEIGHT
      };
      this.handleCollision(this.state.ball, paddle);
    });

    const payload = JSON.stringify({ type: "game_update", data: this.state });
    this.player1?.send(payload);
    this.player2?.send(payload);
  }

  /* utils */
  broadcast(type, data) {
    const payload = JSON.stringify({ type: type, data: data });
    this.player1?.send(payload);
    this.player2?.send(payload);
  }

  outOfBounds(y) {
    return (y <= 0) || (y >= config.GAME.HEIGHT - config.PADDLE.HEIGHT);
  }

  detectCollision(a, b) {
    return (
      a.x < b.x + b.width &&
      a.x + a.width > b.x &&
      a.y < b.y + b.height &&
      a.y + a.height > b.y
    );
  }

  handleCollision(ball, paddle) {
    if (ball.width === undefined) ball.width = config.BALL.SIZE;
    if (ball.height === undefined) ball.height = config.BALL.SIZE;

    if (!this.detectCollision(ball, paddle)) return;

    const overlapLeft = ball.x + ball.width - paddle.x;
    const overlapRight = paddle.x + paddle.width - ball.x;
    const overlapTop = ball.y + ball.height - paddle.y;
    const overlapBottom = paddle.y + paddle.height - ball.y;

    const minOverlap = Math.min(overlapLeft, overlapRight, overlapTop, overlapBottom);

    if (minOverlap === overlapLeft) {
      ball.x = paddle.x - ball.width;
      ball.velocity_x *= -1;
    } else if (minOverlap === overlapRight) {
      ball.x = paddle.x + paddle.width;
      ball.velocity_x *= -1;
    } else if (minOverlap === overlapTop) {
      ball.y = paddle.y - ball.height;
      ball.velocity_y *= -1;
    } else if (minOverlap === overlapBottom) {
      ball.y = paddle.y + paddle.height;
      ball.velocity_y *= -1;
    }
  }

};