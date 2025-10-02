import { TournamentManager } from "./TournamentManager.js";
import { shuffleArray } from "./utils.js";
import { ClientsMap } from "../HandleWss.js";

const tManager = new TournamentManager();
let tournament;

export function tournamentRouter(ws, msg, name) {
    switch (msg.type) {
        case "tournament_create": {
            const tournament = tManager.createTournament(ws, name);
            if (tournament)
                ws.send(JSON.stringify({ type: "tournament_created", data: tournament.id }))
            break;
        }

        case "tournament_join":
            handleTournamentJoin(ws, msg, name);
            break;

        case "tournament_gOver": {
            if (!tManager) return;
            const tournament = tManager.findTournamentByWs(ws)
            if (!tournament) return;
            tournament.setWinner(msg.data.gameId, msg.data.winner);
            break;
        }

        default:
            ws.send(JSON.stringify({ type: "error", data: "[server] unknow type : " + msg.type }))
    }
}

/* ------------------------------------------------[ HELPERS ]------------------------------------------------ */
function handleTournamentJoin(ws, msg, name) {
    tournament = tManager.findTournamentById(msg.data)

    if (tournament && !tournament.full) {
        tournament.addPlayer(ws, name);
        let p = tournament.getPlayersName();

        if (tournament.full) {
            tournament.players = shuffleArray(tournament.players);
            tournament.createSemiRooms();
            p = tournament.getPlayersName();
        }

        tournament.players.forEach(pWs => {
            pWs.ws.send(JSON.stringify({
                type: "tournament_joined",
                data: {
                    id: tournament.id,
                    readyPlayers: p,
                    full: tournament.full
                }
            }))
        });
    }
    else
        ws.send(JSON.stringify({ type: "error", data: "tournament already full" }))
}