import { injectConnectButton } from "../components/connectButton.js";
import { NotLogged } from "../components/NotLogged.js";
import { t } from "../main.js";

const friends: string[] = [];

export function Friends(): string {
  let isLogged: boolean = true;

  const friendsList =
    friends.length === 0
      ? `<li>${t("friends.noFriends")}</li>`
      : friends.map((friend) => `<li>${friend}</li>`).join("");

  const loggedContent: string = `
      <div class="flex-1 w-full overflow-y-auto px-4 sm:px-10" style="font-family: 'Atari'">
        <ul class="text-base sm:text-lg md:text-xl space-y-3">
          ${friendsList}
        </ul>
      </div>
      
      <button 
        type="button"
        id="newFriendButton"
        class="mt-4 sm:mt-6 bg-[#d9a43b] text-[#353c4a] rounded-full  sm:w-60 h-12 hover:bg-yellow-100 cursor-pointer transition"
        style="font-family: 'Atari'">
        ${t("friends.newFriend")}
      </button>
    `;

  return `
    <div class="w-screen h-screen flex items-center justify-center bg-gray-700 md:bg-[#e5a938] lg:bg-[#e5a938]">
    <div class="flex flex-col items-center p-10 rounded-2xl text-[#e5a938] bg-gray-700 w-3/4 h-3/4"> 

      <h1 class="sm:text-3xl md:text-4xl lg:text-4xl m-3 text-center" style="font-family: 'Atari'">
        ${t("friends.friends")}
      </h1>
        
        ${isLogged ? loggedContent : NotLogged()}

      <a href="/" aria-label="home">
          <img src="/public/logo/logo.png" alt="Logo" class="h-12 sm:h-20 w-auto mt-6">
      </a>
    
    </div>
    </div>`;
}

export function FriendsAfterRender(): void {
  const friendButton = document.getElementById("newFriendButton");

  if (friendButton) {
    friendButton.addEventListener("click", () => {
      console.log("New friend asked");
    });
  }

  injectConnectButton();

  console.log("Friends page loaded");
}
