import type { ReactNode } from "react";
export default function GlassCard({ children }: { children: ReactNode }) {
  return <div className="liquid-glass rounded-3xl">{children}</div>;
}
