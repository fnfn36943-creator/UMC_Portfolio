import { useState } from "react";
import type { Project } from "../../types/portfolio";
import { projects } from "../../data/projects";
import GlassCard from "../common/GlassCard";
export function ProjectCard({
  project,
  notify,
  loading = "lazy",
}: {
  project: Project;
  notify: () => void;
  loading?: "lazy" | "eager";
}) {
  const [broken, setBroken] = useState(false);
  const url = project.links.demo || project.links.github;
  const content = (
    <>
      <div className="thumb">
        {!broken && project.thumbnailUrl && (
          <img
            src={project.thumbnailUrl}
            alt={project.thumbnailAlt}
            loading={loading}
            decoding="async"
            onError={() => setBroken(true)}
          />
        )}
      </div>
      <div className="p-6">
        <strong className="text-xl">
          {project.title} {url && "↗"}
        </strong>
        <p>{project.tagline}</p>
        <small>
          {project.period} · {project.techStack.join(" / ")}
        </small>
      </div>
    </>
  );
  return (
    <GlassCard>
      {url ? (
        <a
          className="block"
          href={url}
          target="_blank"
          rel="noopener noreferrer"
        >
          {content}
        </a>
      ) : (
        <button className="w-full text-left" onClick={notify}>
          {content}
        </button>
      )}
    </GlassCard>
  );
}
export default function ProjectsSection({ notify }: { notify: () => void }) {
  return (
    projects.length > 0 && (
      <section id="projects">
        <h2>Projects</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} notify={notify} />
          ))}
        </div>
      </section>
    )
  );
}
