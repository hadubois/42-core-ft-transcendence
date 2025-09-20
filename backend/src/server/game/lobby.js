import { generateId } from "./utils.js";
import { config } from "./config.js";

export const rooms = new Map();

export function createRoom(ws) {
    const roomId = generateId();
    if (!roomId) {
        ws.send(JSON.stringify({ type: "error", data: "[server] Impossible to create roomId" }));
        return;
    }

    const game = {
        id: roomId,
        player1: ws,
        player2: "",
    };
    rooms.set(roomId, game);
    ws.send(JSON.stringify({ type: "game_created", data: roomId }));
}

export function joinRoom(ws, data) {
    const roomId = data.roomId.trim()

    if (!rooms.has(roomId)) {
        ws.send(JSON.stringify({ type: "error", data: "[server] Impossible to join room: " + roomId }));
        return;
    }

    rooms.get(roomId).player2 = ws;
    ws.send(JSON.stringify({ type: "game_joined", data: "no data" }));

    /* TODO ajouter un etat ready or not */
    sendConfig(rooms.get(roomId));
}

export function sendConfig(game) {
    game.player1.send(JSON.stringify({ type: "game_init", data: JSON.stringify(config) }))
    game.player2.send(JSON.stringify({ type: "game_init", data: JSON.stringify(config) }))
}