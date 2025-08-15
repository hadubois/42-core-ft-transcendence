import { Home, HomeAfterRender } from "./pages/home.js";
import { Login, LoginAfterRender } from "./pages/login.js";
import { Router } from "./router.js";
import type { Page } from "./router.js";
import "./components/Navbar.js";

const routes: Record<string, Page> = {
  "/": { render: Home, afterRender: HomeAfterRender },
  "/login": { render: Login, afterRender: LoginAfterRender },
};

new Router(routes);
