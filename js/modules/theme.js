import { prefersDark } from "./media.js";

const root = document.documentElement;

const currentTheme = () => root.dataset.theme || (prefersDark.matches ? "dark" : "light");

function save(theme) {
  try {
    localStorage.setItem("theme", theme);
  } catch (error) {
    // Storage can be blocked. The choice then lasts for this visit only.
  }
}

export function initTheme() {
  const button = document.querySelector("[data-theme-toggle]");
  if (!button) return;

  // Updates the button name and the browser toolbar colour.
  const sync = () => {
    const next = currentTheme() === "dark" ? "light" : "dark";
    button.setAttribute("aria-label", `Switch to ${next} theme`);
    button.title = `Switch to ${next} theme`;
    const color = getComputedStyle(root).getPropertyValue("--bg").trim();
    document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => {
      meta.content = color;
    });
  };

  button.addEventListener("click", () => {
    root.dataset.theme = currentTheme() === "dark" ? "light" : "dark";
    save(root.dataset.theme);
    sync();
  });

  prefersDark.addEventListener("change", sync);

  // Keeps other open tabs in step
  window.addEventListener("storage", (event) => {
    if (event.key !== "theme") return;
    if (event.newValue === "light" || event.newValue === "dark") {
      root.dataset.theme = event.newValue;
    } else {
      delete root.dataset.theme;
    }
    sync();
  });

  sync();
}
