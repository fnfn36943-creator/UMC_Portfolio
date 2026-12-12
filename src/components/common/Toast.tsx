import { useLayoutEffect, useRef } from "react";
import type { ToastItem } from "../../types/portfolio";
import { animateToast } from "./genie";

export const toastLifetime = 3000;

export default function Toast({
  item,
  reduced,
}: {
  item: ToastItem | null;
  reduced: boolean;
}) {
  const message = useRef<HTMLParagraphElement>(null);
  const start = useRef(0);
  useLayoutEffect(() => {
    start.current = performance.now();
  }, [item]);
  useLayoutEffect(() => {
    if (!reduced && message.current)
      return animateToast(message.current, start.current, toastLifetime);
  }, [item, reduced]);
  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-24 sm:bottom-8 left-1/2 -translate-x-1/2 z-50"
    >
      {item && (
        <p
          ref={message}
          key={item.id}
          className="toast-message rounded-full bg-slate-900 px-5 py-3 whitespace-nowrap"
        >
          {item.message}
        </p>
      )}
    </div>
  );
}
