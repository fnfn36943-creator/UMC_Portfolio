import type { ToastItem } from "../../types/portfolio";
export default function Toast({ item }: { item: ToastItem | null }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-24 sm:bottom-8 left-1/2 -translate-x-1/2 z-50"
    >
      {item && (
        <p
          key={item.id}
          className="toast-message rounded-full bg-slate-900 px-5 py-3 whitespace-nowrap"
        >
          {item.message}
        </p>
      )}
    </div>
  );
}
