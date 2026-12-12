import { useLayoutEffect, useRef } from "react";
import type { ToastItem } from "../../types/portfolio";

export const toastLifetime = 3000;

export default function Toast({
  item,
  reduced,
}: {
  item: ToastItem | null;
  reduced: boolean;
}) {
  const capsule = useRef<HTMLDivElement>(null);
  const motion = useRef<Animation | null>(null);
  const lastId = useRef<number | undefined>(undefined);

  useLayoutEffect(() => {
    const shell = capsule.current;
    const sameItem = item?.id === lastId.current;
    lastId.current = item?.id;
    // Sample the current size before cancelling, even mid-expansion or exit.
    const previous = motion.current && shell?.getBoundingClientRect();
    motion.current?.cancel();
    motion.current = null;
    if (!shell || reduced || sameItem) return;

    const { width, height } = shell.getBoundingClientRect();
    const dot = { width: "14px", height: "14px" };
    const open = { width: width + "px", height: height + "px", opacity: 1 };
    const spring = "cubic-bezier(.2,.85,.3,1.13)";
    const start: Keyframe[] = previous
      ? [
          {
            width: previous.width + "px",
            height: previous.height + "px",
            offset: 0,
            easing: spring,
          },
        ]
      : [
          { ...dot, opacity: 0, offset: 0 },
          {
            width: "38px",
            height: "26px",
            opacity: 1,
            offset: 0.04,
            easing: spring,
          },
        ];
    motion.current = shell.animate(
      [
        ...start,
        { ...open, offset: previous ? 0.11 : 0.18 },
        { ...open, offset: 0.88, easing: "cubic-bezier(.65,0,.85,.45)" },
        { ...dot, opacity: 1, offset: 0.97 },
        { ...dot, opacity: 0, offset: 1 },
      ],
      { duration: toastLifetime, fill: "forwards" },
    );
  }, [item, reduced]);

  return (
    <div
      role="status"
      aria-live="polite"
      aria-atomic="true"
      className="fixed bottom-24 sm:bottom-8 left-1/2 -translate-x-1/2 z-50 pointer-events-none"
    >
      {item && (
        <div ref={capsule} className="toast-capsule liquid-glass">
          <p key={item.id} className="toast-message">
            {item.message}
          </p>
        </div>
      )}
    </div>
  );
}
