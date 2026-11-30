import { initTheme } from "./modules/theme.js";
import { initMenu } from "./modules/menu.js";
import { initScrollState } from "./modules/scroll-state.js";
import { initHeroBrowser } from "./modules/hero-browser.js";
import { reveal } from "./modules/reveal.js";
import { initYear } from "./modules/year.js";

initTheme();
initMenu();
initScrollState();
initHeroBrowser();
reveal(document.querySelectorAll("[data-reveal]"));
initYear();
