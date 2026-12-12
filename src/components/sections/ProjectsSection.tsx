import { useState } from "react";
import type { Project } from "../../types/portfolio";
import { projects } from "../../data/projects";

const featured = projects.find((project) => project.featured);
const ordered = featured
  ? [featured, ...projects.filter((p) => p !== featured)]
  : projects;
function ProjectCard({
  project,
  notify,
}: {
  project: Project;
  notify: () => void;
}) {
  const [broken, setBroken] = useState(false);
  const url = project.links.demo || project.links.github;
  const lead = project === featured;
  return (
    <article className={lead ? "liquid-glass featured" : "liquid-glass"}>
      {project.thumbnailUrl && (
        <div className="thumb">
          {!broken && (
            <img
              src={project.thumbnailUrl}
              alt={project.thumbnailAlt ?? ""}
              loading="lazy"
              decoding="async"
              onError={() => setBroken(true)}
            />
          )}
        </div>
      )}
      <div className="project-copy">
        {lead && (
          <small>
            Featured{project.subtitle ? " · " + project.subtitle : " Project"}
          </small>
        )}
        <h3>
          {url ? (
            <a href={url} target="_blank" rel="noopener noreferrer">
              {project.title} <span aria-hidden="true">↗</span>
            </a>
          ) : (
            <button onClick={notify}>{project.title}</button>
          )}
        </h3>
        {project.period && <small>{project.period}</small>}
        <p>{project.tagline}</p>
        {project.contribution && <p>{project.contribution}</p>}
        {project.techStack.length > 0 && (
          <ul className="tags">
            {project.techStack.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}
export default function ProjectsSection({ notify }: { notify: () => void }) {
  return (
    ordered.length > 0 && (
      <section className="section-screen" id="projects">
        <h2>Projects</h2>
        <div className="project-grid">
          {ordered.map((p) => (
            <ProjectCard key={p.id} project={p} notify={notify} />
          ))}
        </div>
      </section>
    )
  );
}
