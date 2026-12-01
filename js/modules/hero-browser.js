// Cycles the screenshots in the hero browser window. The extra slides sit in a
// <template>, so each image is only downloaded shortly before it is shown.
// Each slide is an <img> inside a <picture>, which picks the file to download.
import { reducedMotion } from "./media.js";

const INTERVAL_MS = 3200;

export function initHeroBrowser() {
  const hero = document.querySelector(".hero");
  const view = document.querySelector("[data-slides]");
  const url = document.querySelector("[data-slide-url]");
  const template = document.getElementById("hero-slides");
  const toggle = document.querySelector("[data-motion-toggle]");
  if (!hero || !view || !url || !template || !toggle) return;

  const slides = [view.querySelector("img"), ...template.content.querySelectorAll("img")];
  let current = 0;
  let timer = null;
  let paused = false;
  let onScreen = true;

  const load = (index) => {
    const slide = slides[index];
    if (!slide.isConnected) {
      const picture = document.importNode(slide.parentElement, true);
      slides[index] = picture.querySelector("img");
      slides[index].setAttribute("aria-hidden", "true");
      view.append(picture);
    }
    return slides[index];
  };

  const select = (index) => {
    slides[current].classList.remove("is-on");
    slides[current].setAttribute("aria-hidden", "true");
    current = index;
    slides[current].classList.add("is-on");
    slides[current].removeAttribute("aria-hidden");
    url.textContent = slides[current].dataset.url;
  };

  const schedule = () => {
    window.clearTimeout(timer);
    if (paused || !onScreen || document.hidden || reducedMotion.matches) return;

    const next = (current + 1) % slides.length;
    const image = load(next);
    timer = window.setTimeout(() => {
      if (image.complete && image.naturalWidth > 0) {
        select(next);
      } else if (image.complete) {
        // Drop a screenshot that failed to download.
        image.parentElement.remove();
        slides.splice(next, 1);
        if (next < current) current -= 1;
      }
      // A screenshot that is still downloading gets another turn.
      schedule();
    }, INTERVAL_MS);
  };

  toggle.addEventListener("click", () => {
    paused = !paused;
    hero.dataset.motion = paused ? "paused" : "running";
    toggle.setAttribute("aria-label", paused ? "Play animations" : "Pause animations");
    schedule();
  });

  new IntersectionObserver((entries) => {
    onScreen = entries[entries.length - 1].isIntersecting;
    schedule();
  }).observe(view);

  document.addEventListener("visibilitychange", schedule);
  reducedMotion.addEventListener("change", schedule);

  // Wait for the page to finish loading before fetching the next image.
  if (document.readyState === "complete") {
    schedule();
  } else {
    window.addEventListener("load", schedule, { once: true });
  }
}
