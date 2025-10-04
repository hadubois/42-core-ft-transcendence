import { t } from "../main.js";

export function error(): string {
  return `
      <div class="w-screen h-screen flex items-center justify-center bg-gray-700 md:bg-[#e5a938]">
      <div class="flex flex-col items-center p-10 rounded-2xl text-[#e5a938] bg-gray-700 w-3/4 h-3/4"> 

  <h1 class="sm:text-3xl md:text-4xl lg:text-4xl m-3 text-center" style="font-family: 'Atari'">
    ${t("error.error")}
  </h1>

  <div class="flex flex-col items-center justify-center h-full w-full">
    <p class="sm:text-2xl md:text-3xl lg:text-3xl m-10 font-semibold text-center">
      ${t("error.noExists")}
    </p>
    <a href="/" 
      class="bg-[#e5a938] rounded-xl p-2 text-gray-700 font-semibold w-52 text-center">
      ${t("error.goHome")}
    </a>
  </div>
        <a href="/" aria-label="home">
          <img src="/public/logo/logo.png" alt="Logo" class="h-12 sm:h-20 w-auto mt-6">
        </a>
      </div>
    </div>
  `;
}

export function errorAfterRender(): void {
  // console.log("404 page loaded");
}
