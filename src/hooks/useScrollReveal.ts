import { useLayoutEffect } from "react";

const targets = [
  "h2",
  ".intro > *",
  ".traits > li",
  ".principles > li",
  "#experience > p",
  ".timeline li",
  ".subhead",
  ".award",
  ".leadership",
  ".skills-list > div",
  ".project-filters",
  ".project-grid > article",
  ".project-flow-row",
  ".flow-control",
  ".project-pages",
  ".interests > li",
  ".vision > *",
  ".my-color > *",
  "#contact > :not(h2)",
].join(",");

// A navigation can land on a section that has already entered the viewport.
// Start a fresh animation for every row, including those below the fold.
export function playSectionEntrance(section: HTMLElement) {
  const elements = section.querySelectorAll(
    section.id === "hero" ? ".hero-copy, .scroll-cue" : targets,
  );
  const animations = Array.from(elements, (element) =>
    element.animate(
      [
        { opacity: 0, translate: "0 44px" },
        { opacity: 1, translate: "0 0" },
      ],
      { duration: 780, easing: "cubic-bezier(0.25, 0.6, 0.25, 1)" },
    ),
  );
  return () => animations.forEach((animation) => animation.cancel());
}

export function useScrollReveal(enabled: boolean) {
  useLayoutEffect(() => {
    if (!enabled || !("IntersectionObserver" in window)) return;
    const elements = document.querySelectorAll<HTMLElement>(
      `main > section:not(.hero) :is(${targets})`,
    );

    // Crossing the inset starts a timed animation, independent of scroll speed.
    const enter = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue;
          if (
            target.closest("[data-revealed]") ||
            target.matches(":focus-within")
          ) {
            target.removeAttribute("data-reveal");
          } else if (target.getAttribute("data-reveal") === "waiting") {
            target.setAttribute("data-reveal", "enter");
          }
        }
      },
      { rootMargin: "0px 0px -104px" },
    );

    // Re-arm only after the whole row has moved below the viewport.
    const reset = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting, boundingClientRect } of entries) {
        if (!isIntersecting && boundingClientRect.top >= window.innerHeight) {
          target.setAttribute("data-reveal", "waiting");
        }
      }
    });

    for (const element of elements) {
      element.dataset.reveal = "waiting";
      enter.observe(element);
      reset.observe(element);
    }
    return () => {
      enter.disconnect();
      reset.disconnect();
      for (const element of elements) delete element.dataset.reveal;
    };
  }, [enabled]);
}
