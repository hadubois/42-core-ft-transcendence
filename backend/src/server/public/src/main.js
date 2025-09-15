import { askAlias } from "./askAlias.js";
import { initWebSocket } from "./initWss.js";
import { handleChat } from "./handleChat.js";
import { handleGame } from "./handleGame.js";

document.getElementById("btnContainer").addEventListener("click", async (e) => {
    if (e.target.tagName !== "BUTTON")
        return;

    // TODO ask for authentification or alias
    const alias = await askAlias();

    const type = e.target.id === "gameBtn" ? "game" : "chat";
    const ws = initWebSocket(type, alias);
    if (type === "game")
        handleGame();
    else
        handleChat(ws);
});