import { RoomManager } from "./RoomManager.js";
import { Game } from "./Game.js";

export const manager = new RoomManager();

export function gameRouter(ws, msg) {
    switch (msg.type) {
        case "game_create":
            if (!manager.createRoom(ws))
                ws.send(JSON.stringify({ type: "error", data: "[server] Impossible to create room" }));
            break;

        case "game_join":
            manager.joinRoom(msg.data, ws)
        /*
            break;

        case "game_ready":
        */
            manager.printRooms();
            const game = manager.findGameBySocket(ws);
            if (!game)
                console.log("NO GAME FOUND")

            if (manager.canStart(game) >= 2)
                manager.initGame(game);
            break;

        default:
            ws.send(JSON.stringify({ type: "invalid type " + msg.type }));
    }
}