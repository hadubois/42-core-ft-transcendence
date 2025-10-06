import { displayEnd, displayFinal, displaySemi, displayTournamenId, waitPlayers } from "./remoteTournament.js";
import { ws } from "../wsService.js";

export function tournamentRouter(msg: any) {
    switch(msg.type) {
        case "tournament_created":
            displayTournamenId(msg.data);
            break;

        case "tournament_joined":
            // console.log("You joined the tournament n.", msg.data)
            if (!msg.data.full)
                waitPlayers(msg.data);
            else
                displaySemi(msg.data, ws!);
            break;

        case "tournament_final":
            displayFinal(msg.data, ws!);
            break;

        case "tournament_end":
            // console.debug(`[${msg.type}] ${msg.data}`)
            displayEnd(msg.data);
            break;

        default: console.log("[error] unknow type: ", msg.type)
    }
}