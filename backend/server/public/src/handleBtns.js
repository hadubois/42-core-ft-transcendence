const chatBtn = document.getElementById("chatBtn");
const gameBtn = document.getElementById("gameBtn");

chatBtn.addEventListener("click", () => {
    const url = "wss://" + location.host + "/wss";
    const ws = new WebSocket(url);
    ws.onopen = () => {
        console.log("Need to talk to somebody now...");
        ws.send("hello from client")
    };
})

gameBtn.addEventListener("click", () => {
    console.log("Online game request!");
})