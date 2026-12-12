import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { career, introduction, skills } from "../../data/career";
import GlassCard from "../common/GlassCard";
export default function AboutSection() {
  const section = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start end", "center center"],
  });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return (
    <section
      ref={section}
      id="about"
      tabIndex={-1}
      className="max-w-2xl mx-auto text-center"
    >
      <h2>About & Skills</h2>
      {introduction && <p>{introduction}</p>}
      {career.length > 0 && (
        <div className="timeline">
          <motion.div
            aria-hidden="true"
            className="progress"
            style={{ scaleY }}
          />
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
      )}
      <GlassCard>
        <div className="p-8 sm:p-12">
          <h3 className="text-xl font-semibold">이 사이트에 사용한 기술</h3>
          {skills.map((group) => (
            <div className="mt-8" key={group.category}>
              <p className="font-mono text-sm mb-3">{group.category}</p>
              <div className="flex flex-wrap justify-center gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full px-4 py-2 bg-white/10 text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </GlassCard>
    </section>
  );
}
