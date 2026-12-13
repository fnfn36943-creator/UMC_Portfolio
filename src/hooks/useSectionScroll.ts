import { animate } from "motion";
import { useCallback, useEffect, useRef } from "react";
import type { MouseEvent } from "react";
import { playSectionEntrance } from "./useScrollReveal";

function destination(hash: string) {
  const section = document.getElementById(hash.slice(1));
  return section?.matches("main > section") ? section : null;
}

export function useSectionScroll(ready: boolean, reduced: boolean) {
  const cancel = useRef<(() => void) | null>(null);
  const release = useRef<(() => void) | null>(null);
  useEffect(() => () => cancel.current?.(), [reduced]);
  useEffect(() => () => release.current?.(), [reduced]);

  // Keep the entire destination readable until it leaves the viewport.
  const reveal = useCallback((section: HTMLElement, replay = false) => {
    release.current?.();
    section.dataset.revealed = "true";
    const stopEntrance = replay ? playSectionEntrance(section) : undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) clear();
    });
    function clear() {
      stopEntrance?.();
      observer.disconnect();
      delete section.dataset.revealed;
    }
    observer.observe(section);
    release.current = clear;
  }, []);

  useEffect(() => {
    if (!ready || !location.hash) return;
    const frame = requestAnimationFrame(() => {
      const target = destination(location.hash);
      if (target) {
        target.scrollIntoView({ behavior: "instant" });
        reveal(target);
      } else {
        history.replaceState(
          history.state,
          "",
          location.pathname + location.search,
        );
        window.scrollTo({ top: 0, behavior: "instant" });
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [ready, reveal]);

  return (event: MouseEvent) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      !(event.target instanceof Element)
    )
      return;

    const link = event.target.closest<HTMLAnchorElement>(
      ".section-nav a, a.scroll-cue",
    );
    if (!link) return;
    const section = destination(link.hash);
    if (!section) return;
    event.preventDefault();
    cancel.current?.();
    section.tabIndex = -1;
    section.focus({ preventScroll: true });
    const top = window.scrollY + section.getBoundingClientRect().top;
    if (location.hash !== link.hash) history.pushState(null, "", link.hash);
    if (reduced || Math.abs(top - window.scrollY) < 1) {
      section.scrollIntoView({ behavior: "instant" });
      reveal(section, !reduced);
      return;
    }

    // Hold the destination until the scroll finishes, even on long jumps.
    release.current?.();
    section.dataset.revealed = "moving";
    const controller = new AbortController();
    const animation = animate(window.scrollY, top, {
      duration: 1.2,
      ease: "easeInOut",
      onUpdate: (y) => window.scrollTo({ top: y, behavior: "instant" }),
      onComplete: () => {
        section.scrollIntoView({ behavior: "instant" });
        reveal(section, true);
        controller.abort();
        cancel.current = null;
      },
    });
    const stop = () => {
      animation.stop();
      delete section.dataset.revealed;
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
