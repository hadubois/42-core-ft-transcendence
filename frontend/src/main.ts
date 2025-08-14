import { Home, HomeAfterRender } from './pages/home.js';

console.log("Hello Vanilla TS + Tailwind !"); // toujours là si tu veux

const app = document.getElementById('app');
if (app) {
  app.innerHTML = Home();
  HomeAfterRender();
} else {
  console.error("No #app element found");
}

