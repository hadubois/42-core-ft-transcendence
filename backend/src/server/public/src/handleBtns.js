const chatBtn = document.getElementById("chatBtn");
const gameBtn = document.getElementById("gameBtn");

chatBtn.addEventListener("click", () => {
    const url = "wss://" + location.host + "/wss";
    const ws = new WebSocket(url);
    ws.onopen = () => {
        console.log("Need to talk to somebody now...");
        ws.send(JSON.stringify({type: "chat", name: ""}));
    };
    ws.onmessage = (msg) => {
        console.log(msg.data);
    }
})

gameBtn.addEventListener("click", () => {
    const url = "wss://" + location.host + "/wss";
    const ws = new WebSocket(url);
    ws.onopen = () => {
        console.log("Online game request!");
        ws.send(JSON.stringify({type: "game", name: ""}));
    };
    ws.onmessage = (msg) => {
        console.log(msg.toString());
    }
})