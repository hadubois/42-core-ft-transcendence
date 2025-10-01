// import { ws } from "../wsService"; // TODO pourquoi peux pas import??
import { t } from "../../main.js";

const btnsCreateJoin = `
    <button
      id="createBtn"
      class="bg-[#d9a43b] text-[#353c4a] rounded-lg px-4 py-2 hover:bg-yellow-100 transition m-10"
      style="font-family: 'Atari'"
    >
      NEW
    </button>

    <button
      id="joinBtn"
      class="bg-[#d9a43b] text-[#353c4a] rounded-lg px-4 py-2 hover:bg-yellow-100 transition m-10"
      style="font-family: 'Atari'"
    >
      ENTER
    </button>
`;
const createHTML = `
    <p style="font-family: 'Atari'">
        ...
    </p>
`;
const joinHTML = `
  <input id="idInput"
    type="text"
    placeHolder="tournamentId"
    style="font-family: 'Atari'"
    class="rounded-lg px-4 py-2 m-10"
  />

  <button id=submitBtn
    class="bg-[#d9a43b] text-[#353c4a] rounded-lg px-4 py-2 hover:bg-yellow-100 transition m-5"
    style="font-family: 'Atari'"
  >
    GO
  </button>
`;
let container: HTMLDivElement | null = null;

export function handleRemoteTournament(
  containerElt: HTMLDivElement,
  ws: WebSocket
): void {
  container = containerElt;
  container.innerHTML = btnsCreateJoin;

  const createBtn = document.getElementById("createBtn") as HTMLButtonElement;
  const joinBtn = document.getElementById("joinBtn") as HTMLButtonElement;

  createBtn.addEventListener("click", () => {
    ws?.send(JSON.stringify({ type: "tournament_create", data: ws }));
    container!.innerHTML = createHTML;
  });

  joinBtn.addEventListener("click", () => {
    container!.innerHTML = joinHTML;

    const submitBtn = document.getElementById("submitBtn") as HTMLButtonElement;
    const idInput = document.getElementById("idInput") as HTMLInputElement;

    submitBtn.addEventListener("click", () => {
      sendTournamentId(idInput, ws);
    });
    idInput.addEventListener("keydown", (e) => {
      if (e.code === "Enter") sendTournamentId(idInput, ws);
    });
  });
}

function sendTournamentId(idInput: HTMLInputElement, ws: WebSocket) {
  ws.send(
    JSON.stringify({ type: "tournament_join", data: idInput.value.trim() })
  );
}

export function displayTournamenId(id: string) {
  container!.innerHTML = `
  <p style="font-family: 'Atari'">
    ${t("tournament.id")} -> ${id}
  </p>
  `;
}

export function waitPlayers(data: any) {
  const players = data.readyPlayers;

  container!.innerHTML = `
  <p
    style="font-family: 'Atari'"
    class="text-center"
  >
    You are in ${data.id}<br>
    players ${players.length}/4<br>
   [${players.join(", ")}]
  </p>
  `;
}

export function displaySemi(data: any, ws: WebSocket) {
  const players = data.readyPlayers;
  container!.innerHTML = `
    <p
    style="font-family: 'Atari'"
    class="text-center"
    >
      ${t("tournament.next")}<br>
    </p>

    <p
    style="font-family: 'Atari'"
    class="bg-[#d9a43b] text-[#353c4a] rounded-lg px-4 py-2 hover:bg-yellow-100 transition m-10"
    >
      ${players[0]} vs ${players[1]}
    </p>
    <p
    style="font-family: 'Atari'"
    class="bg-[#d9a43b] text-[#353c4a] rounded-lg px-4 py-2 hover:bg-yellow-100 transition m-10"
    >
      ${players[2]} vs ${players[3]}<br>
    </p>

    <button
      id="readyBtn"
      class="bg-[#d9a43b] text-[#353c4a] rounded-lg px-4 py-2 hover:bg-yellow-100 transition"
      style="font-family: 'Atari'"
    />
      ${t("lobby.ready")}
    </button>
  `;

  const readyBtn = document.getElementById("readyBtn") as HTMLButtonElement;
  readyBtn.addEventListener(
    "click",
    () => {
      ws?.send(JSON.stringify({ type: "game_ready", data: "no data" }));
    },
    { once: true }
  );
}

export function displayFinal(data: any, ws: WebSocket) {
  const players = data.readyPlayers;
  if (data.winner) {
    container!.innerHTML = `
    <p
    style="font-family: 'Atari'"
    class="text-center"
    >
      ${t("tournament.next1")}<br>
    </p>

    <p
    style="font-family: 'Atari'"
    class="bg-[#d9a43b] text-[#353c4a] rounded-lg px-4 py-2 m-10"
    >
      ${players[0]} vs ${players[1]}
    </p>

    <button
      id="readyBtn"
      class="bg-[#d9a43b] text-[#353c4a] rounded-lg px-4 py-2 hover:bg-yellow-100 transition"
      style="font-family: 'Atari'"
    />
      ${t("lobby.ready")}
    </button>
  `;
    const readyBtn = document.getElementById("readyBtn") as HTMLButtonElement;
    readyBtn.addEventListener(
      "click",
      () => {
        ws?.send(JSON.stringify({ type: "game_ready", data: "no data" }));
      },
      { once: true }
    );
  } else {
    container!.innerHTML = `
    <p
    style="font-family: 'Atari'"
    class="bg-[#d9a43b] text-[#353c4a] rounded-lg px-4 py-2 hover:bg-yellow-100 transition m-10"
    >
    ${t("tournament.lose")}
    </p>
  `;
  }
}

export function displayEnd(winner: string) {
  container!.innerHTML = `
    <p
    style="font-family: 'Atari'"
    class="text-center"
    >
      ${t("tournament.winner")}<br>
    </p>

    <p
    style="font-family: 'Atari'"
    class="bg-[#d9a43b] text-[#353c4a] rounded-lg px-4 py-2 hover:bg-yellow-100 transition m-10"
    >
    ${winner}
    </p>
  `;
}
