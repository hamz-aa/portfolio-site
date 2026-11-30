// Counts a number up the first time it is seen. The HTML holds the final
// number, so it is correct without JavaScript and with reduced motion.
//   data-count="3.85"        final value (its decimals set the format)
//   data-count-from="2000"   start value, 0 if left out
import { reducedMotion } from "./media.js";

const DURATION_MS = 1400;

export function initCountUp(elements = document.querySelectorAll("[data-count]")) {
  if (reducedMotion.matches || !("IntersectionObserver" in window)) return;

  const waiting = new Map();

  const finish = (element) => {
    const counter = waiting.get(element);
    if (!counter) return;
    window.cancelAnimationFrame(counter.frame);
    observer.unobserve(element);
    waiting.delete(element);
    element.textContent = counter.finalText;
  };

  const run = (element) => {
    const counter = waiting.get(element);
    if (!counter) return;
    observer.unobserve(element);
    let startTime = null;
    const step = (time) => {
      startTime ??= time;
      const progress = Math.min(1, (time - startTime) / DURATION_MS);
      if (progress === 1) {
        finish(element);
        return;
      }
      const eased = 1 - (1 - progress) ** 3;
      counter.shown.textContent = counter.format(counter.from + (counter.end - counter.from) * eased);
      counter.frame = window.requestAnimationFrame(step);
    };
    counter.frame = window.requestAnimationFrame(step);
  };

  const observer = new IntersectionObserver(
    (entries) => entries.filter((entry) => entry.isIntersecting).forEach((entry) => run(entry.target)),
    { threshold: 0.6 }
  );

  elements.forEach((element) => {
    const { count, countFrom = "0" } = element.dataset;
    const decimals = (count.split(".")[1] || "").length;
    const format = (value) => value.toFixed(decimals);
    const from = Number(countFrom);
    const finalText = element.textContent;

    // Screen readers get the final number. Only the visible copy changes.
    const shown = document.createElement("span");
    shown.setAttribute("aria-hidden", "true");
    shown.textContent = format(from);
    const spoken = document.createElement("span");
    spoken.className = "visually-hidden";
    spoken.textContent = finalText;

    waiting.set(element, { finalText, shown, format, from, end: Number(count), frame: 0 });
    element.replaceChildren(shown, spoken);
    observer.observe(element);
  });

  const finishAll = () => [...waiting.keys()].forEach(finish);
  window.addEventListener("beforeprint", finishAll);
  reducedMotion.addEventListener("change", () => {
    if (reducedMotion.matches) finishAll();
  });
}
