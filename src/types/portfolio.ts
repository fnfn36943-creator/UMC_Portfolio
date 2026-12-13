export type ProjectCategory = "Web" | "AI" | "Hardware" | "Application";
export type Project = {
  id: string;
  title: string;
  categories: ProjectCategory[];
  subtitle?: string;
  tagline: string;
  period?: string;
  team?: string;
  contribution?: string;
  challenge?: string;
  learning?: string;
  techStack: string[];
  thumbnailUrl?: string;
  thumbnailAlt?: string;
  featured?: boolean;
  links: { demo?: string; github?: string };
};
export type CareerItem = {
  id: string;
  period: string;
  role: string;
  organization: string;
  summary: string;
};
export type SkillGroup = {
  category: string;
  skills: string[];
};
export type ReducedMotionPreference = "system" | "reduce" | "no-preference";
export type ToastItem = {
  id: number;
  message: string;
  tone: "info" | "success" | "warning";
};
