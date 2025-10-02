import { RoomManager } from "./RoomManager.js";
import { Game } from "./Game.js";
import { TournamentManager } from "./TournamentManager.js";

export const manager = new RoomManager();

export function gameRouter(ws, msg) {
    switch (msg.type) {
        case "game_create":
            const game = manager.createRoom(ws);
            if (game)
                ws.send(JSON.stringify({ type: "game_created", data: game.id }));
            else
                ws.send(JSON.stringify({ type: "error", data: "[server] Impossible to create room" }));
            break;

        case "game_join": {
            manager.joinRoom(msg.data, ws)
                break;
        }
        
        case "game_ready": {
            let game = manager.findGameBySocket(ws);
            if (!game)
                return ws.send(JSON.stringify({type: "error", data: "ready_game: Game not found"}))

            game.addReadyPlayer(ws);
            console.log(`${game.readyPlayer.size} players ready for game ${game.id}`);
            game.init(ws);

            if (game.readyPlayer.size === 2)
                game.run();
                return ws.send(JSON.stringify({type: "error", data: "game just begin"}))
            break;
        }

        case "game_move": {
            let game = manager.findGameBySocket(ws);
            if (!game)
                ws.send(JSON.stringify({ type: "error", data: "game not found" }))
            game.updatePaddleDir(ws, msg.data);
            break;
        }

        default:
            ws.send(JSON.stringify({ type: "invalid type " + msg.type }));
    }
}