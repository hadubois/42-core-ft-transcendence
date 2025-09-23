import { Game } from "./Game.js";
import { generateId } from "./utils.js";
import { config } from "./config.js";

export class RoomManager {
  constructor() {
    this.rooms = new Map();
  }

  createRoom(ws) {
    const roomId = generateId();
    if (!roomId)
      return null;
    const game = new Game(roomId, ws);
    if (!game)
      return null;
    this.rooms.set(roomId, game);
    ws.send(JSON.stringify({ type: "game_created", data: roomId }));
    return game;
  }

  joinRoom(data, ws) {
    const roomId = data.roomId.trim()
    console.log("data.roomID: " + roomId)
    console.log("Available rooms:", [...this.rooms.keys()]);

    if (!this.rooms.has(roomId)) {
      ws.send(JSON.stringify({ type: "error", data: "[server] Impossible to join room: " + roomId }));
      return null;
    }

    this.rooms.get(roomId).player2 = ws;
    ws.send(JSON.stringify({ type: "game_joined", data: "no data" }));
  }

  findGameBySocket(ws) {
    for (const game of this.rooms.values()) {
      console.log("[debug find]", game.id, game.player1 === ws, game.player2 === ws);
      if (game.player1 === ws || game.player2 === ws) {
        game.addReadyPlayer()
        console.log("[addReadyPlayer o.k]")
        return game;
      }
    }
    return null;
  }

  canStart(game) {
    game.addReadyPlayer();
    return game.getReadyCount();
  }

  initGame(game) {
    game.player1.send(JSON.stringify({ type: "game_init", data: config }))
    game.player2.send(JSON.stringify({ type: "game_init", data: config }))
  }

  printRooms() {
    this.rooms.forEach((elt) => console.log("[elt]: ", elt.id));
  }
}