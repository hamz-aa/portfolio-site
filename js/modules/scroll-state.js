// Everything that follows the scroll position, updated once per frame:
// header border, progress bar and the active navigation link.

export function initScrollState() {
  const header = document.querySelector(".site-header");
  const bar = document.querySelector("[data-progress]");
  const links = [...document.querySelectorAll(".menu__link")];
  const sections = [...document.querySelectorAll("main > section[id]")];
  let queued = false;
  let activeId = null;

  // The current section is the last one that has reached the upper part of the screen.
  const findCurrent = (atBottom) => {
    if (atBottom) {
      // Short last sections never reach the top, so use the one that was asked for.
      const target = sections.find((section) => `#${section.id}` === window.location.hash);
      if (target && target.getBoundingClientRect().top >= 0) return target;
      return sections[sections.length - 1];
    }
    const line = Math.min(window.innerHeight * 0.4, 220);
    return sections.filter((section) => section.getBoundingClientRect().top <= line).pop();
  };

  const markActive = (id) => {
    if (id === activeId) return;
    activeId = id;
    links.forEach((link) => {
      if (link.getAttribute("href") === `#${id}`) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  };

  const update = () => {
    queued = false;
    const distance = document.documentElement.scrollHeight - window.innerHeight;
    const scrolled = window.scrollY;
    header?.classList.toggle("is-scrolled", scrolled > 8);
    if (bar) {
      const ratio = distance > 0 ? Math.min(1, scrolled / distance) : 0;
      bar.style.transform = `scaleX(${ratio})`;
    }
    const current = findCurrent(distance > 0 && scrolled >= distance - 2);
    markActive(current ? current.id : "");
  };

  const queue = () => {
    if (queued) return;
    queued = true;
    window.requestAnimationFrame(update);
  };

  window.addEventListener("scroll", queue, { passive: true });
  window.addEventListener("resize", queue, { passive: true });
  window.addEventListener("hashchange", queue);
  // The page height also changes without scrolling, for example when the projects are filtered.
  if ("ResizeObserver" in window) new ResizeObserver(queue).observe(document.body);
  update();
}
