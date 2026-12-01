import { initTheme } from "./modules/theme.js";
import { initMenu } from "./modules/menu.js";
import { initScrollState } from "./modules/scroll-state.js";
import { initHeroBrowser } from "./modules/hero-browser.js";
import { reveal } from "./modules/reveal.js";
import { initProjectFilter } from "./modules/project-filter.js";
import { initCountUp } from "./modules/count-up.js";
import { initFaq } from "./modules/faq.js";
import { initYear } from "./modules/year.js";

initTheme();
initMenu();
initScrollState();
initHeroBrowser();
reveal(document.querySelectorAll("[data-reveal]"));
initProjectFilter();
initCountUp();
initFaq();
initYear();
