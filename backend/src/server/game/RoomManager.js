import { Game } from "./Game.js";
import { generateId } from "./utils.js";
import { config } from "./config.js";

export class RoomManager {
  constructor() {
    this.rooms = new Map();
  }

  createRoom(ws, ws2 = null) {
    const roomId = generateId();
    if (!roomId)
      return null;

    const game = new Game(roomId, ws);
    if (!game)
      return null;

    if(ws2)
      game.setPlayer2(ws2)

    this.rooms.set(roomId, game);
    return game;
  }

  joinRoom(data, ws) {
    const roomId = data.roomId.trim()

    if (!this.rooms.has(roomId)) {
      ws.send(JSON.stringify({ type: "error", data: "[server] Impossible to join room: " + roomId }));
      return null;
    }

    this.rooms.get(roomId).player2 = ws;
    ws.send(JSON.stringify({ type: "game_joined", data: "no data" }));
  }

  findGameBySocket(ws) {
    for (const game of this.rooms.values()) {
      if (game.player1 === ws || game.player2 === ws) {
        game.addReadyPlayer()
        return game;
      }
    }
    return null;
  }

  canStart(game) {
    game.addReadyPlayer();
    return game.getReadyCount() === 2;
  }

  printRooms() {
    this.rooms.forEach((elt) => console.log("[elt]: ", elt.id));
  }
}