import { useCallback, useLayoutEffect, useRef } from "react";
import type { Project } from "../../types/portfolio";
import "./ProjectDialog.css";

type Props = {
  project: Project;
  number: number;
  trigger: HTMLButtonElement;
  reduced: boolean;
  onDismiss: () => void;
};

export default function ProjectDialog({
  project,
  number,
  trigger,
  reduced,
  onDismiss,
}: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const closing = useRef(false);
  const { demo, github } = project.links;
  const sections = [
    ["Overview", project.tagline],
    ["My Role", project.contribution],
    ["Challenge", project.challenge],
    ["What I Learned", project.learning],
  ];

  const transition = useCallback(
    (entering: boolean) => {
      const sheet = panel.current!;
      const layer = dialog.current!;
      const card = trigger.closest("article")!;
      // Measure the untransformed destination even when closing mid-expansion.
      const bounds = card.getBoundingClientRect();
      const x = bounds.left - sheet.offsetLeft;
      const y = bounds.top - sheet.offsetTop;
      const transform = `translate(${x}px, ${y}px) scale(${bounds.width / sheet.offsetWidth}, ${bounds.height / sheet.offsetHeight})`;
      const duration = entering ? 480 : 340;
      const options: KeyframeAnimationOptions = {
        duration,
        easing: entering
          ? "cubic-bezier(.22,1,.36,1)"
          : "cubic-bezier(.55,0,.75,.45)",
        fill: "forwards",
      };
      const movement = sheet.animate(
        [
          {
            transform: entering ? transform : getComputedStyle(sheet).transform,
          },
          { transform: entering ? "none" : transform },
        ],
        options,
      );
      const content = sheet.firstElementChild!;
      content.animate(
        {
          opacity: entering
            ? [0, 1]
            : [Number(getComputedStyle(content).opacity), 0],
        },
        { duration: duration * 0.68, delay: entering ? 90 : 0, fill: "both" },
      );
      layer.animate(
        {
          opacity: entering
            ? [0, 1]
            : [Number(getComputedStyle(layer).opacity), 0],
        },
        {
          duration: duration * 0.55,
          delay: entering ? 0 : duration * 0.45,
          fill: "both",
        },
      );
      return movement;
    },
    [trigger],
  );

  useLayoutEffect(() => {
    const layer = dialog.current!;
    layer.showModal();
    if (!reduced) transition(true);
    return () => {
      layer.close();
      trigger.focus({ preventScroll: true });
    };
  }, [trigger, reduced, transition]);

  function dismiss() {
    if (closing.current) return;
    closing.current = true;
    if (reduced) onDismiss();
    else transition(false).onfinish = onDismiss;
  }

  return (
    <dialog
      ref={dialog}
      className="project-dialog"
      aria-labelledby="detail-title"
      onCancel={(event) => {
        event.preventDefault();
        dismiss();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) dismiss();
      }}
    >
      <div className="detail-panel" ref={panel}>
        <div className="detail-layout">
          <header>
            <small>{String(number).padStart(2, "0")} / PROJECT</small>
            <button
              type="button"
              aria-label="프로젝트 상세 닫기"
              onClick={dismiss}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                aria-hidden="true"
              >
                <path
                  d="M4 4L16 16M16 4L4 16"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </header>
          <div
            className="detail-scroll"
            tabIndex={0}
            role="region"
            aria-labelledby="detail-title"
          >
            <h3 id="detail-title">{project.title}</h3>
            {(project.subtitle || project.period) && (
              <small>
                {[project.subtitle, project.period].filter(Boolean).join(" · ")}
              </small>
            )}
            {project.team && (
              <small className="mt-1 block">팀 구성 · {project.team}</small>
            )}
            {project.techStack.length > 0 && (
              <ul className="tags">
                {project.techStack.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            )}
            {sections.map(
              ([label, text]) =>
                text && (
                  <div className="detail-block" key={label}>
                    <h4>{label}</h4>
                    <p>{text}</p>
                  </div>
                ),
            )}
            <footer>
              {demo && (
                <a href={demo} target="_blank" rel="noopener noreferrer">
                  Live Demo ↗
                </a>
              )}
              {github && (
                <a href={github} target="_blank" rel="noopener noreferrer">
                  GitHub ↗
                </a>
              )}
              {!demo && !github && (
                <small>공개된 프로젝트 링크가 없습니다.</small>
              )}
            </footer>
          </div>
        </div>
      </div>
    </dialog>
  );
}
