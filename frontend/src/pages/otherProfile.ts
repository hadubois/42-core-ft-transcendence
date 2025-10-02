import { injectConnectButton } from "../components/connectButton.js";
import { isConnected, t, currentUser } from "../main.js";

export function otherProfile(userName?: string): string {
  if (!userName) userName = "JOHN WICK";

  const loggedContent: string = `
  <div class="flex flex-col sm:flex-row flex-1 justify-center items-center sm:items-start w-full gap-6 sm:gap-12 px-4 sm:px-10" style="font-family: 'Atari'">
        
        <div class="flex flex-col items-center justify-center lg:pr-10">
          <img id="user-avatar" src="https://www.ecranlarge.com/content/uploads/2018/03/john-wick-3-photo-keanu-reeves-1016323.jpg" class="w-28 h-28 sm:w-36 sm:h-36 rounded-full object-cover"/>	
        </div>
        
        <div class="flex flex-col text-center sm:text-left">
          <p class="my-2 sm:my-3">${t("profile.nickname")}</p>
          <p class="font-bold" id="user-nickname">${userName.toUpperCase()}</p>
            
          <p class="my-2 sm:my-3">${t("profile.WL")}</p>
          <p class="font-bold" id="user-wl">999/0</p>
          
          <p class="my-2 sm:my-3">${t("profile.winrate")}</p>
          <p class="font-bold" id="user-winrate">100%</p>
        </div>
      </div>
  `;

  const addFriend: string = `
        <button 
        type="button"
        id="add-friend-btn"
        class="mt-4 sm:mt-6 bg-[#d9a43b] text-[#353c4a] rounded-full w-40 sm:w-52 h-10 hover:bg-yellow-100 cursor-pointer transition"
        style="font-family: 'Atari'">
        ${t("friends.newFriend")}
      </button>
  `;

  return `
  <div class="w-screen h-screen flex items-center justify-center bg-gray-700 md:bg-[#e5a938] lg:bg-[#e5a938]">
    <div class="flex flex-col items-center p-10 rounded-2xl text-[#e5a938] bg-gray-700 w-3/4 h-3/4"> 
      <h1 class="sm:text-3xl md:text-4xl lg:text-4xl m-3 text-center pb-20" style="font-family: 'Atari'">
        ${t("otherProfile.xProfile").replace(
          "{{username}}",
          userName.toUpperCase()
        )}
      </h1>

      ${loggedContent}

      ${isConnected ? addFriend : ""}
      <a href="/" aria-label="home">
        <img src="/public/logo/logo.png" alt="Logo" class="h-12 sm:h-20 w-auto mt-6">
      </a>
    </div>
  </div>`;
}

const loadProfile = async (username: string) => {
  try {
    const res = await fetch(`/api/users/${encodeURIComponent(username)}/profile`, {
      method: "GET",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
    });
    
    if (!res.ok) {
      const result = await res.json();
      alert(result?.error || "Error while loading profile");
      return null;
    }
    
    const result = await res.json();
    
    const nicknameEl = document.getElementById("user-nickname");
    const wlEl = document.getElementById("user-wl");
    const winrateEl = document.getElementById("user-winrate");
    const avatarEl = document.getElementById("user-avatar") as HTMLImageElement;

    if (nicknameEl && result.username) {
      nicknameEl.textContent = result.username.toUpperCase();
    }
    
    if (wlEl) {
      const wins = result.wins || 0;
      const losses = result.losses || 0;
      wlEl.textContent = `${wins}/${losses}`;
    }
    
    if (winrateEl) {
      const winRate = result.win_rate || 0;
      winrateEl.textContent = `${Math.round(winRate * 100)}%`;
    }
    
    if (avatarEl && result.avatar_url) {
      avatarEl.src = result.avatar_url;
    }

    return result;
  } catch (error) {
    console.error("Network error:", error);
    alert("Network error");
    return null;
  }
};

// const addFriend = async (username: string) => {
//   try {
//     const res = await fetch(`/api/friends/${encodeURIComponent(username)}`, {
//       method: "POST",
//       credentials: "include",
//       headers: {
//         "Content-Type": "application/json",
//       },
//     });
    
//     const result = await res.json();
    
//     if (res.ok) {
//       alert(result.message || t("friends.friendAdded") || "Friend added successfully!");
//     } else {
//       alert(result?.error || "Error while adding friend");
//     }
//   } catch (error) {
//     console.error("Network error:", error);
//     alert("Network error");
//   }
// };

export function otherProfileAfterRender(username?: string): void {
  injectConnectButton();

  if (!username) {
    console.error("No username provided");
    return;
  }

  loadProfile(username);

//   const addFriendBtn = document.getElementById("add-friend-btn");
//   if (addFriendBtn) {
//     addFriendBtn.addEventListener("click", () => {
//       addFriend(username);
//     });
//   }

  console.log("Other profile page loaded for:", username);
}