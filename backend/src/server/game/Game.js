import { config } from "./config.js";
import { state } from "./state.js";

export class Game {
    constructor(id, ws) {
        this.id = id;
        this.player1 = ws;
        this.player2 = null;
        this.readyCount = 2;
        this.state = state;
        this.interval = null;
        this.lastNow = Date.now()
    }

    setPlayer2(ws) { this.player2 = ws; }
    getReadyCount() { return this.readyCount; }
    addReadyPlayer() { this.readyCount ++; }

    findPlayerId(ws) {
        if (ws === this.player1) return 1;
        else if (ws === this.player2) return 2;
        return null;
    }

    init() {
        this.player1.send(JSON.stringify({ type: "game_init", data: {config, state}}))
        this.player2.send(JSON.stringify({ type: "game_init", data: {config, state}}))
    }

    run(state) {
        this.interval = setInterval(() => this.update(), 1000 / 30);
    }

    update() {
        const state = this.state;
        const now = Date.now();
        const dt = (this.lastNow - now) / 1000;
        this.lastNow = now;

        state.ball.x += state.ball.vX * dt;
        state.ball.y += state.ball.vY * dt;

        if (state.ball.y <= 0 || state.ball.y >= 150) {
            state.ball.vY *= -1;
        }

        this.player1.send(JSON.stringify({ type: "game_update", data: this.state }));
        this.player2.send(JSON.stringify({ type: "game_update", data: this.state }));
    }

    stop () {
        clearInterval(this.interval);
    }
};