import { injectConnectButton } from "../components/connectButton.js";
import { isConnected, t } from "../main.js";

export function otherProfile(userName?: string): string {
  if (!userName) userName = "John";

  const loggedContent: string = `
  <div class="flex flex-col sm:flex-row flex-1 justify-center items-center sm:items-start w-full gap-6 sm:gap-12 px-4 sm:px-10" style="font-family: 'Atari'">
        
        <div class="flex flex-col items-center justify-center lg:pr-10">
          <img src="https://avatar.iran.liara.run/public" class="w-28 h-28 sm:w-36 sm:h-36 rounded-full object-cover"/>	
          
        </div>
        
        <div class="flex flex-col text-center sm:text-left">
          <p class="my-2 sm:my-3">${t("profile.nickname")}</p>
          <p class="font-bold">${userName.toUpperCase()}</p>
            
          <p class="my-2 sm:my-3">${t("profile.WL")}</p>
          <p class="font-bold">1/2</p>
          
          <p class="my-2 sm:my-3">${t("profile.winrate")}</p>
          <p class="font-bold">33%</p>
        </div>
      </div>
  `;

  const addFriend: string = `
        <button 
        type="button"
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
        body: JSON.stringify({ uname: username }),
        headers: {
          "Content-Type": "application/json",
        },
      });
      const result = await res.json();
      if (res.ok) {

      } else {
        alert(result?.error || "Error while loading page");
      }
    } catch {
      alert("Network error");
    }
  };

export function otherProfileAfterRender(): void {
  injectConnectButton();

  console.log("Other profile page loaded");
}
