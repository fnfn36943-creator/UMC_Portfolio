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
      <svg
        aria-hidden="true"
        viewBox="0 0 28 56"
        fill="none"
        stroke="url(#scroll-light)"
        strokeWidth="1.8"
        strokeLinecap="round"
      >
        <defs>
          <linearGradient
            id="scroll-light"
            gradientUnits="userSpaceOnUse"
            x1="14"
            y1="2"
            x2="14"
            y2="50"
          >
            <stop stopColor="#b4ceff" stopOpacity=".45" />
            <stop offset=".7" stopColor="#9dddff" />
            <stop offset="1" stopColor="#f4fbff" />
          </linearGradient>
        </defs>
        <path pathLength="1" d="M14 2 V50" />
        <g className="scroll-wings">
          <path pathLength="1" d="M14 50 Q8.5 46 4 40" />
          <path pathLength="1" d="M14 50 Q19.5 46 24 40" />
        </g>
      </svg>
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
          <ProjectCard project={featured} notify={notify} loading="eager" />
        </div>
      )}
      <ScrollCue />
    </section>
  );
}
