import type { Project } from "../types/portfolio";
export const projects: Project[] = [
  {
    id: "snack",
    categories: ["Web", "AI"],
    featured: true,
    period: "2026.09 — 2026.11",
    title: "한입지식",
    subtitle: "SnackKnowledge",
    tagline:
      "일상의 궁금증을 짧은 지식 카드로 읽고, AI에게 질문하거나 퀴즈를 풀며 이해한 내용을 확인하는 웹 앱입니다.",
    contribution:
      "기획부터 구현까지 혼자 맡아 처음으로 생성형 AI API를 사용했습니다.",
    challenge:
      "제가 의도한 대로 카드가 만들어질지 걱정했는데, 결과가 기대보다 좋아 놀랐습니다.",
    learning:
      "원하는 결과를 얻으려면 어떻게 요청하느냐가 중요하다는 걸 실감했고, 프롬프트 엔지니어링을 다시 공부하기 시작했습니다.",
    techStack: ["React", "Spring Boot", "MySQL", "OpenAI API"],
    links: { github: "https://github.com/programingA/SnackKnowledge" },
  },
  {
    id: "cinema",
    categories: ["Web"],
    title: "Cinema Memory",
    tagline: "개인의 추억을 영화처럼 기록하고 다시 감상하는 웹 서비스",
    techStack: ["Next.js", "TypeScript", "Spring Boot", "MySQL", "Redis"],
    links: { github: "https://github.com/programingA/Cinema-Memory" },
  },
  {
    id: "space",
    categories: ["Web"],
    title: "Memory Space",
    tagline: "기억을 장소와 연결해 기록하는 웹 서비스",
    techStack: ["React", "Java", "SQL"],
    links: { github: "https://github.com/programingA/Memory-Space-Project" },
  },
  {
    id: "car",
    categories: ["AI", "Hardware"],
    title: "Autonomous Driving Mini Car",
    tagline: "Jetson과 Arduino를 이용해 자율주행하는 미니카",
    techStack: ["Python", "YOLOv8", "OpenCV", "Arduino"],
    links: { github: "https://github.com/programingA/IoT_automatic_driving" },
  },
  {
    id: "stock",
    categories: ["Web", "AI"],
    title: "AI STOCK",
    tagline: "개인별 투자 의사결정을 돕는 AI 기반 웹 서비스",
    techStack: ["Next.js", "TypeScript", "Spring Boot", "Redis", "AWS"],
    links: { github: "https://github.com/Stock-Project-DMU" },
  },
  {
    id: "wearable",
    categories: ["AI", "Hardware"],
    title: "Smart Wearable",
    period: "2025",
    tagline: "시각장애인을 위한 웨어러블 시스템을 혼자 설계하고 개발했습니다.",
    techStack: ["C", "Python", "YOLO", "LiDAR"],
    links: {},
  },
  {
    id: "drone",
    categories: ["Web", "Hardware"],
    title: "Drone Monitoring",
    period: "2026",
    tagline:
      "공사 현장의 위험을 드론으로 탐지하고 웹에서 현장과 드론 상태를 실시간으로 확인하는 시스템",
    techStack: [],
    links: {},
  },
  {
    id: "once",
    categories: ["Application"],
    title: "한번만",
    tagline: "자취생이 물건을 사기 전 이웃에게 빌려 사용해 볼 수 있는 서비스",
    techStack: [],
    links: {},
  },
  {
    id: "passro",
    categories: ["Web", "Application"],
    title: "Passro",
    tagline:
      "대학생의 통학 동선을 활용한 배달 서비스에서 웹 개발을 맡았습니다.",
    techStack: [],
    links: {},
  },
  {
    id: "meme",
    categories: ["Application"],
    title: "밈학당",
    period: "2026.05.09",
    tagline: "SOMKATHON에서 PM으로 참가해 기획하고 발표한 프로젝트",
    techStack: [],
    links: {},
  },
];
