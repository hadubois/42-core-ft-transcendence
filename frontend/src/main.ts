import { Home, HomeAfterRender } from "./pages/home.js";
import { Chat, ChatAfterRender } from "./pages/chat.js";
import { Profile, ProfileAfterRender } from "./pages/profile.js";
import { Friends, FriendsAfterRender } from "./pages/friends.js";
import { History, HistoryAfterRender } from "./pages/history.js";
import { Game, GameAfterRender } from "./pages/game.js";
import { Tournament, TournamentAfterRender } from "./pages/tournament.js";
import { otherProfile, otherProfileAfterRender } from "./pages/otherProfile.js";
import { error, errorAfterRender } from "./pages/error.js";
import { Router } from "./router.js";
import type { Page } from "./router.js";
import "./components/Navbar.js";
import { Lobby, LobbyAfterRender } from "./pages/lobby.js";
import { initWebSocket } from "./components/wsService.js";

let translations: Record<string, any> = {};
let currentLang = "en";
let router: Router;
export let isConnected = false;
export let currentUser: any = null;

export function setConnection(value: boolean): void {
  isConnected = value;
}

function updateStaticContent() {
  const elements = document.querySelectorAll("[data-translate]");
  elements.forEach((el) => {
    const key = el.getAttribute("data-translate");
    if (key) {
      el.textContent = t(key);
    }
  });
}

export async function checkConnection(): Promise<void> {
  try {
    const res = await fetch("/api/me", { credentials: "include" });
    isConnected = res.ok;
    if (res.ok) {
      const data = await res.json();
      currentUser = data;
      // console.log(currentUser);
    } else {
      currentUser = null;
      if (res.status !== 401) {
        console.error(
          "Unexpected error while checking connection: ",
          res.status
        );
      }
    }
  } catch {
    isConnected = false;
    currentUser = null;
  }
}

export async function setLanguage(lang: string) {
  try {
    currentLang = lang;
    const response = await fetch(`../i18n/${lang}.json`);
    translations = await response.json();
    localStorage.setItem("lang", lang);
    updateStaticContent();
    if (router) {
      router.loadRoute();
    }
  } catch (e) {
    console.error("Language not available");
  }
}

export function t(key: string): string {
  const translation = key
    .split(".")
    .reduce((obj: any, k) => obj && obj[k], translations);
  return translation || key;
}

async function initializeApp() {
  await checkConnection();
  if (isConnected) {
    await initWebSocket();
  }

  const savedLang = localStorage.getItem("lang") || "en";
  await setLanguage(savedLang);

  const routes: Record<string, Page> = {
    "/": { render: Home, afterRender: HomeAfterRender },
    "/chat": { render: Chat, afterRender: ChatAfterRender },
    "/profile": { render: Profile, afterRender: ProfileAfterRender },
    "/friends": { render: Friends, afterRender: FriendsAfterRender },
    "/history": { render: History, afterRender: HistoryAfterRender },
    "/game": { render: Game, afterRender: GameAfterRender },
    "/lobby": { render: Lobby, afterRender: LobbyAfterRender },
    "/tournament": { render: Tournament, afterRender: TournamentAfterRender },
    "/otherProfile": {
      render: otherProfile,
      afterRender: otherProfileAfterRender,
    },
    "404": { render: error, afterRender: errorAfterRender },
  };

  router = new Router(routes);

  updateStaticContent();
  router.loadRoute();
}

initializeApp();
