import { setLanguage } from "../main.js";

document.addEventListener("DOMContentLoaded", () => {
  const menuBtn = document.getElementById("menu-btn")!;
  const closeBtn = document.getElementById("close-btn")!;
  const sideMenu = document.getElementById("side-menu")!;
  const english = document.getElementById("englishFlag");
  const french = document.getElementById("frenchFlag");
  const wales = document.getElementById("walesFlag");
  const menuItems = sideMenu.querySelectorAll("a, img");
  const logoutLink = document.getElementById("logout-link");

  if (logoutLink) {
    logoutLink.addEventListener("click", (e) => {
      e.preventDefault();
      fetch("/logout", { credentials: "include" }).then(() => {
        window.location.hash = "#/";
        window.location.reload();
      });
    });
  }

  if (english) {
    english.addEventListener("click", () => {
      // console.log("Switch to english");
      setLanguage("en");
    });
  }
  if (french) {
    french.addEventListener("click", () => {
      // console.log("Switch to french");
      setLanguage("fr");
    });
  }
  if (wales) {
    wales.addEventListener("click", () => {
      // console.log("Switch to wales");
      setLanguage("cy");
    });
  }

  const closeMenu = () => {
    sideMenu.classList.add("hidden");
    menuBtn.classList.remove("hidden");
    closeBtn.classList.add("hidden");
  };

  menuBtn.addEventListener("click", () => {
    sideMenu.classList.remove("hidden");
    menuBtn.classList.add("hidden");
    closeBtn.classList.remove("hidden");
  });

  closeBtn.addEventListener("click", closeMenu);

  menuItems.forEach((item) => {
    item.addEventListener("click", closeMenu);
  });
});
