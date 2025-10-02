import { injectConnectButton } from "../components/connectButton.js";
import { NotLogged } from "../components/NotLogged.js";
import { isConnected, t, currentUser } from "../main.js";

export function Profile(): string {
  const userName: string = currentUser?.username || "User";
  const avatarUrl: string =
    currentUser?.avatar_url || "https://avatar.iran.liara.run/public";
  const wins = currentUser?.stats?.wins ?? 0;
  const totalGames = currentUser?.stats?.totalGames ?? 0;
  const winrate = currentUser?.stats?.winrate ?? 0;

  const loggedContent: string = `
  <div class="flex flex-col sm:flex-row flex-1 justify-center items-center sm:items-start w-full gap-6 sm:gap-12 px-4 sm:px-10" style="font-family: 'Atari'">
    <div class="flex flex-col items-center justify-center lg:pr-10">
      <img id="profile-avatar" src="${avatarUrl}" class="w-28 h-28 sm:w-36 sm:h-36 rounded-full object-cover border-2"/>
      <input id="avatar-url-input" type="text" placeholder="Avatar URL" class="border rounded p-2 w-64 mt-4"/>
      <button id="avatar-url-submit"
        class="mt-2 text-sm sm:text-base flex justify-center items-center bg-[#d9a43b] text-[#353c4a] rounded-full w-40 sm:w-52 h-12 hover:bg-yellow-100 cursor-pointer transition">
        ${t("profile.newPicture")}
      </button>
    </div> 
    <div class="flex flex-col text-center sm:text-left">
      <p class="my-2 sm:my-3">${t("profile.nickname")}</p>
      <div class="flex items-center justify-center sm:justify-start gap-5">
        <span id="profile-username" class="font-bold text-lg">${userName}</span>
        <input id="username-input" type="text" value="${userName}" class="hidden border border-gray-400 rounded-lg p-2 h-10 w-40 md:w-64 lg:w-auto"/>
        <button id="edit-username-btn" class="bg-[#d9a43b] text-[#353c4a] rounded px-3 py-1 text-xs hover:bg-yellow-100 transition">
          ${t("profile.edit")}
        </button>
        <button id="validate-username-btn" class="bg-green-500 text-white rounded px-3 py-1 text-xs hidden">
          ${t("profile.validate")}
        </button>
      </div>
		<p class="my-2 sm:my-3">${t("profile.WL")}</p>
		<p id="profile-wins-loses" class="font-bold">${wins}/${totalGames - wins}</p>
		<p class="my-2 sm:my-3">${t("profile.winrate")}</p>
		<p id="profile-winrate" class="font-bold">${winrate}%</p>
    </div>
  </div>
  `;

  return `
  <div class="w-screen h-screen flex items-center justify-center bg-gray-700 md:bg-[#e5a938] lg:bg-[#e5a938]">
    <div class="flex flex-col items-center p-10 rounded-2xl text-[#e5a938] bg-gray-700 w-3/4 h-3/4"> 
      <h1 class="sm:text-3xl md:text-4xl lg:text-4xl m-3 text-center pb-20" style="font-family: 'Atari'">
        ${t("profile.profile")}
      </h1>
      ${isConnected ? loggedContent : NotLogged()}
      <a href="/" aria-label="home">
        <img src="/public/logo/logo.png" alt="Logo" class="h-12 sm:h-20 w-auto mt-6">
      </a>
    </div>
  </div>`;
}

async function refreshStats() {
  try {
    const res = await fetch("/api/me", { credentials: "include" }); 
    if (!res.ok) return;
    const user = await res.json();

    const winsEl = document.getElementById("profile-wins-loses");
    if (winsEl) {
      winsEl.textContent = `${user.stats.wins}/${user.stats.totalGames - user.stats.wins}`;
    }

    const wrEl = document.getElementById("profile-winrate");
    if (wrEl) {
      wrEl.textContent = `${user.stats.winrate}%`;
    }
  } catch (e) {
    console.error("Erreur refresh stats", e);
  }
}

setInterval(refreshStats, 50);


export function ProfileAfterRender(): void {
  injectConnectButton();

  const avatarImg = document.getElementById(
    "profile-avatar"
  ) as HTMLImageElement;
  const avatarUrlInput = document.getElementById(
    "avatar-url-input"
  ) as HTMLInputElement;
  const avatarUrlSubmit = document.getElementById("avatar-url-submit");

  if (avatarUrlSubmit && avatarUrlInput && avatarImg) {
    avatarUrlSubmit.onclick = async () => {
      const newUrl = avatarUrlInput.value.trim();
      if (newUrl) {
        try {
          const res = await fetch("/api/user/avatar-url", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
            body: JSON.stringify({ avatar_url: newUrl }),
          });
          if (!res.ok) throw new Error("Failed to update avatar URL");

          avatarImg.src = newUrl;
        } catch (e) {
          alert("Erreur lors de la mise à jour de l'avatar");
        }
      }
    };
  }

  const editBtn = document.getElementById("edit-username-btn");
  const validateBtn = document.getElementById("validate-username-btn");
  const usernameSpan = document.getElementById("profile-username");
  const usernameInput = document.getElementById(
    "username-input"
  ) as HTMLInputElement;

  if (editBtn && validateBtn && usernameSpan && usernameInput) {
    editBtn.onclick = () => {
      usernameSpan.classList.add("hidden");
      usernameInput.classList.remove("hidden");
      editBtn.classList.add("hidden");
      validateBtn.classList.remove("hidden");
      usernameInput.focus();
    };

    validateBtn.onclick = async () => {
      const newUsername = usernameInput.value.trim();
      if (newUsername && newUsername !== usernameSpan.textContent) {
        try {
          await fetch("/api/user/username", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
            body: JSON.stringify({ username: newUsername }),
          });
          usernameSpan.textContent = newUsername;
        } catch (e) {
          alert("Erreur lors du changement de pseudo");
        }
      }
      usernameSpan.classList.remove("hidden");
      usernameInput.classList.add("hidden");
      editBtn.classList.remove("hidden");
      validateBtn.classList.add("hidden");
    };
  }


  console.log("Profile page loaded");
}
