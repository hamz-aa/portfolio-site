// Loaded in the head without defer, so the saved theme is applied before the
// first paint. Keep this file tiny.
(() => {
  const root = document.documentElement;
  root.classList.add("js");
  try {
    const saved = localStorage.getItem("theme");
    if (saved === "light" || saved === "dark") root.dataset.theme = saved;
  } catch (error) {
    // Storage can be blocked. The system setting is used instead.
  }
})();
