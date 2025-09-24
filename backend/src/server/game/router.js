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
            var game = manager.findGameBySocket(ws);
            if (!game)
                console.log("NO GAME FOUND")

            if (manager.canStart(game) >= 2)
                game.init();
            break;
        case "game_move":
            /*
            if (game.findPlayer(ws) === game.player1) {
                game.player1.y += 1;
            }
            else if (game.findPlayer(ws) === game.player2) {
                game.player2.y += 1;
            }
            else
                ws.send(JSON.stringify({type: "error", data: "ws not found, can't update gameState"}))

            */
            var game = manager.findGameBySocket(ws);
            if (!game)
                ws.send(JSON.stringify({type: "error", data: "game not found"}))
            game.state.players[0].y += 3;
            game.state.players[1].y -= 3;

            game.player1.send(JSON.stringify({type: "game_update", data: game.state}));
            game.player2.send(JSON.stringify({type: "game_update", data: game.state}));
            break;

        default:
            ws.send(JSON.stringify({ type: "invalid type " + msg.type }));
    }
}