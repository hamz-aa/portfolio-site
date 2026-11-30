// Full-screen menu for small screens: scroll lock, focus trap and Esc to close.
import { desktopNav } from "./media.js";

export function initMenu() {
  const header = document.querySelector(".site-header");
  const menu = document.getElementById("menu");
  const burger = document.querySelector("[data-menu-toggle]");
  if (!header || !menu || !burger) return;

  // Everything outside the header is switched off while the menu is open.
  const outside = document.querySelectorAll(".skip-link, main, .site-footer");
  const isOpen = () => burger.getAttribute("aria-expanded") === "true";

  const setOpen = (open) => {
    menu.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.documentElement.classList.toggle("menu-open", open);
    outside.forEach((element) => {
      element.inert = open;
    });
  };

  const focusable = () =>
    [...header.querySelectorAll("a[href], button")].filter(
      (element) => element.checkVisibility({ visibilityProperty: true })
    );

  const trapFocus = (event) => {
    const items = focusable();
    const first = items[0];
    const last = items[items.length - 1];
    const inside = items.includes(document.activeElement);

    if (event.shiftKey && (!inside || document.activeElement === first)) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && (!inside || document.activeElement === last)) {
      event.preventDefault();
      first.focus();
    }
  };

  burger.addEventListener("click", () => setOpen(!isOpen()));

  // Any link in the header closes the menu, including the logo.
  header.addEventListener("click", (event) => {
    if (isOpen() && event.target.closest("a")) setOpen(false);
  });

  document.addEventListener("keydown", (event) => {
    if (!isOpen()) return;
    if (event.key === "Escape") {
      setOpen(false);
      burger.focus();
    } else if (event.key === "Tab") {
      trapFocus(event);
    }
  });

  desktopNav.addEventListener("change", (event) => {
    if (event.matches) setOpen(false);
  });
}
