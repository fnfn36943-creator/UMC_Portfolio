import type { CareerItem, SkillGroup } from "../types/portfolio";
export const education = "동양미래대학교 컴퓨터소프트웨어공학과";
export const career: CareerItem[] = [
  {
    id: "mit",
    period: "2025.01 — 2025.12",
    organization: "MIT 동아리",
    role: "회장",
    summary:
      "한 해 동안 동아리 회장을 맡았습니다. 동양 EXPO에서는 스마트 웨어러블 프로젝트를 혼자 마무리해 장려상을 받았습니다.",
  },
  {
    id: "web",
    period: "2026.03 — 2026.08",
    organization: "UMC 10th",
    role: "Web",
    summary:
      "다른 학교의 기획자, 디자이너, 백엔드 개발자와 대학생 통학 동선을 활용한 배달 서비스 Passro를 개발했습니다. 웹 팀장으로 프론트엔드 설계와 구현을 맡았습니다.",
  },
  {
    id: "som",
    period: "2026.05.09",
    organization: "SOMKATHON",
    role: "PM",
    summary: "PM으로 밈학당 프로젝트를 총괄하고 기획과 발표를 맡았습니다.",
  },
  {
    id: "mobile",
    period: "2026.08 — 현재",
    organization: "UMC 11th",
    role: "PE Mobile Part 챌린저",
    summary:
      "PE Mobile Part에 챌린저로 참여해 Flutter와 Dart를 공부하고 있습니다.",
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
