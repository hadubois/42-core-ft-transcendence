import { shuffleArray } from "./utils.js";
import { manager } from "./router.js";

export class Tournament {
    constructor(id, ws, name, tmanager) {
        this.id = id;
        this.players = [{ ws: ws, name: name }];
        this.full = false;
        this.tmanager = tmanager;

        this.match = [];
        this.winner = [];
    }

    addPlayer(ws, name) {
        if (!this.full) {
            this.players.push({ ws: ws, name: name })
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

    findPlayerByName(name) {
        return this.players.find(elt => elt.name === name) || null;
    }

    createSemiRooms() {
        this.match[0] = manager.createRoom(this.players[0].ws, this.players[1].ws)
        this.match[1] = manager.createRoom(this.players[2].ws, this.players[3].ws)
    }

    createFinalRoom() {
        this.match[2] = manager.createRoom(this.winner[0].ws, this.winner[1].ws)
    }

    setWinner(gameId, name) {
        if (gameId === this.match[0].id && !this.winner[0])
            this.winner[0] = this.findPlayerByName(name);
        else if (gameId === this.match[1].id && !this.winner[1])
            this.winner[1] = this.findPlayerByName(name);
        else if (this.match[2] && gameId === this.match[2].id) {
            this.broadcast("tournament_end", name);
            this.tmanager.deleteTournament(this.id);
            return;
        }

        if (this.winner[0] && this.winner[1]) {
            this.initFinal();
        }
    }


    initFinal() {
        if (this.winner[0] && this.winner[1] && !this.match[2]) {
            this.match[2] = manager.createRoom(this.winner[0].ws, this.winner[1].ws);

            this.players.forEach(player => {
                const isWinner =
                    player.name === this.winner[0].name ||
                    player.name === this.winner[1].name;

                const msg = {
                    type: "tournament_final",
                    data: {
                        readyPlayers: [this.winner[0].name, this.winner[1].name],
                        winner: isWinner
                    }
                };

                player.ws.send(JSON.stringify(msg));
            });
        }
    }


    broadcast(type, msg) {
        this.players.forEach(pWs => {
            pWs.ws.send(JSON.stringify({
                type: type,
                data: msg
            }))
        });
    }
};