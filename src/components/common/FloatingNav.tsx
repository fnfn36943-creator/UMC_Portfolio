import { useEffect, useState } from "react";
import { projects } from "../../data/projects";
import { contact } from "../../data/career";

const links = [
  "Hero",
  "About",
  "Philosophy",
  "Experience",
  "Skills",
  ...(projects.length ? ["Projects"] : []),
  "Beyond",
  ...(Object.values(contact).some(Boolean) ? ["Contact"] : []),
].map((label) => ({ label, id: label.toLowerCase() }));

export default function FloatingNav() {
  const [current, setCurrent] = useState("hero");
  useEffect(() => {
    const sections = links.map(({ id }) => document.getElementById(id)!);
    function update() {
      const atBottom =
        scrollY + innerHeight >= document.documentElement.scrollHeight - 1;
      const active = atBottom
        ? sections.at(-1)
        : sections.findLast(
            (section) => section.getBoundingClientRect().top <= innerHeight / 2,
          );
      setCurrent(active?.id ?? "hero");
    }
    const observer = new ResizeObserver(update);
    sections.forEach((section) => observer.observe(section));
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <nav aria-label="주요 메뉴" className="section-nav" data-current={current}>
      {links.map(({ id, label }) => (
        <a
          key={id}
          href={"#" + id}
          aria-current={current === id ? "location" : undefined}
        >
          <span>{label}</span>
        </a>
      ))}
    </nav>
  );
}
