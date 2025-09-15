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
    if (path.startsWith("game/")) {
      const gameId = path.slice("/game".length);
      const page = this.routes["/game"];
      if (page) {
        this.app.innerHTML = page!.render(gameId);
        page.afterRender(gameId);
      }
    } else {
      const page = this.routes[path] || this.routes["404"];
      this.app.innerHTML = page!.render();
      page!.afterRender();
    }
  }
}
