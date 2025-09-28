import { config } from "../components/gameConfig.js";
import { GameRenderer } from "../components/gameRenderer.js";
import {
  state,
  ball,
  paddle1,
  paddle2,
  updateState,
  resetGame,
} from "../components/gameLogic.js";
import { MiddleLine } from "../components/MiddleLine.js";
import { isConnected, t, currentUser } from "../main.js";
import { setupAliasFormListener } from "../components/askAlias.js";

let gameLoopId: number | null = null;
let isGameRunning = false;

function isMobilePortrait(): boolean {
  return (
    window.matchMedia("(orientation: portrait)").matches &&
    window.matchMedia("(max-width: 768px)").matches
  );
}

let player1Alias: string | null = null;
let player2Alias: string | null = null;

export function setAlias(j1: string, j2: string): void {
  player1Alias = j1;
  player2Alias = j2;

  console.log(`j1 = ${player1Alias}, j2 = ${player2Alias}`);
  const appElement = document.getElementById("app");
  if (appElement) {
    appElement.innerHTML = Game(); // re-render la page avec l'interface jeu
    setTimeout(() => {
      GameAfterRender();
    }, 0);
    // console.log(document.body.innerHTML);
  }
}

export function Game(): string {
  // let username = "Rachid";

  // if (isConnected) {
  //   setAlias(username, `${username}1`);
  // }

  const isPortrait = isMobilePortrait();

  // GAME STARTED
  const loggedContent: string = `
  <div class="relative w-full h-full">
      <div class="absolute ${
        isPortrait
          ? "top-16 left-0 flex justify-between items-center w-full px-8 py-4"
          : "top-0 left-0 grid grid-cols-2 w-full px-4 py-6"
      } text-white text-6xl font-bold z-10" style="font-family: 'Pong-Score'">
        ${
          isPortrait
            ? `
          <span id="score1">0</span>
          <span id="score2">0</span>
        `
            : `
          <div class="flex justify-center items-center">
              <span id="score1">0</span>
          </div>
          <div class="flex justify-center items-center">
            <span id="score2">0</span>
          </div>
        `
        }
      </div>

      <canvas id="gameCanvas" class="w-full h-full bg-gray-700 rounded-2xl"></canvas>
      <div id="middle-line">${MiddleLine()}</div>
      
      ${
        isPortrait
          ? `
        <div id="touch-zone-2" class="absolute left-0 right-0" style="top: 80px; height: 35%; z-index: 15; background: transparent;"></div>
        <div id="touch-zone-1" class="absolute left-0 right-0" style="bottom: 80px; height: 35%; z-index: 15; background: transparent;"></div>
      `
          : ""
      }
      
      <div id="overlay" style="white-space: pre-line" class="absolute inset-0 flex items-center justify-center ${
        state.gameOver ? "" : "hidden"
      }">
        <h1 class="text-4xl text-[#e5a938]" style="font-family: 'Atari'"></h1>
      </div>
  </div>
  `;

  // ALIAS BEFORE GAME START
  let notLoggedContent: string = "";
  if (!player1Alias || !player2Alias) {
    const player1Default =
      isConnected && currentUser?.username ? currentUser.username : "";
    notLoggedContent = `
  <div class="flex flex-col items-center justify-center h-full w-full bg-gray-700 rounded-2xl px-4 py-6 text-[#e5a938]" style="font-family: Atari, monospace;">
    <h2 class="text-2xl sm:text-4xl mb-6 text-center">
    ${t("alias.enterNicknames")}
    </h2>
    
    <label for="aliasJ1" class="mb-2 text-base sm:text-lg text-center">
    ${t("alias.player1Input")}
    </label>
    <input id="aliasJ1" type="text" maxlength="24"
      class="mb-4 w-full max-w-sm rounded bg-gray-800 border border-[#e5a938] text-white text-center text-base sm:text-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#e5a938]" 
      placeholder=${t("alias.player1Placeholder")}
      value="${player1Default}" />
    
    <label for="aliasJ2" class="mb-2 text-base sm:text-lg text-center">
    ${t("alias.player2Input")}
    </label>
    <input id="aliasJ2" type="text" maxlength="24"
      class="mb-6 w-full max-w-sm rounded bg-gray-800 border border-[#e5a938] text-white text-center text-base sm:text-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#e5a938]"
      placeholder=${t("alias.player2Placeholder")} />
    
    <button id="startGameBtn"
        class="mt-4 sm:mt-6 bg-[#d9a43b] text-[#353c4a] rounded-full w-full max-w-sm sm:w-60 h-16 hover:bg-yellow-100 cursor-pointer transition text-lg"
        style="font-family: 'Atari'">
      ${t("alias.startGame")}
    </button>
  </div>
  `;
  } else {
    notLoggedContent = loggedContent;
  }

  // MAIN CONTENT
  return `
  <div class="w-screen h-screen flex items-center justify-center bg-gray-700 md:bg-[#e5a938] lg:bg-[#e5a938] pt-20 sm:pt-0">
    <div id="game-screen" class="flex flex-col items-center rounded-2xl text-[#e5a938] bg-gray-700 relative ${
      isPortrait ? "w-full h-full" : "w-3/4 h-3/4"
    }"> 
      ${notLoggedContent}
    </div>
  </div>`;
}

