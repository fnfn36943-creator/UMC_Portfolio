import { animate } from "motion";
import { useEffect, useRef } from "react";
import type { MouseEvent } from "react";

export function useAboutScroll(reduced: boolean) {
  const cancel = useRef<(() => void) | null>(null);
  useEffect(() => () => cancel.current?.(), [reduced]);

  return (event: MouseEvent) => {
    if (
      reduced ||
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      !(event.target instanceof Element) ||
      !event.target.closest('a[href="#about"]')
    )
      return;

    const section = document.getElementById("about");
    if (!section) return;
    event.preventDefault();
    cancel.current?.();
    const margin = parseFloat(getComputedStyle(section).scrollMarginTop);
    const top = window.scrollY + section.getBoundingClientRect().top - margin;
    if (location.hash !== "#about") history.pushState(null, "", "#about");

    const controller = new AbortController();
    const animation = animate(window.scrollY, top, {
      duration: 1.2,
      ease: "easeInOut",
      onUpdate: (y) => window.scrollTo({ top: y, behavior: "instant" }),
      onComplete: () => {
        controller.abort();
        cancel.current = null;
        section.focus({ preventScroll: true });
      },
    });
    const stop = () => {
      animation.stop();
      controller.abort();
      cancel.current = null;
    };
    cancel.current = stop;
    for (const type of [
      "wheel",
      "touchstart",
      "pointerdown",
      "keydown",
      "popstate",
    ]) {
      window.addEventListener(type, stop, { signal: controller.signal });
    }
  };
}
