import { RoomManager } from "./RoomManager.js";
import { Game } from "./Game.js";

export const manager = new RoomManager();

export function gameRouter(ws, msg) {
    switch (msg.type) {
        case "game_create":
            if (!manager.createRoom(ws))
                ws.send(JSON.stringify({ type: "error", data: "[server] Impossible to create room" }));
            break;

        case "game_join": {
            manager.joinRoom(msg.data, ws)
            /*
                break;
        }
        
            case "game_ready": {
            */
            manager.printRooms();
            let game = manager.findGameBySocket(ws);
            if (!game)
                console.log("NO GAME FOUND")

            if (manager.canStart(game) >= 2) {
                game.init();
                setTimeout(()=> {}, 3000)
                game.run();
            }
            break;
        }

        case "game_move": {
            let game = manager.findGameBySocket(ws);
            if (!game)
                ws.send(JSON.stringify({ type: "error", data: "game not found" }))

            const playerId = game.findPlayerId(ws);
            if (playerId === 1)
                game.state.players[0].y += 1;
            else if (playerId === 2)
                game.state.players[1].y -= 1;
            else
                ws.send(JSON.stringify({ type: "error", data: "ws not found, can't update gameState" }))

            game.player1.send(JSON.stringify({ type: "game_update", data: game.state }));
            game.player2.send(JSON.stringify({ type: "game_update", data: game.state }));
            break;
        }

        default:
            ws.send(JSON.stringify({ type: "invalid type " + msg.type }));
    }
}