export function GameAfterRender(alias1?: string | null, alias2?: string | null): string {
  if (alias1 && alias2) {
    setAlias(alias1, alias2);
  } else
    setupAliasFormListener();
  cleanup();

  const canvas = document.getElementById("gameCanvas") as HTMLCanvasElement;
  const overlay = document.getElementById("overlay") as HTMLDivElement;
  const overlayText = overlay?.querySelector("h1");
  const score1El = document.getElementById("score1") as HTMLSpanElement | null;
  const score2El = document.getElementById("score2") as HTMLSpanElement | null;
  const middleLine = document.getElementById("middle-line") as HTMLDivElement;

  let isPortraitMode = isMobilePortrait();

  if (!canvas) {
    console.error("Canvas not found");
  }

  if (isMobilePortrait() && canvas) {
    console.log("1");
    const startOnTouch = (e: TouchEvent | MouseEvent) => {
      console.log("2");

      if (state.gameOver) {
        state.gameOver = false;
        resetGame(true);
        overlay?.classList.add("hidden");
        console.log("3");
      }
    };
    console.log("4");
    canvas.addEventListener("touchstart", startOnTouch, { passive: false });
    canvas.addEventListener("mousedown", startOnTouch);
    overlay?.addEventListener("touchstart", startOnTouch, { passive: false });
    overlay?.addEventListener("mousedown", startOnTouch);
  }

  function cleanup() {
    if (gameLoopId !== null) {
      cancelAnimationFrame(gameLoopId);
      gameLoopId = null;
    }
    isGameRunning = false;
    state.gameOver = true;
    state.winner = "";
    state.score1 = 0;
    state.score2 = 0;
    paddle1.velocityY = 0;
    paddle2.velocityY = 0;
    if (paddle1.velocityX !== undefined) paddle1.velocityX = 0;
    if (paddle2.velocityX !== undefined) paddle2.velocityX = 0;
  }

  const keyPressed = new Set<String>();
  document.addEventListener("keydown", (e) => {
    keyPressed.add(e.key);
  });
  document.addEventListener("keyup", (e) => {
    keyPressed.delete(e.key);
  });

  const setupTouchControls = () => {
    const touchZone1 = document.getElementById("touch-zone-1");
    const touchZone2 = document.getElementById("touch-zone-2");

    const handleTouch = (e: TouchEvent | MouseEvent, paddleNum: number) => {
      e.preventDefault();

      let clientX: number;
      if (e instanceof TouchEvent) {
        if (e.touches.length > 0) {
          clientX = e.touches[0]!.clientX;
        } else {
          return;
        }
      } else {
        clientX = e.clientX;
      }

      const canvasRect = canvas.getBoundingClientRect();
      const relativeX = clientX - canvasRect.left;
      const paddleX = (relativeX / canvasRect.width) * config.canvasWidth;

      if (paddleNum === 1) {
        paddle1.x = Math.max(
          0,
          Math.min(
            config.canvasWidth - paddle1.width,
            paddleX - paddle1.width / 2
          )
        );
      } else {
        paddle2.x = Math.max(
          0,
          Math.min(
            config.canvasWidth - paddle2.width,
            paddleX - paddle2.width / 2
          )
        );
      }
    };

    if (touchZone1) {
      ["touchstart", "touchmove"].forEach((eventType) => {
        touchZone1.addEventListener(
          eventType,
          (e) => handleTouch(e as TouchEvent, 1),
          { passive: false }
        );
      });

      ["mousedown", "mousemove"].forEach((eventType) => {
        touchZone1.addEventListener(eventType, (e) => {
          if (eventType === "mousemove" && (e as MouseEvent).buttons !== 1)
            return;
          handleTouch(e as MouseEvent, 1);
        });
      });
    }

    if (touchZone2) {
      ["touchstart", "touchmove"].forEach((eventType) => {
        touchZone2.addEventListener(
          eventType,
          (e) => handleTouch(e as TouchEvent, 2),
          { passive: false }
        );
      });

      ["mousedown", "mousemove"].forEach((eventType) => {
        touchZone2.addEventListener(eventType, (e) => {
          if (eventType === "mousemove" && (e as MouseEvent).buttons !== 1)
            return;
          handleTouch(e as MouseEvent, 2);
        });
      });
    }
  };

  if (isPortraitMode) {
    setupTouchControls();
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === " ") {
      if (state.gameOver) {
        state.gameOver = false;
        resetGame(window.innerHeight > window.innerWidth);
        overlay?.classList.add("hidden");
      }
    }
  });

  const handleInput = () => {
    if (!isPortraitMode) {
      paddle1.velocityY = 0;
      paddle2.velocityY = 0;

      if (keyPressed.has("w")) paddle1.velocityY = -config.paddleVelocityY;
      if (keyPressed.has("s")) paddle1.velocityY = config.paddleVelocityY;
      if (keyPressed.has("ArrowUp"))
        paddle2.velocityY = -config.paddleVelocityY;
      if (keyPressed.has("ArrowDown"))
        paddle2.velocityY = config.paddleVelocityY;
    }
  };

  const showOverlay = (message: string) => {
    if (overlay && overlayText) {
      if (state.winner === "1" && player1Alias) {
        message = t("game.playerWins").replace("{{player}}", player1Alias);
      } else if (state.winner === "2" && player2Alias) {
        message = t("game.playerWins").replace("{{player}}", player2Alias);
      }
      overlayText.textContent = message;
      overlay.classList.remove("hidden");
    }
  };

  const hideOverlay = () => {
    overlay?.classList.add("hidden");
  };

  const renderer = new GameRenderer(canvas);

  const handleReload = () => {
    if (!state.gameOver) {
      event?.preventDefault();
    }
  };

  window.addEventListener("beforeunload", handleReload);

  function resizeCanvas() {
    const { innerWidth, innerHeight } = window;
    const isPortraitMode = innerHeight > innerWidth;

    const container = canvas.parentElement!;
    const rect = container.getBoundingClientRect();

    canvas.width = rect.width;
    canvas.height = rect.height;

    config.canvasWidth = canvas.width;
    config.canvasHeight = canvas.height;

    if (isPortraitMode) {
      paddle1.width = config.canvasWidth * 0.15;
      paddle1.height = 8;
      paddle2.width = config.canvasWidth * 0.15;
      paddle2.height = 8;
    } else {
      paddle1.width = Math.max(8, config.canvasWidth * 0.008);
      paddle1.height = config.canvasHeight * 0.2;
      paddle2.width = paddle1.width;
      paddle2.height = paddle1.height;
    }
    // resetGame(isPortraitMode);
  }

  const checkOrientation = () => {
    const newOrientation = isMobilePortrait();
    if (newOrientation !== isPortraitMode) {
      setTimeout(() => {
        window.location.reload();
      }, 300);
    }
  };

  window.addEventListener("orientationchange", () =>
    setTimeout(checkOrientation, 500)
  );
  window.addEventListener("resize", () => setTimeout(checkOrientation, 100));

  function gameLoop(): void {
    if (!isGameRunning) {
      return;
    }
    if (middleLine) {
      if (state.gameOver) {
        middleLine.classList.add("hidden");
      } else {
        middleLine.classList.remove("hidden");
      }
    }

    if (state.gameOver) {
      if (state.winner) {
        showOverlay(
          t("game.playerWins").replace("{{player}}", state.winner.toUpperCase())
        );
      } else {
        showOverlay(`${player1Alias} vs ${player2Alias} \n press space`);
      }
    } else {
      handleInput();
      updateState(state, paddle1, paddle2, ball, config);
      hideOverlay();
    }

    if (score1El) score1El.textContent = String(state.score1);
    if (score2El) score2El.textContent = String(state.score2);

    renderer.draw(state, paddle1, paddle2, ball);
    gameLoopId = requestAnimationFrame(gameLoop);
  }

  function startGame() {
    if (!isGameRunning) {
      isGameRunning = true;
      gameLoopId = requestAnimationFrame(gameLoop);
    }
  }

  function stopGame() {
    cleanup();
  }

  const handlePageUnload = () => {
    stopGame();
  };

  const handleVisibilityChange = () => {
    if (document.hidden) {
      stopGame();
    }
  };

  window.addEventListener("beforeunload", handlePageUnload);
  window.addEventListener("pagehide", handlePageUnload);
  document.addEventListener("visibilitychange", handleVisibilityChange);

  startGame();

  const resizeObserver = new ResizeObserver(() => {
    resizeCanvas();
  });

  resizeObserver.observe(canvas);
  resizeCanvas();
  console.log("Game page loaded");
  return state.winner;
}