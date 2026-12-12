import { useLayoutEffect, useRef } from "react";
import type { ReducedMotionPreference } from "../../types/portfolio";
import { attachGenie } from "./genie";

const options = [
  ["system", "시스템 설정 따르기"],
  ["reduce", "모션 줄이기"],
  ["no-preference", "모션 허용"],
] as const;

export default function MotionSettings({
  preference,
  setPreference,
  reduced,
}: {
  preference: ReducedMotionPreference;
  setPreference: (value: ReducedMotionPreference) => void;
  reduced: boolean;
}) {
  const panel = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  useLayoutEffect(() => {
    if (!reduced) return attachGenie(panel.current!, trigger.current!);
  }, [reduced]);
  return (
    <div className="motion-settings">
      <button
        ref={trigger}
        type="button"
        className="liquid-glass grid size-12 place-items-center rounded-full"
        popoverTarget="motion-panel"
        aria-label="모션 설정"
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 22 22"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M2 5h18" />
          <path d="M2 11h18" />
          <path d="M2 17h18" />
        </svg>
      </button>
      <div
        ref={panel}
        id="motion-panel"
        role="region"
        aria-label="모션 설정"
        popover="auto"
        className="motion-panel liquid-glass"
      >
        <fieldset>
          <legend className="mb-2 px-3 font-semibold">Motion</legend>
          {options.map(([value, label]) => (
            <label
              key={value}
              className="flex min-h-11 cursor-pointer items-center gap-3 rounded-xl px-3 text-sm hover:bg-white/10 has-checked:bg-white/10"
            >
              <input
                type="radio"
                name="motion"
                value={value}
                checked={preference === value}
                onChange={() => setPreference(value)}
                className="size-4 accent-sky-300"
              />
              {label}
            </label>
          ))}
        </fieldset>
      </div>
    </div>
  );
}
