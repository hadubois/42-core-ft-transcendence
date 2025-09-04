import { config } from './gameConfig.js';
import { type GameState, type GameObject, type GameConfig } from './types.js';

export const state: GameState = {
  score1: 0,
  score2: 0,
  winner: "",
  gameOver: false,
  keys: new Set(),
};

export const paddle1: GameObject = {
  x: config.paddleMargin,
  y: config.canvasHeight / 2 - config.paddleHeight / 2,
  width: config.paddleWidth,
  height: config.paddleHeight,
  velocityY: 0,
};

export const paddle2: GameObject = {
    x: config.canvasWidth - config.paddleWidth - config.paddleMargin,
    y: config.canvasHeight / 2 - config.paddleHeight / 2,
    width: config.paddleWidth,
    height: config.paddleHeight,
    velocityY: config.paddleVelocityY,
};

export const ball: GameObject = {
    x: config.canvasWidth / 2,
    y: config.canvasHeight / 2,
    width: config.ballWidth,
    height: config.ballHeight,
    velocityX: config.ballVelocityX,
    velocityY: config.ballVelocityY,
};

export function resetGame() : void {
    state.score1 = 0;
    state.score2 = 0;
    ball.x = config.canvasWidth / 2;
    ball.y = config.canvasHeight / 2;
    state.winner = "";
    // ajouter changement direction lancement balle
}

// gameLogic.js

export function outOfBounds(y : number) {
    return y < 0 || y > config.canvasHeight - config.paddleHeight;
};

function detectCollision(a:GameObject, b:GameObject) {
    return (
        a.x < b.x + b.width &&
        a.x + a.width > b.x &&
        a.y < b.y + b.height &&
        a.y + a.height > b.y
    );
}

function handleCollision(ball : GameObject, paddle: GameObject) {
    if (!detectCollision(ball, paddle)) return;

    const overlapLeft = ball.x + ball.width - paddle.x;
    const overlapRight = paddle.x + paddle.width - ball.x;
    const overlapTop = ball.y + ball.height - paddle.y;
    const overlapBottom = paddle.y + paddle.height - ball.y;

    const minOverlap = Math.min(
        overlapLeft,
        overlapRight,
        overlapTop,
        overlapBottom
    );

    if (minOverlap === overlapLeft) {
        ball.x = paddle.x - ball.width;
        ball.velocityX! *= -1;
    } else if (minOverlap === overlapRight) {
        ball.x = paddle.x + paddle.width;
        ball.velocityX! *= -1;
    } else if (minOverlap === overlapTop) {
        ball.y = paddle.y - ball.height;
        ball.velocityY! *= -1;
    } else if (minOverlap === overlapBottom) {
        ball.y = paddle.y + paddle.height;
        ball.velocityY! *= -1;
    }
}

export function updateState(state : GameState, p1:GameObject, p2:GameObject, b:GameObject, config:GameConfig) {
    if (state.gameOver) return;

    // gestion raquette
    if (state.keys.has("w")) p1.velocityY = -1 * config.paddleVelocityY;
    else if (state.keys.has("s")) p1.velocityY = config.paddleVelocityY;
    else {
        p1.velocityY = 0;
    }
    if (state.keys.has("ArrowUp")) p2.velocityY = -1 * config.paddleVelocityY;
    else if (state.keys.has("ArrowDown")) p2.velocityY = config.paddleVelocityY;
    else {
        p2.velocityY = 0;
    }

    let newPosition = p1.y + p1.velocityY;
    if (!outOfBounds(newPosition)) {
        p1.y = newPosition;
    }
    newPosition = p2.y + p2.velocityY;
    if (!outOfBounds(newPosition)) {
        p2.y = newPosition;
    }

    // gestion balle
    b.x += b.velocityX!;
    b.y += b.velocityY!;

    if (ball.y < 0 || ball.y + config.ballHeight > config.canvasHeight) {
        ball.velocityY! *= -1;
    }

    // collisions, score
    handleCollision(b, p1);
    handleCollision(b, p2);

    if (ball.x < 0) {
        state.score2++;
        ball.x = config.canvasWidth / 2;
        ball.velocityX! *= -1;
    } else if (ball.x + ball.width > config.canvasWidth) {
        state.score1++;
        ball.x = config.canvasWidth / 2;
        ball.velocityX! *= -1;
    }

    if (state.score1 === config.toWin || state.score2 === config.toWin) {
        state.gameOver = true;
        state.winner = state.score1 > state.score2 ? "1" : "2";
    }
}