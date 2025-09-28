export class Tournament {
    constructor(id, ws) {
        this.id = id;
        this.players = [ws]
        this.full = false;
    }

    addPlayer(ws) {
        if (!this.full) {
            this.players.push(ws)
            this.full = this.players.length === 4;
        }
    }

    defineNextMatch() {
        if(!this.full)
            return;
    }
};