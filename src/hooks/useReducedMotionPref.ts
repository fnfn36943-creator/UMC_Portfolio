import { useSyncExternalStore } from "react";
import type { ReducedMotionPreference } from "../types/portfolio";
import { useLocalStorage } from "./useLocalStorage";
const media = matchMedia("(prefers-reduced-motion: reduce)");
function subscribe(refresh: () => void) {
  media.addEventListener("change", refresh);
  return () => media.removeEventListener("change", refresh);
}
function parse(value: unknown): ReducedMotionPreference {
  if (value === true || value === "reduce") return "reduce";
  if (value === false || value === "no-preference") return "no-preference";
  return "system";
}
export function useReducedMotionPref() {
  const [preference, setPreference] = useLocalStorage<ReducedMotionPreference>(
    "portfolio_reduced_motion",
    "system",
    parse,
  );
  const system = useSyncExternalStore(subscribe, () => media.matches);
  return {
    preference,
    setPreference,
    reduced: preference === "system" ? system : preference === "reduce",
  };
}
