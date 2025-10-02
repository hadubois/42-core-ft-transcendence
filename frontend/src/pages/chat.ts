import { isConnected, t } from "../main.js";
import { NotLogged } from "../components/NotLogged.js";
import { initWebSocket } from "../components/wsService.js";
import { ws } from "../components/wsService.js";
import { injectConnectButton } from "../components/connectButton.js";

type ChatMessage = {
  author: string;
  msg: string;
};

let cachedMsg: ChatMessage[] = [];

export function Chat(): string {
  const loggedContent: string = `
  <div class="py-5 flex flex-col flex-1 w-full h-full">
      <div
        id="chat_container"
        class="flex-1 bg-gray-500 w-full md:w-3/4 rounded-t-lg mx-auto p-4
        overflow-y-auto flex flex-col space-y-2"
        style="font-family: 'Atari';">
      </div>
    <div class="flex flex-col sm:flex-row gap-2 mb-3 w-full md:w-3/4 mx-auto mt-auto">
      <input 
        type="text"
        id="message_input"
        placeholder="Hello World..."
        class="border px-4 py-2 flex-1 rounded-lg sm:rounded-bl-lg sm:rounded-br-none"
        style="font-family: 'Atari'"
      />
      <button
        id="send_button"
        class="bg-[#d9a43b] text-[#353c4a] px-4 py-2 rounded-lg sm:rounded-bl-none sm:rounded-br-lg hover:bg-yellow-100 transition"
        style="font-family: 'Atari'"
      >
        ${t("chat.send")}
      </button>
    </div>
  </div>`;
  return `
  <div class="w-screen h-screen flex items-center justify-center bg-gray-700 md:bg-[#e5a938] lg:bg-[#e5a938] pt-20 sm:pt-0">
    <div id="container" class="flex flex-col items-center p-4 sm:p-6 md:p-10 rounded-2xl text-[#e5a938] bg-gray-700 w-full h-full md:w-3/4 md:h-3/4"> 
      <h1 class="text-2xl sm:text-3xl md:text-4xl m-3 text-center" style="font-family: 'Atari'">
        ${t("chat.liveChat")}
      </h1>
    
      ${isConnected ? loggedContent : NotLogged()}
    

    </div>
  </div>`;
}

    //   <a href="/" aria-label="home">
        // <img src="/public/logo/logo.png" alt="Logo" class="h-10 sm:h-12 md:h-20 w-auto mt-4">
    //   </a>

export function appendMessage(message: ChatMessage) {
  if (window.location.hash != "#/chat")
  {
    cachedMsg.push(message);
    return;
  }
  cachedMsg.push(message);
  const chatContainer = document.getElementById(
    "chat_container"
  ) as HTMLDivElement;

  const newMessage = document.createElement("div");
  newMessage.className = "break-words";
  if (message.author.includes("SERVER") || message.author.includes("PM from") || message.author.includes("You to"))
    newMessage.innerHTML = `<strong>${message.author}:</strong> ${message.msg}`;
  else
  {
    newMessage.innerHTML = `
      <strong>
        <a href="/#/profile/${encodeURIComponent(message.author)}" 
          class="text-blue-400 hover:underline">
          ${message.author}
        </a>:
      </strong> ${message.msg}
    `;
  }
  chatContainer?.appendChild(newMessage);
  chatContainer.scrollTop = chatContainer.scrollHeight;
}

export function ChatAfterRender(): void {
  const sendButton = document.getElementById(
    "send_button"
  ) as HTMLButtonElement;
  const messageInput = document.getElementById(
    "message_input"
  ) as HTMLInputElement;

  const pseudo = "USERNAME";

  //   ws.connect("chatws", pseudo);

  //   ws.on("chat", appendMessage);
  // ws.on("chat", (data) => {
  //   appendMessage(data.author, data.msg);
  // });

  const sendMessage = () => {
    if (messageInput) {
      const messageText = messageInput.value;
      // console.log(pseudo + ": " + messageText);
      if (messageText.trim() !== "") {
        ws!.send(
          JSON.stringify({
            type: "chat",
            data: { author: pseudo, message: messageText },
          })
        );
        messageInput.value = "";
      }
    }
  };

  if (sendButton && messageInput) {
    sendButton.addEventListener("click", sendMessage);
    messageInput.addEventListener("keydown", (event: KeyboardEvent) => {
      if (event.key === "Enter") {
        event.preventDefault();
        sendMessage();
      }
    });
  }

  injectConnectButton();
  cachedMsg.forEach(appendMessage);
  console.log("Chat page loaded");
}
