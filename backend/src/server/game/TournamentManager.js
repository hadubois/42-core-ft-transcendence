import { Tournament } from "./Tournament.js";
import { generateId } from "./utils.js";

export class TournamentManager {
    constructor() {
        this.tournaments = new Map(); // [id, Tournament]
    };

    createTournament(ws, name) {
        const id = generateId();
        const tournament = new Tournament(id, ws, name);
        if (tournament)
            this.tournaments.set(id, tournament);
        return tournament;
    }

    findTournament(id) {
        return this.tournaments.get(id);
    }
};