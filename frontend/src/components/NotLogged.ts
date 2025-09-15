import { t } from "../main.js";

export function NotLogged(): string {
  return `
    <div class="flex flex-col items-center justify-center h-full w-full">
      <p class="sm:text-2xl md:text-3xl lg:text-3xl m-10 font-semibold text-center">
        ${t("notLogged.login")}
      </p>
      <a href="https://developers.google.com/identity/protocols/oauth2?hl=fr" 
        class="bg-blue-600 rounded-xl p-2 text-white font-semibold w-52 text-center">
        ${t("common.connectButton")}
      </a>
    </div>
  `;
}
