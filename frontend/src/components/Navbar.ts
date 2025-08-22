document.addEventListener("DOMContentLoaded", () => {
  const menuBtn = document.getElementById("menu-btn")!;
  const closeBtn = document.getElementById("close-btn")!;
  const sideMenu = document.getElementById("side-menu")!;

  menuBtn.addEventListener("click", () => {
    sideMenu.classList.remove("hidden");
    menuBtn.classList.add("hidden");
    closeBtn.classList.remove("hidden");
  });

  closeBtn.addEventListener("click", () => {
    sideMenu.classList.add("hidden");
    menuBtn.classList.remove("hidden");
    closeBtn.classList.add("hidden");
  });
});
