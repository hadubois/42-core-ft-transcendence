import { config } from "./config.js";
import { state } from "./state.js";

export class Game {
    constructor(id, ws) {
        this.id = id;
        this.player1 = ws;
        this.player2 = null;
        this.readyCount = 2;
        this.state = state;
    }

    setPlayer2(ws) { this.player2 = ws; }
    getReadyCount() { return this.readyCount; }
    addReadyPlayer() { this.readyCount ++; }

    findPlayer(ws) {
        if (ws === this.player1) return 1;
        else if (ws === this.player2) return 2;
        return null;
    }

    init() {
        this.player1.send(JSON.stringify({ type: "game_init", data: {config, state}}))
        this.player2.send(JSON.stringify({ type: "game_init", data: {config, state}}))
        this.runGame(this.state);
    }

    runGame(state) {
        ;
    }
};