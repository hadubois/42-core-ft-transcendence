import { shuffleArray } from "./utils.js";

export class Tournament {
    constructor(id, ws, name) {
        this.id = id;
        this.players = [{ws: ws, name: name}]
        this.full = false;
        this.readyCount = 0;
    }

    addPlayer(ws, name) {
        if (!this.full) {
            this.players.push({ws: ws, name: name})
            this.full = this.players.length === 4;
            if(this.players.length === 4) {
                /* TODO enlever quand il y aura les vrais noms */
                for (let i = 0; i < 4; i++)
                    this.players[i].name = "id" + i;
                this.players = shuffleArray(this.players);
            }
        }
    }

    getPlayersName() {
        let players = [];

        this.players.forEach(elt => {
            players.push(elt.name)
        });
        return players;
    }

    defineNextMatch() {
        if(!this.full)
            return;
        shuffleArray(this.players);
    }
};