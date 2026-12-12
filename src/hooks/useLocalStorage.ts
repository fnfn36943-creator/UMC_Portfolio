import { useState, useEffect } from "react";
export function useLocalStorage<T>(
  key: string,
  initial: T,
  parse: (raw: unknown) => T,
) {
  const [value, setValue] = useState<T>(() => {
    try {
      return parse(JSON.parse(localStorage.getItem(key) ?? "null"));
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* Storage can be disabled. React state remains available. */
    }
  }, [key, value]);
  return [value, setValue] as const;
}
