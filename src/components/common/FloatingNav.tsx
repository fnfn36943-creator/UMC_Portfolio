import { useScroll, useMotionValueEvent } from "motion/react";
import { useEffect, useRef } from "react";
import { projects } from "../../data/projects";
import { contact } from "../../data/career";
export default function FloatingNav() {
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
      <div className="flex flex-wrap justify-center gap-4 sm:gap-7">
        <a href="#about">About</a>
        <a href="#experience">Experience</a>
        <a href="#skills">Skills</a>
        {projects.length > 0 && <a href="#projects">Projects</a>}
        <a href="#beyond">Beyond</a>
        {Object.values(contact).some(Boolean) && <a href="#contact">Contact</a>}
      </div>
    </nav>
  );
}
