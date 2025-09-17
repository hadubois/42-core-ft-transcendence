export function handleChat(ws) {
    document.getElementById("container").innerHTML = `
        <div id=chatBox style="overflow-y: auto;
        margin: auto;
        text-align: left;
        width: 600px;
        height:150px;
        background-color: gray;"> </div>
        <div>
            <input id="inputMsg" type="text" placeholder="blabla..."></type>
            <button id="sendBtn">send</button>
        </div>
    `;

    const inputMsg = document.getElementById("inputMsg")
    const btn = document.getElementById("sendBtn")

    inputMsg.addEventListener("keydown", (e) => {
        if (e.code === "Enter") {
            const msg = inputMsg.value;
            ws.send(JSON.stringify({type: "chat", data: msg}));
            addMsg(msg, true);
            inputMsg.value = "";
        }
    })

    btn.addEventListener("click", () => {
        const msg = inputMsg.value;
        ws.send(JSON.stringify({type: "chat", data: msg}));
        addMsg(msg, true);
        inputMsg.value = "";
    });

};

function addMsg(msg, isMine = false) {
    const chatBox = document.getElementById("chatBox")
    const elt = document.createElement("p")
    elt.textContent = msg;
    if (isMine)
        elt.classList.add("myMsg")
    chatBox.appendChild(elt);
    chatBox.scrollTop = chatBox.scrollHeight;
}

export function toChatBox(ws, msg) {
    addMsg(msg);
}