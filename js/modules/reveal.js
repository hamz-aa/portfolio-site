// Reveal on scroll. Give an element data-reveal in the HTML, or pass new
// elements to reveal(). Elements already on screen are left alone.
import { reducedMotion } from "./media.js";

const STEP_MS = 90;
const waiting = new Set();
let observer = null;

function show(element) {
  element.classList.remove("reveal-pending");
  observer.unobserve(element);
  waiting.delete(element);

  // Removed afterwards so hover effects are not delayed.
  const done = (event) => {
    if (event.target !== element) return;
    element.classList.remove("reveal-active");
    element.style.transitionDelay = "";
    element.removeEventListener("transitionend", done);
  };
  element.addEventListener("transitionend", done);
}

function getObserver() {
  observer ??= new IntersectionObserver(
    (entries) => entries.filter((entry) => entry.isIntersecting).forEach((entry) => show(entry.target)),
    { threshold: 0.12 }
  );
  return observer;
}

// Ends the effect at once, for elements that are about to be moved or hidden.
export function revealNow(elements) {
  [...elements].forEach((element) => {
    if (waiting.has(element)) show(element);
    element.classList.remove("reveal-active");
    element.style.transitionDelay = "";
  });
}

export function reveal(elements, { stagger = 3 } = {}) {
  if (reducedMotion.matches || !("IntersectionObserver" in window)) return;

  [...elements].forEach((element, index) => {
    const box = element.getBoundingClientRect();
    if (box.top < window.innerHeight && box.bottom > 0) return;
    element.style.transitionDelay = `${(index % stagger) * STEP_MS}ms`;
    element.classList.add("reveal-pending", "reveal-active");
    waiting.add(element);
    getObserver().observe(element);
  });
}

reducedMotion.addEventListener("change", () => {
  if (reducedMotion.matches) waiting.forEach(show);
});
