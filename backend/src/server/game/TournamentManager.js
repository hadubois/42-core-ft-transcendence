import { Tournament } from "./Tournament.js";
import { generateId } from "./utils.js";

export class TournamentManager {
    constructor() {
        this.tournaments = new Map();
    };

    createTournament(ws, name) {
        const id = generateId();
        const tournament = new Tournament(id, ws, name, this);
        if (tournament)
            this.tournaments.set(id, tournament);
        return tournament;
    }

    findTournamentById(id) {
        return this.tournaments.get(id) || null;
    }

    findTournamentByWs(ws) {
        for (const [, tournament] of this.tournaments) {
            if (tournament.players.some(player => player.ws === ws)) {
                return tournament;
            }
        }
        return null;
    }

    deleteTournament(id) {
        this.tournaments.delete(id)
    }
};