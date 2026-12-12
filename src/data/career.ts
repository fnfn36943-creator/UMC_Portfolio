import type { CareerItem, SkillGroup } from "../types/portfolio";
export const education = "동양미래대학교 컴퓨터소프트웨어공학과";
export const career: CareerItem[] = [
  {
    id: "mit",
    period: "2025.01 — 2025.12",
    organization: "MIT 동아리",
    role: "회장",
    summary: "한 해 동안 동아리 회장을 맡았습니다.",
  },
  {
    id: "web",
    period: "2026.03 — 2026.08",
    organization: "UMC 10th",
    role: "Web",
    summary:
      "다른 학교의 기획자, 디자이너, 백엔드 개발자와 대학생 통학 동선을 활용한 배달 서비스 Passro를 개발했습니다.",
  },
  {
    id: "som",
    period: "2026.05.09",
    organization: "SOMKATHON",
    role: "PM",
    summary: "밈학당을 기획하고 발표했습니다.",
  },
  {
    id: "mobile",
    period: "11th",
    organization: "UMC",
    role: "Mobile 지원",
    summary:
      "첫 모바일 팀 프로젝트에 도전하고 싶어 Flutter와 Dart를 공부하고 있습니다.",
  },
];
export const awards = [
  ["2025 Dongyang EXPO · 장려상", "시각장애인을 위한 스마트 웨어러블"],
  ["2026 Dongyang EXPO · 장려상", "공사 현장 위험 감지 드론 모니터링 시스템"],
  [
    "MEDILUX × Piece × UMC 하프 해커톤 · 최우수상",
    "자취생을 위한 물품 공유 서비스 ‘한번만’",
  ],
];
export const contact: { email?: string; github?: string; blog?: string } = {
  email: "fnfn36943@gmail.com",
  github: "https://github.com/programingA",
};
export const skills: SkillGroup[] = [
  {
    category: "Frontend",
    skills: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js"],
  },
  { category: "Backend & Data", skills: ["Java", "Spring Boot", "MySQL"] },
  {
    category: "AI & Embedded",
    skills: ["OpenAI API", "Python", "YOLO", "C", "LiDAR"],
  },
  {
    category: "Learning",
    skills: ["AI", "Harness Engineering", "Flutter", "Dart"],
  },
];
