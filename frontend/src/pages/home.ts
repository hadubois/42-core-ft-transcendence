import { connectButton } from "../components/connectButton.js";
import { t } from "../main.js";

export function Home(): string {
  const userName: string = "John";
  let isLogged: boolean = false;
  const loggedContent = `
  <h1 class="sm:text-3xl md:text-4xl lg:text-4xl m-3 text-center" style="font-family: 'Atari'">
    ${t("home.welcomeBack")} ${userName.toUpperCase() ?? "USER"}!
  </h1>
  <div class="flex flex-col gap-4 items-center justify-center h-full w-full">
    <a href="#/game" data-link
      class="p-3 m-1 text-[#353c4a] bg-[#d9a43b] hover:bg-yellow-100 font-semibold w-72  text-center rounded-full" style="font-family: 'Atari'">
      ${t("home.local")}
    </a>
    <a href="#/lobby" data-link
      class="p-3 m-1 text-[#353c4a] bg-[#d9a43b] hover:bg-yellow-100 font-semibold w-72 text-center rounded-full" style="font-family: 'Atari'">
      ${t("home.remote")}
    </a>
    <a href="#/profile" data-link
      class="p-3 m-1 text-[#353c4a] bg-[#d9a43b] hover:bg-yellow-100 font-semibold w-72 text-center rounded-full" style="font-family: 'Atari'">
      ${t("home.profile")}
    </a>
    <a href="#/logout" data-link
      class="p-3 m-1 text-[#353c4a] bg-[#d9a43b] hover:bg-yellow-100 font-semibold w-72 text-center rounded-full" style="font-family: 'Atari'">
      ${t("home.logout")}
    </a>
  </div>`;

  const guestContent = `
  <h1 class="sm:text-3xl md:text-4xl lg:text-4xl m-3 text-center" style="font-family: 'Atari'">
    ${t("home.welcome")}
  </h1>
  
  <p class="sm:text-2xl md:text-3xl lg:text-3xl" style="font-family: 'Atari'">
    ${t("home.context")}
  </p>

  <div class="flex flex-col items-center justify-center h-full w-full">
    <p class="sm:text-2xl md:text-3xl lg:text-3xl m-10 font-semibold text-center">
      ${t("home.features")}
    </p>
    <div id="connect-btn-container-main"></div>
  </div>`;

  return `
      <div class="w-screen h-screen flex items-center justify-center bg-gray-700 md:bg-[#e5a938]">
      <div class="flex flex-col items-center p-10 rounded-2xl text-[#e5a938] bg-gray-700 w-3/4 h-3/4"> 

        ${isLogged ? loggedContent : guestContent}

        <a href="/" aria-label="home">
          <img src="/public/logo/logo.png" alt="Logo" class="h-12 sm:h-20 w-auto mt-6">
        </a>
      </div>
    </div>
  `;
}

export function HomeAfterRender(): void {
  const container = document.getElementById("connect-btn-container-main");
  if (container) {
    container.innerHTML = "";
    container.appendChild(connectButton());
  }
  console.log("Home page loaded");
}
