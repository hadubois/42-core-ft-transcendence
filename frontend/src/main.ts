import { Home, HomeAfterRender } from "./pages/home.js";
// import { Login, LoginAfterRender } from "./pages/login.js";
import { Profile, ProfileAfterRender } from "./pages/profile.js";
import { Friends, FriendsAfterRender } from "./pages/friends.js";
import { History, HistoryAfterRender } from "./pages/history.js";
import { Game, GameAfterRender } from "./pages/game.js";
import { Tournament, TournamentAfterRender } from "./pages/tournament.js";
import { otherProfile, otherProfileAfterRender } from "./pages/otherProfile.js";
import { Router } from "./router.js";
import type { Page } from "./router.js";
import "./components/Navbar.js";

const routes: Record<string, Page> = {
  "/": { render: Home, afterRender: HomeAfterRender },
  //   "/login": { render: Login, afterRender: LoginAfterRender },
  "/profile": { render: Profile, afterRender: ProfileAfterRender },
  "/friends": { render: Friends, afterRender: FriendsAfterRender },
  "/history": { render: History, afterRender: HistoryAfterRender },
  "/game": { render: Game, afterRender: GameAfterRender },
  "/tournament": { render: Tournament, afterRender: TournamentAfterRender },
  "/otherProfile": {
    render: otherProfile,
    afterRender: otherProfileAfterRender,
  },
};

new Router(routes);
