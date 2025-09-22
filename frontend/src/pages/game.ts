import { NotLogged } from "../components/NotLogged.js";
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
import { t } from "../main.js";

function isMobilePortrait(): boolean {
  return (
    window.matchMedia("(orientation: portrait)").matches &&
    window.matchMedia("(max-width: 768px)").matches
  );
}

export function Game(): string {
  let isLogged: boolean = true;
  const isPortrait = isMobilePortrait();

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
        <div id="touch-zone-1" class="absolute left-0 right-0" style="top: 80px; height: 35%; z-index: 15; background: transparent;"></div>
        <div id="touch-zone-2" class="absolute left-0 right-0" style="bottom: 80px; height: 35%; z-index: 15; background: transparent;"></div>
      `
          : ""
      }
      
      <div id="overlay" class="absolute inset-0 flex items-center justify-center ${
        state.gameOver ? "" : "hidden"
      }">
        <h1 class="text-4xl text-[#e5a938]" style="font-family: 'Atari'"></h1>
      </div>
  </div>
  `;

  return `
  <div class="w-screen h-screen flex items-center justify-center bg-gray-700 md:bg-[#e5a938] lg:bg-[#e5a938]">
    <div id="game-screen" class="flex flex-col items-center rounded-2xl text-[#e5a938] bg-gray-700 relative ${
      isPortrait ? "w-full h-full" : "w-3/4 h-3/4"
    }"> 
      ${
        isLogged
          ? loggedContent
          : `<h1 class="sm:text-3xl md:text-4xl lg:text-4xl m-3 text-center" style="font-family: 'Atari'">
            ${t("game.game")}
          </h1>` + NotLogged()
      }
    </div>
  </div>`;
}

export function GameAfterRender(): void {
  const canvas = document.getElementById("gameCanvas") as HTMLCanvasElement;
  const overlay = document.getElementById("overlay") as HTMLDivElement;
  const overlayText = overlay?.querySelector("h1");
  const score1El = document.getElementById("score1") as HTMLSpanElement;
  const score2El = document.getElementById("score2") as HTMLSpanElement;
  const middleLine = document.getElementById("middle-line") as HTMLDivElement;

  let isPortraitMode = isMobilePortrait();

  if (!canvas) {
    console.error("Canvas not found");
    return;
  }

  const keyPressed = new Set<String>();
  document.addEventListener("keydown", (e) => {
    keyPressed.add(e.key);
  });
  document.addEventListener("keyup", (e) => {
    keyPressed.delete(e.key);
  });

  // Contrôles tactiles pour mobile
  const setupTouchControls = () => {
    const touchZone2 = document.getElementById("touch-zone-1");
    const touchZone1 = document.getElementById("touch-zone-2");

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
        resetGame(window.innerHeight > window.innerWidth);
        overlay?.classList.add("hidden");
      }
    }
  });

  const handleInput = () => {
    if (!isPortraitMode) {
      // Contrôles clavier (desktop)
      paddle1.velocityY = 0;
      paddle2.velocityY = 0;

      if (keyPressed.has("w")) paddle1.velocityY = -config.paddleVelocityY;
      if (keyPressed.has("s")) paddle1.velocityY = config.paddleVelocityY;
      if (keyPressed.has("ArrowUp"))
        paddle2.velocityY = -config.paddleVelocityY;
      if (keyPressed.has("ArrowDown"))
        paddle2.velocityY = config.paddleVelocityY;
    }
    // En mobile portrait → contrôles tactiles déjà gérés, rien à faire ici
  };

  const showOverlay = (message: string) => {
    if (overlay && overlayText) {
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
      // Paddles horizontaux (mobiles)
      paddle1.width = config.canvasWidth * 0.15;
      paddle1.height = 8;
      paddle2.width = config.canvasWidth * 0.15;
      paddle2.height = 8;
    } else {
      // Paddles verticaux (desktop)
      paddle1.width = Math.max(8, config.canvasWidth * 0.008);
      paddle1.height = config.canvasHeight * 0.2;
      paddle2.width = paddle1.width;
      paddle2.height = paddle1.height;
    }

    resetGame(isPortraitMode);
  }

  // Détection d'orientation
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
        showOverlay(t("game.start"));
      }
    } else {
      handleInput();
      updateState(state, paddle1, paddle2, ball, config);
      hideOverlay();
    }

    score1El.textContent = String(state.score1);
    score2El.textContent = String(state.score2);
    renderer.draw(state, paddle1, paddle2, ball);
    requestAnimationFrame(gameLoop);
  }

  gameLoop();

  const resizeObserver = new ResizeObserver(() => {
    resizeCanvas();
  });

  resizeObserver.observe(canvas);
  resizeCanvas();
  console.log("Game page loaded");
}
