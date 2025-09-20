export function gameRouter(ws, msg) {
    switch (msg.type) {
        case "game_create":
            ws.send(JSON.stringify({ type: "game_create" }));
            break;

        case "game_join":
            ws.send(JSON.stringify({ type: "game_create" }));
            break;

        default:
            ws.send(JSON.stringify({ type: "invalid type " + msg.type }));
    }
}