import { injectConnectButton } from "../components/connectButton.js";
import { NotLogged } from "../components/NotLogged.js";
import { currentUser, isConnected, t } from "../main.js";
import { checkFriendStatus } from '../components/wsService.js';

const friends: { user_id: number; username: string; isOnline?: boolean }[] = [];

function renderFriendsList() {
    const list = document.getElementById("friendsList");
    if (!list)
        return;
    const html = friends.length === 0
      ? `<li>${t("friends.noFriends")}</li>`
      : friends.map(friend => {
            let statusText = '(checking...)';
            let statusColor = 'text-gray-400';
            if (friend.isOnline === true) {
                statusText = `(${t('common.online')})`;
                statusColor = 'text-green-400';
            } else if (friend.isOnline === false) {
                statusText = `(${t("common.offline")})`;
                statusColor = 'text-red-400';
            }
            return `<li>
              <div class="flex flex-row items-center gap-2">
                  <a href="/#/profile/${encodeURIComponent(friend.username)}" 
                     class="text-[#d9a43b] hover:underline">
                      ${friend.username}
                  </a>
                  <span class="${statusColor}">
                    ${statusText}
                  </span>
              </div>
            </li>`;
        }).join("");
    list.innerHTML = html;
}

export function updateAndRenderFriendStatus(username: string, status: 'online' | 'offline') {
    const friend = friends.find(f => f.username === username);
    if (friend) {
        friend.isOnline = (status === 'online');
        if (document.getElementById("friendsList")) {
            renderFriendsList();
        }
    }
}

export function Friends(): string {
  const loggedContent: string = `
      <div class="flex-1 w-full overflow-y-auto px-4 sm:px-10" style="font-family: 'Atari'">
        <ul id="friendsList" class="text-base sm:text-lg md:text-xl space-y-3">
          <!-- Le contenu sera injecté ici par renderFriendsList -->
        </ul>
      </div>
      <div class="flex flex-col md:flex-row w-full max-w-md">
        <input
        id="newFriendInput"
        type="text"
          placeholder="JOHN WICK"
                class="rounded-lg border border-gray-400 px-3 py-2 text-black text-base focus:outline-none focus:ring-2 focus:ring-[#e5a938]"
                style="font-family: 'Atari'; min-width: 120px;"  />
        <button
          type="button"
          id="newFriendButton"
          class="bg-[#d9a43b] text-[#353c4a] rounded-full h-12 px-6 hover:bg-yellow-100 cursor-pointer transition w-full md:w-auto"
          style="font-family: 'Atari'">
          ${t("friends.newFriend")}
        </button>
      </div>
    `;

  return `
    <div class="w-screen h-screen flex items-center justify-center bg-gray-700 md:bg-[#e5a938] lg:bg-[#e5a938]">
      <div class="flex flex-col items-center p-10 rounded-2xl text-[#e5a938] bg-gray-700 w-3/4 h-3/4"> 
        <h1 class="sm:text-3xl md:text-4xl lg:text-4xl m-3 text-center" style="font-family: 'Atari'">
          ${t("friends.friends")}
        </h1>
        ${isConnected ? loggedContent : NotLogged()}
        <a href="/" aria-label="home">
            <img src="/public/logo/logo.png" alt="Logo" class="h-12 sm:h-20 w-auto mt-6">
        </a>
      </div>
    </div>`;
}

export async function loadFriends(user_id: number) {
    try {
        const res = await fetch(`/api/users/${encodeURIComponent(user_id)}/friends`, {
            method: "GET",
            credentials: "include",
            headers: { "Content-Type": "application/json" }
        });
        if (!res.ok) throw new Error("Error on loading");
        const data = await res.json();
        friends.length = 0;
        friends.push(...data);
    } catch (e) {
        alert("Error while loading friends");
    }
}

export async function addFriend(pseudo: string, user_id: number) {
    try {
        const res = await fetch(`/api/friends/${encodeURIComponent(pseudo)}`, {
            method: "POST",
            credentials: "include",
            body: JSON.stringify({ username: pseudo }),
            headers: { "Content-Type": "application/json" }
        });
        const result = await res.json();
        if (res.ok) {
            await loadFriends(user_id);
            renderFriendsList();
        } else {
            alert(result?.error || "Error while adding a friend");
        }
    } catch {
        alert("Network error");
    }
}

export async function FriendsAfterRender(): Promise<void> {
    await loadFriends(currentUser.user_id);
    renderFriendsList();

    friends.forEach(friend => {
        checkFriendStatus(friend.username);
    });

	    setInterval(() => {
		// console.log("test")
        friends.forEach(friend => {
            checkFriendStatus(friend.username);
        });
    }, 2000);

    const friendButton = document.getElementById("newFriendButton");
    const friendInput = document.getElementById("newFriendInput") as HTMLInputElement;

    if (friendButton && friendInput) {
        friendButton.addEventListener("click", async () => {
            const pseudo = friendInput.value.trim();
            if (!pseudo) {
                alert("Enter username please.");
                return;
            }
            await addFriend(pseudo, currentUser.user_id);
            friendInput.value = "";
        });
    }

    injectConnectButton();
    // console.log("Friends page loaded");
}
