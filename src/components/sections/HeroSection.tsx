import { projects } from "../../data/projects";
import { ProjectCard } from "./ProjectsSection";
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
      <a className="down" href="#about" aria-label="About으로 이동">
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          stroke="currentColor"
          fill="none"
          strokeWidth="1.5"
        >
          <path d="M12 3v17m-7-7 7 7 7-7" />
        </svg>
      </a>
    </section>
  );
}
