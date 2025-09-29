import { shuffleArray } from "./utils.js";
import { manager } from "./router.js";

export class Tournament {
    constructor(id, ws, name) {
        this.id = id;
        this.players = [{ ws: ws, name: name }];
        this.full = false;
        this.match1 = null;
        this.match2 = null;
        this.match3 = null;
    }

    addPlayer(ws, name) {
        if (!this.full) {
            this.players.push({ws: ws, name: name})
            this.full = this.players.length === 4;
        }
    }

    getPlayersName() {
        let players = [];

        this.players.forEach(elt => {
            players.push(elt.name)
        });
        return players;
    }

    createSemiRooms() {
        this.match1 = manager.createRoom(this.players[0].ws, this.players[1].ws)
        this.match2 = manager.createRoom(this.players[2].ws, this.players[3].ws)
    }
};