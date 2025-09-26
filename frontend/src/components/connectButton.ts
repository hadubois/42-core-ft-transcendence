import { setConnection, t } from "../main.js";
import { initWebSocket, setWs } from "./wsService.js";

export function connectButton(onConnect?: (user: any) => void): HTMLElement {
  const button = document.createElement("button");
  button.textContent = t("common.connectButton");
  button.className =
    "bg-blue-600 rounded-xl p-2 text-white font-semibold w-52 text-center cursor-pointer";

  button.addEventListener("click", () => {
    window.location.href = "/auth/42";

    // setConnection(true);

    // initWebSocket().then((value) => {
    // setWs(value);
    // });
  });

  return button;
}

export function injectConnectButton(): void {
  const container = document.getElementById("connect-btn-container");
  if (container) {
    container.innerHTML = "";
    container.appendChild(connectButton());
  }
}
