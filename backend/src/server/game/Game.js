export class Game {
    constructor(id, ws) {
        this.id = id;
        this.player1 = ws;
        this.player2 = null;
        this.readyCount = 2;
    }

    setPlayer2(ws) { this.player2 = ws; }

    getReadyCount() { return this.readyCount; }

    addReadyPlayer() { this.readyCount ++; }

    findPlayer(ws) {
        if (ws === this.player1) return 1;
        else if (ws === this.player2) return 2;
        return null;
    }
};