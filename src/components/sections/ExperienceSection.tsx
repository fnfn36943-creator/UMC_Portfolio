import { useLayoutEffect, useRef, type RefObject } from "react";
import { useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { career, awards, education } from "../../data/career";

function TimelineProgress({
  section,
}: {
  section: RefObject<HTMLElement | null>;
}) {
  const line = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start end", "center center"],
  });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);
  function update(value: number) {
    if (line.current) line.current.style.transform = `scaleY(${value})`;
  }
  useLayoutEffect(() => update(scaleY.get()), [scaleY]);
  useMotionValueEvent(scaleY, "change", update);
  return <div ref={line} aria-hidden="true" className="progress" />;
}

export default function ExperienceSection() {
  const section = useRef<HTMLElement>(null);
  return (
    <section className="section-screen" id="experience" ref={section}>
      <h2 className="mb-4">Experience</h2>
      <p className="text-center mb-14">{education}</p>
      <div className="experience-grid">
        <div className="timeline">
          <TimelineProgress section={section} />
          <ol>
            {career.map((item) => (
              <li key={item.id}>
                <small>{item.period}</small>
                <h3>
                  {item.organization} · {item.role}
                </h3>
                <p>{item.summary}</p>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <h3 className="subhead">Awards</h3>
          <ul>
            {awards.map(([event, project]) => (
              <li className="award" key={event}>
                <small>{event}</small>
                <p>{project}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="leadership liquid-glass">
        <h3>먼저 나서는 일과 함께 해내는 일</h3>
        <p>
          처음에는 책임을 져야 하는 자리에 서 보고 싶어 팀장에 도전했습니다.
          그다음부터는 다들 망설이는 순간에 제가 먼저 손을 들곤 했습니다.
        </p>
        <p>
          처음 팀장을 맡았을 때는 팀원이 마치지 못한 일을 혼자 떠안아 버거웠던
          적도 있습니다. 요즘은 각자가 막힌 부분을 더 일찍 이야기할 수 있는 팀을
          어떻게 만들지 고민합니다.
        </p>
      </div>
    </section>
  );
}
