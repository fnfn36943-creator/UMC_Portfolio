import { motion } from "motion/react";
import { useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import ProjectFlowRow from "./ProjectFlowRow";
import ProjectDialog from "./ProjectDialog";
import type { Project, ProjectCategory } from "../../types/portfolio";
import { projects } from "../../data/projects";

const phone = matchMedia("(max-width: 640px)");
const desktop = matchMedia("(min-width: 960px)");
function subscribe(refresh: () => void) {
  const controller = new AbortController();
  for (const media of [phone, desktop]) {
    media.addEventListener("change", refresh, { signal: controller.signal });
  }
  return () => controller.abort();
}
function pageSize() {
  return phone.matches ? 3 : desktop.matches ? 6 : 4;
}

const featured = projects.find((project) => project.featured);
const others = projects.filter((p) => p !== featured);
const ordered = featured ? [featured, ...others] : projects;

type Filter = "All" | ProjectCategory;
const filters = (
  ["All", "Web", "AI", "Hardware", "Application"] as const
).filter(
  (field) =>
    field === "All" || projects.some((p) => p.categories.includes(field)),
);

function ProjectCard({
  lead,
  hidden,
  project,
  onOpen,
}: {
  lead: boolean;
  hidden: boolean;
  project: Project;
  onOpen: (button: HTMLButtonElement) => void;
}) {
  const [broken, setBroken] = useState(false);

  return (
    <article
      data-project={project.id}
      hidden={hidden}
      className={lead ? "liquid-glass featured" : "liquid-glass"}
    >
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
        {lead && <small>Featured Project</small>}
        <h3>
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={(event) => onOpen(event.currentTarget)}
          >
            <span>{project.title}</span>
            <span className="project-plus" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 16 16">
                <path
                  d="M8 2v12M2 8h12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </button>
        </h3>

        <p>{project.tagline}</p>
      </div>
    </article>
  );
}
export default function ProjectsSection({ reduced }: { reduced: boolean }) {
  const [filter, setFilter] = useState<Filter>("All");
  const [paused, setPaused] = useState(false);
  const flowing = !reduced && filter === "All" && ordered.length >= 10;
  const split = Math.ceil(ordered.length / 2);
  const visible =
    filter === "All"
      ? ordered
      : ordered.filter((p) => p.categories.includes(filter));
  const size = useSyncExternalStore(subscribe, pageSize);
  const [anchor, setAnchor] = useState(0);
  const page = Math.floor(anchor / size);
  const pages = Math.ceil(visible.length / size);
  const results = reduced
    ? visible.slice(page * size, (page + 1) * size)
    : visible;
  const grid = useRef<HTMLDivElement>(null);
  const previous = useRef(new Map<string, DOMRect>());

  function selectResults(next: Filter, nextPage = 0) {
    if (next === filter && nextPage === page) return;
    if (!reduced && !flowing) {
      for (const card of grid.current!.querySelectorAll<HTMLElement>(
        "article",
      )) {
        const rect = card.getBoundingClientRect();
        if (!card.hidden && rect.bottom > 0 && rect.top < innerHeight)
          previous.current.set(card.dataset.project!, rect);
      }
    }
    setAnchor(nextPage * size);
    setFilter(next);
  }

  useLayoutEffect(() => {
    const positions = previous.current;
    if (!positions.size) return;
    if (reduced || flowing) {
      positions.clear();
      return;
    }
    const animations: Animation[] = [];
    const cards = grid.current!.querySelectorAll<HTMLElement>("article");
    for (const card of cards) {
      const rect = card.getBoundingClientRect();
      if (card.hidden || rect.top >= innerHeight || rect.bottom <= 0) continue;
      const from = positions.get(card.dataset.project!);
      const start = from
        ? { translate: `${from.left - rect.left}px ${from.top - rect.top}px` }
        : { opacity: 0, translate: "0 18px" };
      animations.push(
        card.animate([start, { translate: "0 0", opacity: 1 }], {
          duration: 400,
          easing: "cubic-bezier(.22,1,.36,1)",
        }),
      );
    }
    positions.clear();
    return () => animations.forEach((animation) => animation.cancel());
  }, [filter, page, reduced, flowing]);

  const [selection, setSelection] = useState<{
    project: Project;
    trigger: HTMLButtonElement;
  } | null>(null);
  function renderCard(project: Project) {
    return (
      <ProjectCard
        key={project.id}
        hidden={!results.includes(project)}
        lead={reduced && filter === "All" && project === featured}
        project={project}
        onOpen={(trigger) => {
          if (reduced) setAnchor(visible.indexOf(project));
          setSelection({ project, trigger });
        }}
      />
    );
  }
  return (
    ordered.length > 0 && (
      <section
        className="section-screen"
        id="projects"
        data-layout={reduced ? "pages" : "flow"}
      >
        <h2>Projects</h2>
        <div
          className="project-filters"
          role="group"
          aria-label="프로젝트 분야"
        >
          {filters.map((field) => (
            <button
              type="button"
              key={field}
              aria-pressed={field === filter}
              aria-controls="project-results"
              onClick={() => selectResults(field)}
            >
              {field === filter && reduced && <span aria-hidden="true" />}
              {field === filter && !reduced && (
                <motion.span
                  aria-hidden="true"
                  layoutId="project-filter"
                  transition={{ type: "spring", stiffness: 420, damping: 35 }}
                />
              )}
              {field}
            </button>
          ))}
        </div>
        <span className="sr-only" role="status">
          {filter} 프로젝트 {visible.length}개
        </span>
        <div
          className={flowing ? "project-grid project-flow" : "project-grid"}
          id="project-results"
          ref={grid}
        >
          {flowing ? (
            <>
              <ProjectFlowRow direction={-1} paused={paused || !!selection}>
                {ordered.slice(0, split).map(renderCard)}
              </ProjectFlowRow>
              <ProjectFlowRow direction={1} paused={paused || !!selection}>
                {ordered.slice(split).map(renderCard)}
              </ProjectFlowRow>
              <button
                type="button"
                className="flow-control"
                aria-label={
                  paused
                    ? "프로젝트 자동 이동 재생"
                    : "프로젝트 자동 이동 일시정지"
                }
                onClick={() => setPaused(!paused)}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path
                    d={
                      paused
                        ? "M5 3L15 9L5 15Z"
                        : "M4 3h3.5v12H4zM10.5 3H14v12h-3.5z"
                    }
                  />
                </svg>
              </button>
            </>
          ) : (
            ordered.map(renderCard)
          )}
        </div>
        {reduced && pages > 1 && (
          <div className="project-pages">
            <button
              type="button"
              aria-label="이전 프로젝트 페이지"
              disabled={page === 0}
              onClick={() => selectResults(filter, page - 1)}
            >
              ‹
            </button>
            <span role="status">
              {String(page + 1).padStart(2, "0")} /{" "}
              {String(pages).padStart(2, "0")}
            </span>
            <button
              type="button"
              aria-label="다음 프로젝트 페이지"
              disabled={page === pages - 1}
              onClick={() => selectResults(filter, page + 1)}
            >
              ›
            </button>
          </div>
        )}
        {selection && (
          <ProjectDialog
            {...selection}
            number={ordered.indexOf(selection.project) + 1}
            reduced={reduced}
            onDismiss={() => setSelection(null)}
          />
        )}
      </section>
    )
  );
}
