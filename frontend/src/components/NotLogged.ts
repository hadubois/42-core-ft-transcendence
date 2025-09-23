import { t } from "../main.js";

export function NotLogged(): string {
  return `
    <div class="flex flex-col items-center justify-center h-full w-full">
      <p class="sm:text-2xl md:text-3xl lg:text-3xl m-10 font-semibold text-center">
        ${t("notLogged.login")}
      </p>
      <div id="connect-btn-container"></div>
    </div>
  `;
}
