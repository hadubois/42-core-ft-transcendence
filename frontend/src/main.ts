import { Home, HomeAfterRender } from "./pages/home.js";
import { Login, LoginAfterRender } from "./pages/login.js";
import { Profile, ProfileAfterRender } from "./pages/profile.js";
import { Friends, FriendsAfterRender } from "./pages/friends.js";
import { Router } from "./router.js";
import type { Page } from "./router.js";
import "./components/Navbar.js";

const routes: Record<string, Page> = {
  "/": { render: Home, afterRender: HomeAfterRender },
  "/login": { render: Login, afterRender: LoginAfterRender },
  "/profile": { render: Profile, afterRender: ProfileAfterRender },
  "/friends": { render: Friends, afterRender: FriendsAfterRender },
};

new Router(routes);
