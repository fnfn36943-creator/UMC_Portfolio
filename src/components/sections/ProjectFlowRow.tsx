import { useLayoutEffect, useRef } from "react";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  direction: 1 | -1;
  paused: boolean;
};

export default function ProjectFlowRow({ children, direction, paused }: Props) {
  const lane = useRef<HTMLDivElement>(null);
  const frozen = useRef(paused);
  const dragged = useRef(false);
  useLayoutEffect(() => {
    frozen.current = paused;
  }, [paused]);

  useLayoutEffect(() => {
    const row = lane.current!;
    const cards = Array.from(row.querySelectorAll("article"));
    const abort = new AbortController();
    const options = { signal: abort.signal };
    let step = 0;
    let offset = 0;
    let speed = 0;
    let time = 0;
    let frame = 0;
    let hovered = false;
    let keyboard = false;
    let mouseTrigger: Element | null = null;
    let pointer: { id: number; start: number; origin: number } | null = null;

    // Wrap each original card offscreen so the modal always has one focus target.
    function paint() {
      const length = step * cards.length;
      if (!length) return;
      offset %= length;
      cards.forEach((card, i) => {
        const x = ((offset + (i + 1) * step + length) % length) - step;
        card.style.translate = `${x}px 0`;
      });
    }
    function measure() {
      const next = cards[0].getBoundingClientRect().width + 20;
      offset = step
        ? (offset * next) / step
        : (row.clientWidth + 20) / 2 - stepForCenter(next);
      step = next;
      paint();
    }
    function stepForCenter(width: number) {
      return width * (row.clientWidth > width * 2 ? 1.5 : 0.5);
    }
    function tick(now: number) {
      const dt = Math.min(50, now - time);
      time = now;
      if (frozen.current || pointer || keyboard) speed = 0;
      else
        speed = hovered
          ? Math.max(0, speed - dt / 200)
          : Math.min(1, speed + dt / 600);
      if (speed) {
        offset += (direction * speed * 52 * dt) / 1000;
        paint();
      }
      frame = requestAnimationFrame(tick);
    }
    const visibility = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) {
        time = performance.now();
        frame = requestAnimationFrame(tick);
      }
    });
    const resize = new ResizeObserver(measure);
    measure();
    resize.observe(row);
    visibility.observe(row);

    row.addEventListener(
      "pointerenter",
      (e) => {
        hovered = e.pointerType === "mouse";
      },
      options,
    );
    row.addEventListener(
      "pointerleave",
      () => {
        hovered = false;
      },
      options,
    );
    row.addEventListener(
      "click",
      (event) => {
        mouseTrigger =
          event.detail && event.target instanceof Element
            ? event.target.closest("button")
            : null;
      },
      options,
    );
    row.addEventListener(
      "focusin",
      (e) => {
        const target = e.target;
        // Escape may restore a pointer-opened dialog's focus with :focus-visible.
        const restored = target === mouseTrigger;
        mouseTrigger = null;
        if (
          restored ||
          !(target instanceof HTMLElement) ||
          !target.matches(":focus-visible") ||
          pointer
        )
          return;
        const card = target.closest("article");
        if (!card) return;
        keyboard = true;
        const bounds = card.getBoundingClientRect();
        const viewport = row.getBoundingClientRect();
        if (
          bounds.left < viewport.left + 24 ||
          bounds.right > viewport.right - 24
        ) {
          offset +=
            (viewport.left + viewport.right - bounds.left - bounds.right) / 2;
          paint();
        }
      },
      options,
    );
    row.addEventListener(
      "focusout",
      () => {
        keyboard = false;
      },
      options,
    );
    row.addEventListener(
      "pointerdown",
      (e) => {
        if (!e.isPrimary || e.button !== 0) return;
        dragged.current = false;
        keyboard = false;
        pointer = { id: e.pointerId, start: e.clientX, origin: offset };
        (e.target as Element).setPointerCapture(e.pointerId);
      },
      options,
    );
    row.addEventListener(
      "pointermove",
      (e) => {
        if (!pointer || pointer.id !== e.pointerId) return;
        const dx = e.clientX - pointer.start;
        if (!dragged.current && Math.abs(dx) < 7) return;
        dragged.current = true;
        offset = pointer.origin + dx;
        paint();
      },
      options,
    );
    function release(e: PointerEvent) {
      if (pointer?.id === e.pointerId) pointer = null;
    }
    row.addEventListener("lostpointercapture", release, options);
    row.addEventListener("pointerup", release, options);
    row.addEventListener("pointercancel", release, options);
    return () => {
      abort.abort();
      resize.disconnect();
      visibility.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [direction]);
  return (
    <div
      className="project-flow-row"
      ref={lane}
      onClickCapture={(e) => {
        if (dragged.current && e.detail > 0) e.stopPropagation();
      }}
    >
      {children}
    </div>
  );
}
