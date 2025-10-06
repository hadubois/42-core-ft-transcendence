import { config } from "./config.js";
import { state as initialState } from "./state.js";
import { ClientsMap } from "../HandleWss.js";
import { openDB } from "../../db/connections.ts";
const { db, dbPath } = openDB();

export class Game {
  constructor(id, ws, manager) {
    this.id = id;
    this.player1 = ws;
    this.player2 = null;
    this.inTournament = true;
    this.manager = manager;
    this.dt = 0;
    this.state = JSON.parse(JSON.stringify(initialState));

    if (this.state.ball.width === undefined)
      this.state.ball.width = config.BALL.SIZE;
    if (this.state.ball.height === undefined)
      this.state.ball.height = config.BALL.SIZE;
    if (this.state.ball.velocity_x === undefined)
      this.state.ball.velocity_x = config.BALL.VX ?? 25;
    if (this.state.ball.velocity_y === undefined)
      this.state.ball.velocity_y = config.BALL.VY ?? 25;
    this.state.players.forEach((p) => {
      if (p.width === undefined) p.width = config.PADDLE.WIDTH;
      if (p.height === undefined) p.height = config.PADDLE.HEIGHT;
    });

    this.readyPlayer = new Set();
    this.interval = null;
    this.lastNow = Date.now();
  }

  /* getters/ setters */
  setPlayer2(ws) {
    this.player2 = ws;
  }

  setRandomVelocity() {
    const possibleX = [-1, 1];
    const possibleY = [-1, 1];
    const dirX = possibleX[Math.floor(Math.random() * possibleX.length)];
    const dirY = possibleY[Math.floor(Math.random() * possibleY.length)];
    this.state.ball.velocity_x = dirX * (config.BALL.VELOCITY_X ?? 200);
    this.state.ball.velocity_y = dirY * (config.BALL.VELOCITY_Y ?? 150);
  }

  addReadyPlayer(ws) {
    this.readyPlayer.add(ws);
  }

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
  init(ws, flag = false) {
	this.updateName();
    const payload = JSON.stringify({
      type: "game_init",
      data: { config, state: this.state },
    });

    if (flag) {
      this.player1.send(payload);
      this.player2.send(payload);
      this.run();
      return;
    }

    ws.send(payload);
  }

  run() {
    this.broadcast("game_start", "n3mo is really a Bo$$ ");
    this.state.isRunning = true;
    this.lastNow = Date.now();
    this.interval = setInterval(() => this.update(), 1000 / 30);
  }

  stop() {
    clearInterval(this.interval);
  }

  score() {
    if (this.state.ball.x <= 0) this.state.players[0].score++;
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

    if (this.state.ball.y <= 0) {
      this.state.ball.y = 0;
      this.state.ball.velocity_y *= -1;
    } else if (
      this.state.ball.y + this.state.ball.height >=
      config.GAME.HEIGHT
    ) {
      this.state.ball.y = config.GAME.HEIGHT - this.state.ball.height;
      this.state.ball.velocity_y *= -1;
    }

    if (
      this.state.ball.x <= 0 ||
      this.state.ball.x >= config.GAME.WIDTH - this.state.ball.width
    ) {
      this.score();
      let hasWinner = false;
      this.state.players.forEach((p) => {
	  this.updateName()
        if (p.score >= 3) {
          this.state.winner = p.name;
          console.log(`[server] score win ${p.score}`);
          this.endGame();
          hasWinner = true;
        }
      });

      if (!hasWinner) this.restart();
    }

    this.state.players.forEach((p) => {
      if (p.dir !== 0) {
        let newY = p.y + p.dir * config.PADDLE.VELOCITY_Y * this.dt;
        newY = Math.max(
          0,
          Math.min(newY, config.GAME.HEIGHT - config.PADDLE.HEIGHT)
        );
        p.y = newY;
      }

      const paddle = {
        x: p.x,
        y: p.y,
        width: p.width ?? config.PADDLE.WIDTH,
        height: p.height ?? config.PADDLE.HEIGHT,
      };
      this.handleCollision(this.state.ball, paddle);
    });

    this.state.timestamp = Date.now();
    const payload = JSON.stringify({ type: "game_update", data: this.state });
    this.player1?.send(payload);
    this.player2?.send(payload);
  }

  updateBall() {
    const now = Date.now();
    this.dt = (now - this.lastNow) / 1000;
    this.lastNow = now;

    this.state.ball.x += this.state.ball.velocity_x * this.dt;
    this.state.ball.y += this.state.ball.velocity_y * this.dt;
  }

  updatePaddleDir(ws, key) {
    const playerId = this.findPlayerId(ws);

    if (!playerId) {
      ws.send(
        JSON.stringify({
          type: "error",
          data: "ws not found, can't update thisState",
        })
      );
      return;
    }

    this.state.players[playerId - 1].dir = this.getPaddleDirection(key);
  }

  /* utils */
  broadcast(type, data) {
    const payload = JSON.stringify({ type: type, data: data });
    this.player1?.send(payload);
    this.player2?.send(payload);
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

    const minOverlap = Math.min(
      overlapLeft,
      overlapRight,
      overlapTop,
      overlapBottom
    );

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

  createHistory() {
	
	console.log("les nouveaux noms: ", this.state.players[0].name, this.state.players[1])
    this.history = {
      playerId1: this.state.players[0].name,
      playerId2: this.state.players[1].name,

      score1: this.state.players[0].score,
      score2: this.state.players[1].score,

      winnerId: this.state.winner,
      timestamp: Date.now(),
    };
	console.log(this.history.playerId1);
	console.log(this.history.playerId2);
	this.broadcast("game_history", this.history);
	this.updateName();
    const result = db
      .prepare(
        `
        INSERT INTO matches (player1_id, player2_id, winner_id, score1, score2)
        VALUES (?, ?, ?, ?, ?)
    `
      )
      .run(
        this.history.playerId1.toString(),
        this.history.playerId2.toString(),
        this.history.winnerId.toString(),
        this.history.score1,
        this.history.score2
      );
	  console.log("history saved");

  }

  setWinner(disconnectedWs) {
    console.log(`[server] A default winner was set`);
	this.updateName();
    if (this.player1 === disconnectedWs)
      this.state.winner = this.state.players[0].name;
    else this.state.winner = this.state.players[1].name;

    this.endGame();
  }

  updateName() {
    this.state.players[1].name = ClientsMap.get(this.player1);
    this.state.players[0].name = ClientsMap.get(this.player2);
  }

  endGame() {
    this.state.isRunning = false;
    this.stop();

    this.broadcast("game_over", { gameId: this.id, state: this.state });
    this.createHistory();
    // this.broadcast("game_history", this.history);
    this.manager.deleteRoom(this.id);
  }
}
