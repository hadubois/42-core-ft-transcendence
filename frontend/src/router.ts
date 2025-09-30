export type Page = {
  render: (id?: string) => string;
  afterRender: (id?: string) => void;
};

export class Router {
  private routes: Record<string, Page>;
  private app: HTMLElement;

  constructor(routes: Record<string, Page>) {
    const app = document.getElementById("app");
    if (!app) {
      throw new Error("No #app element found!");
    }
    this.app = app;
    this.routes = routes;

    window.addEventListener("hashchange", () => this.loadRoute());
  }

  public loadRoute() {
    const hash = window.location.hash || "#/";
    const path = hash.slice(1);
    let page: Page | undefined;
    let id: string | undefined;

	

    if (path.startsWith("/game/")) {
      id = path.slice("/game/".length);
      page = this.routes["/game"];
    } else if (path.startsWith("/lobby/")) {
      id = path.slice("/lobby/".length);
      page = this.routes["/lobby"];
    } else if (path.startsWith("/profile/")) {
      id = path.slice("/profile/".length);
      page = this.routes["/profile/"];
    } else if (path === "/profile") {
      page = this.routes["/profile"];
    } else {
      page = this.routes[path] || this.routes["404"];
    }

    if (page) {
      this.app.innerHTML = page.render(id);
      page.afterRender(id);
    }
  }
}
