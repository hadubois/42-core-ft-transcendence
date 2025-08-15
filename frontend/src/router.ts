export type Page = {
  render: () => string;
  afterRender: () => void;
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

    window.addEventListener("hashchange", () => this.resolveRoute());

    this.resolveRoute();
  }

  private resolveRoute() {
    const hash = window.location.hash || "#/";
    const path = hash.slice(1);
    const page = this.routes[path] || this.routes["/"];
    if (page) {
      this.app.innerHTML = page.render();
      page.afterRender();
    } else {
      this.app.innerHTML = "<h1>404 - Page not found</h1>";
    }
  }
}
