// Smooth open and close for the FAQ. The <details> elements work on their own,
// so without this script, or with reduced motion, they simply switch.
import { reducedMotion } from "./media.js";

const OPEN_MS = 300;
const CLOSE_MS = 220;

export function initFaq(items = document.querySelectorAll(".faq__item")) {
  items.forEach((item) => {
    const question = item.querySelector("summary");
    const answer = item.querySelector(".faq__answer");
    if (!question || !answer || !answer.animate) return;

    let animation = null;

    const stop = () => {
      animation?.cancel();
      animation = null;
      item.classList.remove("is-closing");
    };

    const run = (opening) => {
      // A click during an animation carries on from the height on screen.
      const from = item.open ? answer.getBoundingClientRect().height : 0;
      stop();
      item.open = true;
      item.classList.toggle("is-closing", !opening);
      const to = opening ? answer.getBoundingClientRect().height : 0;

      animation = answer.animate(
        { height: [`${from}px`, `${to}px`], opacity: opening ? [from ? 1 : 0, 1] : [1, 0] },
        { duration: opening ? OPEN_MS : CLOSE_MS, easing: opening ? "ease-out" : "ease-in", fill: "forwards" }
      );
      animation.onfinish = () => {
        if (!opening) item.open = false;
        stop();
      };
    };

    question.addEventListener("click", (event) => {
      if (reducedMotion.matches) {
        stop();
        return;
      }
      event.preventDefault();
      run(!item.open || item.classList.contains("is-closing"));
    });
  });
}
