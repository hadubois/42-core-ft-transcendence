import { displayReadyBtn, displayTournamenId, waitPlayers } from "./remoteTournament.js";

export function tournamentRouter(msg: any) {
    switch(msg.type) {
        case "tournament_created":
            displayTournamenId(msg.data);
            break;

        case "tournament_joined":
            console.log("You joined the tournament n.", msg.data)
            if (!msg.data.full)
                waitPlayers(msg.data);
            else
                displayReadyBtn(msg.data);
            break;

        default: console.log("[error] unknow type: ", msg.type)
    }
}