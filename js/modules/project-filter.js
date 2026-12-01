// Filters the project cards by category. All cards are in the HTML, so they
// are all visible without JavaScript.
//   data-filter="app"            on a filter button ("all" shows everything)
//   data-categories="app land"   on a card
import { reducedMotion } from "./media.js";
import { reveal, revealNow } from "./reveal.js";

const STAGGER_MS = 60;
const MAX_STEPS = 5;

export function initProjectFilter() {
  const group = document.querySelector(".filters");
  const cards = [...document.querySelectorAll(".project")];
  const status = document.querySelector("[data-filter-status]");
  const empty = document.querySelector("[data-filter-empty]");
  if (!group || !status || !empty || !cards.length) return;

  const buttons = [...group.querySelectorAll("[data-filter]")];
  const matches = (card, filter) => filter === "all" || card.dataset.categories.split(" ").includes(filter);

  // Counted from the cards, so a new card never leaves a wrong number behind.
  buttons.forEach((button) => {
    const count = button.querySelector(".filters__count");
    if (count) count.textContent = cards.filter((card) => matches(card, button.dataset.filter)).length;
  });

  const animate = (card, index) => {
    card.classList.remove("is-entering");
    // Reading the size restarts the animation on a card that is mid-way.
    void card.offsetWidth;
    card.style.animationDelay = `${Math.min(index, MAX_STEPS) * STAGGER_MS}ms`;
    card.classList.add("is-entering");
  };

  cards.forEach((card) => {
    card.addEventListener("animationend", (event) => {
      if (event.target !== card) return;
      card.classList.remove("is-entering");
      card.style.animationDelay = "";
    });
  });

  const apply = (button) => {
    const { filter } = button.dataset;
    buttons.forEach((other) => other.setAttribute("aria-pressed", String(other === button)));
    revealNow(cards);

    const shown = cards.filter((card) => {
      card.hidden = !matches(card, filter);
      card.classList.remove("is-entering");
      return !card.hidden;
    });
    if (!reducedMotion.matches) shown.forEach(animate);

    empty.hidden = shown.length > 0;
    status.textContent = `Showing ${shown.length} of ${cards.length} projects`;
  };

  group.addEventListener("click", (event) => {
    const button = event.target.closest("[data-filter]");
    if (!button) return;
    // Brings a half-hidden button fully into view in the swipeable row.
    button.scrollIntoView({ block: "nearest", inline: "nearest" });
    if (button.getAttribute("aria-pressed") !== "true") apply(button);
  });

  reveal(cards);
}
