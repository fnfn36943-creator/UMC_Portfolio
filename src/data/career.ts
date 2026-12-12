import type { CareerItem, SkillGroup } from "../types/portfolio";
export const career: CareerItem[] = [];
export const introduction: string = "";
export const contact: { email?: string; github?: string; blog?: string } = {};
export const skills: SkillGroup[] = [
  { category: "Core", skills: ["React", "TypeScript", "Tailwind CSS"] },
  { category: "Interaction & 3D", skills: ["Three.js", "GLSL", "Motion"] },
  { category: "Tools & Workflow", skills: ["Vite", "Git", "Oxlint"] },
];
