import { TournamentManager } from "./TournamentManager.js";

const tManager = new TournamentManager();
let tournament;

export function tournamentRouter(ws, msg) {
    switch (msg.type) {
        case "tournament_create": {
            const tournament = tManager.createTournament(ws);
            if (tournament)
                ws.send(JSON.stringify({ type: "tournament_created", data: tournament.id }))
            break;
        }
        
        case "tournament_join":
            tournament = tManager.findTournament(msg.data)
            if (tournament && !tournament.full) {
                tournament.addPlayer(ws);
                tournament.players.forEach(pWs => {
                    pWs.send(JSON.stringify({
                        type: "tournament_joined",
                        data: {
                            id: tournament.id,
                            readyNb: tournament.players.length,
                            full: tournament.full
                        }
                    }))
                });
            }
            else
                ws.send(JSON.stringify({type: "error", data: "tournament already full"}))
            break;

        default:
            ws.send(JSON.stringify({ type: "error", data: "[server] unknow type : " + msg.type }))
    }
}