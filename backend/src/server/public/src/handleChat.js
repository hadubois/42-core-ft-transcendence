export function handleChat(ws) {
    document.getElementById("container").innerHTML = `
        <div id=chatBox style="overflow-y: auto;
        margin: auto;
        text-align: right;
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
    const chatBox = document.getElementById("chatBox")

    inputMsg.addEventListener("keydown", (e) => {
        if (e.code === "Enter") {
            console.log("ok");
            const msg = inputMsg.value;
            ws.send(msg);
            addMsg(msg);
            inputMsg.value = "";
        }
    })

    btn.addEventListener("click", () => {
        const msg = inputMsg.value;
        ws.send(msg);
        addMsg(msg);
        inputMsg.value = "";
    });

    function addMsg(msg) {
        const elt = document.createElement("p")
        elt.textContent = msg;
        elt.classList.add("myMsg")
        chatBox.appendChild(elt);
        chatBox.scrollTop = chatBox.scrollHeight;
    }
};