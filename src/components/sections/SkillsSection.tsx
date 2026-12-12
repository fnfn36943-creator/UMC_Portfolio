import { skills } from "../../data/career";
export default function SkillsSection() {
  return (
    <section className="section-screen" id="skills">
      <h2>Skills</h2>
      <div className="skills-list">
        {skills.map((group) => (
          <div key={group.category}>
            <h3>{group.category}</h3>
            <ul className="tags">
              {group.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
