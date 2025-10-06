import { injectConnectButton } from "../components/connectButton.js";
import { NotLogged } from "../components/NotLogged.js";
import { isConnected, t, currentUser } from "../main.js";
import { ws } from "../components/wsService.js";

export function Profile(): string {
  const userName: string = currentUser?.username || "User";
  const avatarUrl: string =
    currentUser?.avatar_url || "https://avatar.iran.liara.run/public";
  const wins = currentUser?.stats?.wins ?? 0;
  const totalGames = currentUser?.stats?.totalGames ?? 0;
  const losses = totalGames - wins;
  const winrate = currentUser?.stats?.winrate ?? 0;

  const loggedContent: string = `
  <div class="flex flex-col sm:flex-row flex-1 justify-center items-center sm:items-start w-full gap-6 sm:gap-12 px-4 sm:px-10" style="font-family: 'Atari'">
    <!-- Left Column: Avatar & User Info -->
    <div class="flex flex-col items-center justify-center lg:pr-10">
      <img id="profile-avatar" src="${avatarUrl}" class="w-28 h-28 sm:w-36 sm:h-36 rounded-full object-cover border-2 border-[#e5a938]"/>
      <input id="avatar-url-input" type="text" placeholder="Avatar URL" class="border border-gray-500 bg-gray-600 text-[#e5a938] rounded p-2 w-64 mt-4"/>
      <button id="avatar-url-submit"
        class="mt-2 text-sm sm:text-base flex justify-center items-center bg-[#d9a43b] text-[#353c4a] rounded-full w-40 sm:w-52 h-12 hover:bg-yellow-100 cursor-pointer transition">
        ${t("profile.newPicture")}
      </button>
    </div> 

    <!-- Right Column: Stats -->
    <div class="flex flex-col text-center sm:text-left w-full sm:w-auto">
      <p class="my-2 sm:my-3">${t("profile.nickname")}</p>
      <div class="flex items-center justify-center sm:justify-start gap-5">
        <span id="profile-username" class="font-bold text-lg">${userName}</span>
        <input id="username-input" type="text" value="${userName}" class="hidden border border-gray-400 rounded-lg p-2 h-10 w-40 md:w-64 lg:w-auto bg-gray-600"/>
        <button id="edit-username-btn" class="bg-[#d9a43b] text-[#353c4a] rounded px-3 py-1 text-xs hover:bg-yellow-100 transition">
          ${t("profile.edit")}
        </button>
        <button id="validate-username-btn" class="bg-green-500 text-white rounded px-3 py-1 text-xs hidden">
          ${t("profile.validate")}
        </button>
      </div>

      <!-- Desktop Only: Stats Cards & Charts -->
      <div class="hidden sm:block mt-6">
        <!-- Stats Cards Row -->
        <div class="grid grid-cols-3 gap-4 mb-6">
          <!-- Total Games Card -->
          <div class="bg-gray-600 rounded-lg p-3 border border-[#e5a938]">
            <p class="truncate text-xs text-gray-300 mb-1">${
              t("profile.totalGames") || "Total Games"
            }</p>
            <p id="profile-total-games" class="font-bold text-xl text-[#e5a938]">${totalGames}</p>
          </div>
          
          <!-- Wins Card -->
          <div class="bg-gray-600 rounded-lg p-3 border border-green-500">
            <p class="truncate text-xs text-gray-300 mb-1">${
              t("profile.wins") || "Wins"
            }</p>
            <p id="profile-wins" class="font-bold text-xl text-green-400">${wins}</p>
          </div>
          
          <!-- Losses Card -->
          <div class="bg-gray-600 rounded-lg p-3 border border-red-500">
            <p class="truncate text-xs text-gray-300 mb-1">${
              t("profile.losses") || "Losses"
            }</p>
            <p id="profile-losses" class="font-bold text-xl text-red-400">${losses}</p>
          </div>
        </div>

        <!-- Charts Row -->
        <div class="grid grid-cols-2 gap-4">
          <!-- Win/Loss Pie Chart -->
          <div class="bg-gray-600 rounded-lg p-4 border border-gray-500">
            <h3 class="text-sm font-bold mb-2 text-center text-[#e5a938]">${
              t("profile.WL") || "W/L"
            }</h3>
            <div class="flex justify-center items-center">
              <canvas id="wl-pie-chart" width="180" height="180"></canvas>
            </div>
          </div>

          <!-- Winrate Gauge -->
          <div class="bg-gray-600 rounded-lg p-4 border border-gray-500">
            <h3 class="text-sm font-bold mb-2 text-center text-[#e5a938]">${
              t("profile.winrate") || "Winrate"
            }</h3>
            <div class="flex flex-col items-center justify-center">
              <div class="relative w-32 h-32">
                <svg class="transform -rotate-90 w-32 h-32">
                  <circle cx="64" cy="64" r="56" stroke="#353c4a" stroke-width="10" fill="none" />
                  <circle id="winrate-circle" cx="64" cy="64" r="56" 
                    stroke="#e5a938" 
                    stroke-width="10" 
                    fill="none"
                    stroke-dasharray="352"
                    stroke-dashoffset="${352 - (352 * winrate) / 100}"
                    class="transition-all duration-1000" />
                </svg>
                <div class="absolute inset-0 flex items-center justify-center">
                  <span id="profile-winrate-chart" class="text-2xl font-bold text-[#e5a938]">${winrate}%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Mobile Only: Simple Stats (Original Style) -->
      <div class="sm:hidden">
        <p class="my-2 sm:my-3">${t("profile.WL")}</p>
        <p id="profile-wins-loses" class="font-bold">${wins}/${losses}</p>
        <p class="my-2 sm:my-3">${t("profile.winrate")}</p>
        <p id="profile-winrate" class="font-bold">${winrate}%</p>
      </div>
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

function createPieChart(wins: number, losses: number) {
  const canvas = document.getElementById("wl-pie-chart") as HTMLCanvasElement;
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const size = 180;
  const centerX = size / 2;
  const centerY = size / 2;
  const radius = 65;

  // Clear canvas
  ctx.clearRect(0, 0, size, size);

  const total = wins + losses;
  if (total === 0) {
    // Draw empty state
    ctx.fillStyle = "#353c4a";
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
    ctx.fill();

    ctx.fillStyle = "#e5a938";
    ctx.font = "14px Atari";
    ctx.textAlign = "center";
    ctx.fillText("No games", centerX, centerY);
    return;
  }

  const winsAngle = (wins / total) * 2 * Math.PI;

  // Draw wins slice (green)
  ctx.fillStyle = "#4ade80";
  ctx.beginPath();
  ctx.moveTo(centerX, centerY);
  ctx.arc(centerX, centerY, radius, -Math.PI / 2, -Math.PI / 2 + winsAngle);
  ctx.closePath();
  ctx.fill();

  // Draw losses slice (red)
  ctx.fillStyle = "#f87171";
  ctx.beginPath();
  ctx.moveTo(centerX, centerY);
  ctx.arc(
    centerX,
    centerY,
    radius,
    -Math.PI / 2 + winsAngle,
    (3 * Math.PI) / 2
  );
  ctx.closePath();
  ctx.fill();

  // Draw center circle (donut effect)
  ctx.fillStyle = "#4b5563";
  ctx.beginPath();
  ctx.arc(centerX, centerY, radius * 0.5, 0, 2 * Math.PI);
  ctx.fill();

  // Draw labels
  ctx.fillStyle = "#e5a938";
  ctx.font = "bold 20px Atari";
  ctx.textAlign = "center";
  ctx.fillText(`${wins}W`, centerX, centerY - 3);
  ctx.fillText(`${losses}L`, centerX, centerY + 18);
}

async function refreshStats() {
  try {
    const res = await fetch("/api/me", { credentials: "include" });
    if (!res.ok) return;
    const user = await res.json();

    const wins = user.stats.wins ?? 0;
    const totalGames = user.stats.totalGames ?? 0;
    const losses = totalGames - wins;
    const winrate = user.stats.winrate ?? 0;

    const totalEl = document.getElementById("profile-total-games");
    if (totalEl) totalEl.textContent = `${totalGames}`;

    const winsEl = document.getElementById("profile-wins");
    if (winsEl) winsEl.textContent = `${wins}`;

    const lossesEl = document.getElementById("profile-losses");
    if (lossesEl) lossesEl.textContent = `${losses}`;

    const winsLosesEl = document.getElementById("profile-wins-loses");
    if (winsLosesEl) winsLosesEl.textContent = `${wins}/${losses}`;

    const wrEl = document.getElementById("profile-winrate");
    if (wrEl) wrEl.textContent = `${winrate}%`;

    const wrChartEl = document.getElementById("profile-winrate-chart");
    if (wrChartEl) wrChartEl.textContent = `${winrate}%`;

    const circle = document.getElementById("winrate-circle");
    if (circle) {
      const circumference = 2 * Math.PI * 56; // r=56
      const offset = circumference - (circumference * winrate) / 100;
      circle.style.strokeDashoffset = `${offset}`;
    }

    createPieChart(wins, losses);
  } catch (e) {
    console.error("Erreur refresh stats", e);
  }
}

export function ProfileAfterRender(): void {
  injectConnectButton();

  const wins = currentUser?.stats?.wins ?? 0;
  const totalGames = currentUser?.stats?.totalGames ?? 0;
  const losses = totalGames - wins;

  createPieChart(wins, losses);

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
		  ws!.send(JSON.stringify({type: "name_change", data: newUsername}))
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

  setInterval(refreshStats, 2000);

  // console.log("Profile page loaded with charts");
}
