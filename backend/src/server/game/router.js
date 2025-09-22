import { createRoom } from "./lobby.js";
import { joinRoom } from "./lobby.js";

export function gameRouter(ws, msg) {
    switch (msg.type) {
        case "game_create":
            createRoom(ws)
            break;

        case "game_join":
            joinRoom(ws, msg.data)
            break;

        /* TODO ajouter un etat ready or not */

        default:
            ws.send(JSON.stringify({ type: "invalid type " + msg.type }));
    }
}