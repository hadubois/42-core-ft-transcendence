import fastifyWebsocket from "@fastify/websocket";
import { tournamentRouter } from "./game/tournamentRouter.js";
import { handleChatWss, CheckIfConnected } from "./ChatHandler.js"; // MODIFICATION: Import de CheckIfConnected
import { gameRouter } from "./game/router.js";
import { openDB } from "../db/connections.ts";
import { manager } from "./game/router.js";

const { db, dbPath } = openDB();

export let ClientsMap = new Map();

export function handleWss(app) {
    app.get("/wss", { websocket: true }, (connection, req) => {
        const ws = connection;
        const cookieName = process.env.COOKIE_NAME || "session_id";
        const sid = req.cookies?.[cookieName];

        if (!sid) {
            connection.socket.close(1008, "Authentication required");
            return;
        }

        let row = db.prepare("SELECT us.username FROM users us JOIN sessions se ON se.user_id = us.user_id WHERE se.session_id = ?").get(sid);
        if (!row) {
            ws.close(1008, "Authentication required");
            return;
        }

        registerClient(ClientsMap, ws, row.username);

        ws.on("message", (raw) => {
            const msg = JSON.parse(raw.toString());
            switch (msg.type) {
                case "pong":
                    ws.isConnected = true;
                    break;

                case "chat":
                    handleChatWss(ws, raw, ClientsMap);
                    break;

                // =============================================================
                // MODIFICATION: Ajout du case pour la gestion de statut
                // =============================================================
                case "get_user_status":
                    if (msg.payload && msg.payload.username) {
                        const friendName = msg.payload.username;
                        const isConnected = CheckIfConnected(friendName, ClientsMap);

                        // On renvoie la réponse au client qui a demandé
                        ws.send(JSON.stringify({
                            type: 'user_status_response',
                            payload: {
                                username: friendName,
                                status: isConnected ? 'online' : 'offline'
                            }
                        }));
                    }
                    break;

                default:
                    if (/^game_/.test(msg.type))
                        gameRouter(ws, msg);
                    else if (/^tournament_/.test(msg.type))
                        tournamentRouter(ws, msg, ClientsMap.get(ws));
                    else
                        ws.send(JSON.stringify({ type: "error", data: "[server] Unknown message type: " + msg.type }));
            }
        });

        ws.on("close", () => {
            console.log("[ws] close");
            app.log.info("[ws] close");
            setDefaultWinner(ws);
            ClientsMap.delete(ws);
        });

        ws.send(JSON.stringify({ type: "ping", data: "[server] first ping" }));
        setInterval(() => {
            for (const [ws, uname] of ClientsMap) {
                if (!ws.isConnected) {
                    console.log(`[server] pong nok: closing client ${uname}`);
                    ClientsMap.delete(ws);
                }
                ws.isConnected = false;
                ws.send(JSON.stringify({ type: "ping", data: "[server] ping" }));
            }
        }, 10000);

        /* Gestion d'erreurs */
        ws.on("error", (err) => {
            console.error(`[server] error on client ${connection.id}: ${err.message}`);
        });
        process.on("uncaughtException", (err) => {
            console.error("[server] uncaught exception:", err);
        });
        process.on("unhandledRejection", (err) => {
            console.error("[server] unhandled rejection:", err);
        });
    });
}

export function registerClient(clientsMap, ws, username) {
    let finalName = username;
    let counter = 1;

    const existingNames = Array.from(clientsMap.values());

    while (existingNames.includes(finalName)) {
        counter++;
        finalName = `${username}(${counter})`;
    }

    ws.isConnected = true;
    clientsMap.set(ws, finalName);
    return finalName;
}

function setDefaultWinner(ws) {
    if (manager) {
        const game = manager.findGameBySocket(ws);
        if (game)
            game.setWinner(ws);
    }
}
