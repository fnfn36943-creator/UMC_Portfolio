import { useScroll, useMotionValueEvent } from "motion/react";
import { useEffect, useRef } from "react";
import { projects } from "../../data/projects";
import { contact } from "../../data/career";
import type { ReducedMotionPreference } from "../../types/portfolio";
export default function FloatingNav({
  preference,
  setPreference,
}: {
  preference: ReducedMotionPreference;
  setPreference: (value: ReducedMotionPreference) => void;
}) {
  const nav = useRef<HTMLElement>(null);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => {
    const element = nav.current;
    if (element)
      element.classList.toggle(
        "hidden-nav",
        y > 120 &&
          y > (scrollY.getPrevious() ?? 0) &&
          !element.matches(":focus-within"),
      );
  });
  useEffect(() => {
    const element = nav.current!;
    const resize = new ResizeObserver(() =>
      document.documentElement.style.setProperty(
        "--nav-height",
        element.offsetHeight + 40 + "px",
      ),
    );
    resize.observe(element);
    return () => resize.disconnect();
  }, []);
  return (
    <nav
      onFocus={() => nav.current?.classList.remove("hidden-nav")}
      ref={nav}
      aria-label="주요 메뉴"
      className="floating liquid-glass"
    >
      <div className="flex gap-4 sm:gap-7">
        <a href="#about">About</a>
        {projects.length > 0 && <a href="#projects">Projects</a>}
        {Object.values(contact).some(Boolean) && <a href="#contact">Contact</a>}
      </div>
      <label className="motion-picker">
        <svg
          width="18"
          height="18"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M2 9v2m4-6v10m4-13v16m4-12v8m4-5v2" />
        </svg>
        <select
          aria-label="모션"
          value={preference}
          onChange={(e) =>
            setPreference(e.target.value as ReducedMotionPreference)
          }
        >
          <option value="system">시스템 설정 따르기</option>
          <option value="reduce">모션 줄이기</option>
          <option value="no-preference">모션 허용</option>
        </select>
        <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
          <path
            d="m2 4 4 4 4-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      </label>
    </nav>
  );
}
