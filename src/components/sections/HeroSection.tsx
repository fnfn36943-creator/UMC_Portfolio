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
    </section>
  );
}
