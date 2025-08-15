document.addEventListener("DOMContentLoaded", () => {
  const menuBtn = document.getElementById("menu-btn")!;
  const closeBtn = document.getElementById("close-btn")!;
  const sideMenu = document.getElementById("side-menu")!;

  menuBtn.addEventListener("click", () => {
    sideMenu.classList.remove("hidden");
  });

  closeBtn.addEventListener("click", () => {
    sideMenu.classList.add("hidden");
  });
});
