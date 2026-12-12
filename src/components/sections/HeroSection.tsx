import { useEffect, useState } from "react";
import { projects } from "../../data/projects";
import { ProjectCard } from "./ProjectsSection";

function ScrollCue() {
  const [visible, setVisible] = useState(() => window.scrollY <= 4);

  useEffect(() => {
    const update = () => setVisible(window.scrollY <= 4);
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <a
      href="#about"
      aria-label="Scroll — About으로 이동"
      className="scroll-cue"
      inert={!visible}
    >
      SCROLL
      <span aria-hidden="true" />
    </a>
  );
}

export default function HeroSection({ notify }: { notify: () => void }) {
  const featured = projects.find((project) => project.featured);
  return (
    <section className="hero">
      <h1>
        INTERACTIVE
        <br />
        <span>DEV</span>
      </h1>
      {featured && (
        <div className="max-w-md mt-10">
          <ProjectCard project={featured} notify={notify} />
        </div>
      )}
      <ScrollCue />
    </section>
  );
}
