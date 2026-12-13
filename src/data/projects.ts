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
    team: "개인 프로젝트",
    techStack: ["React", "Spring Boot", "MySQL", "OpenAI API"],
    links: {
      github: "https://github.com/programingA/SnackKnowledge",
    },
  },
  {
    id: "cinema",
    categories: ["Web"],
    title: "Cinema Memory",
    tagline: "개인의 추억을 영화처럼 기록하고 다시 감상하는 웹 서비스",
    period: "2026.03 — 2026.07",
    team: "개인 프로젝트",
    contribution:
      "이전에 만든 Memory Space를 발전시킨 개인 프로젝트입니다. 새롭게 Next.js를 도입해 서비스를 설계했습니다.",
    challenge:
      "여러 일을 병행하면서 기획에 충분한 시간을 들이지 못했습니다. 구현을 시작한 뒤에야 빠진 부분들이 보여 수정과 보완에 많은 시간을 썼습니다.",
    learning:
      "처음에 아낀 기획 시간이 구현 단계에서 더 큰 부담으로 돌아왔습니다. 코드를 작성하기 전에 무엇을 만들지 구체적으로 정하는 일이 중요하다는 걸 배웠습니다.",
    techStack: ["Next.js", "TypeScript", "Spring Boot", "MySQL", "Redis"],
    links: {
      github: "https://github.com/programingA/Cinema-Memory",
    },
  },
  {
    id: "space",
    categories: ["Web"],
    title: "Memory Space",
    tagline: "기억을 장소와 연결해 기록하는 웹 서비스",
    period: "2025.07 — 2025.12",
    team: "3명",
    contribution:
      "처음으로 팀장을 맡아 프로젝트 전반을 이끌었습니다. 기능 대부분을 직접 구현하고 팀원들의 작업에 피드백을 주었습니다.",
    challenge:
      "셋 모두 팀 프로젝트가 처음이라 서로 어떤 일을 맡을 수 있는지 충분히 파악하지 못한 채 시작했습니다. 초반에 어려움이 있었지만 팀원들이 끝까지 함께해 준 덕분에 프로젝트를 마칠 수 있었습니다.",
    learning:
      "팀장이 할 일과 기대하는 결과를 명확히 전달하고, 작업 과정에서 구체적으로 피드백할수록 결과물의 완성도를 높일 수 있다는 걸 느꼈습니다.",
    techStack: ["React", "Java", "SQL"],
    links: {
      github: "https://github.com/programingA/Memory-Space-Project",
    },
  },
  {
    id: "car",
    categories: ["AI", "Hardware"],
    title: "Autonomous Driving Mini Car",
    tagline: "Jetson과 Arduino를 이용해 자율주행하는 미니카",
    period: "2025.07 — 2025.12",
    team: "3명",
    contribution:
      "팀장으로 프로젝트를 이끌며 미니카의 자율주행 기능 구현과 AI 모델 학습을 주로 맡았습니다.",
    challenge:
      "하드웨어의 성능에 한계가 있어 원하는 기능을 모두 구현하기는 어려웠습니다. 어떤 부분에서 어느 정도까지 성능을 양보할지 결정하는 일이 가장 어려웠습니다.",
    learning:
      "하드웨어의 제약을 직접 경험하면서 제가 어떤 개발을 더 좋아하는지 돌아봤습니다. 앞으로는 소프트웨어 개발에 더 집중하고 싶다는 생각이 들었습니다.",
    techStack: ["Python", "YOLOv8", "OpenCV", "Arduino"],
    links: {
      github: "https://github.com/programingA/IoT_automatic_driving",
    },
  },
  {
    id: "stock",
    categories: ["Web", "AI"],
    title: "AI STOCK",
    tagline: "개인별 투자 의사결정을 돕는 AI 기반 웹 서비스",
    period: "2026.01 — 2026.12",
    team: "4명",
    contribution:
      "그동안 주로 팀장으로 프로젝트를 이끌다가 처음으로 팀원으로 참여했습니다.",
    challenge:
      "팀원으로 시작했지만 진행 과정에서 팀장 역할에 가까운 업무까지 맡았습니다. 원래 맡은 일과 팀을 이끄는 일을 병행하는 데 부담을 느꼈습니다.",
    learning:
      "팀원의 자리에서 보니 팀장이 방향을 정하고 역할을 나누는 방식이 프로젝트 진행에 얼마나 큰 영향을 미치는지 느낄 수 있었습니다.",
    techStack: ["Next.js", "TypeScript", "Spring Boot", "Redis", "AWS"],
    links: {
      github: "https://github.com/Stock-Project-DMU",
    },
  },
  {
    id: "wearable",
    categories: ["AI", "Hardware"],
    title: "Smart Wearable",
    period: "2025.01 — 2025.10",
    tagline: "시각장애인을 위한 웨어러블 시스템을 혼자 설계하고 개발했습니다.",
    team: "팀으로 시작해 개인으로 마무리",
    contribution:
      "처음에는 팀으로 출발했지만 중간에 팀원들이 빠지면서 남은 설계와 개발을 혼자 맡았습니다.",
    challenge:
      "혼자서도 끝까지 완성해 보기로 했습니다. 최종 심사를 통과해 16개 팀 안에 들었고, 동양미래대학교 EXPO에서 장려상을 받았습니다.",
    learning:
      "함께할 사람을 정할 때 끝까지 참여할 수 있는지 먼저 확인하는 게 중요하다는 걸 배웠습니다. 비슷한 상황이 다시 찾아와도 포기하지 않고 마무리할 수 있다는 자신감도 생겼습니다.",
    techStack: ["C", "Python", "YOLO", "LiDAR"],
    links: {},
  },
  {
    id: "drone",
    categories: ["Web", "Hardware"],
    title: "Drone Monitoring",
    period: "2026.03 — 2026.10",
    tagline:
      "공사 현장의 위험을 드론으로 탐지하고 웹에서 현장과 드론 상태를 실시간으로 확인하는 시스템",
    team: "10명",
    contribution:
      "어드바이저로 참여해 팀의 진행 상황을 살피고 피드백을 주었습니다.",
    challenge:
      "팀이 방향을 잡는 데 어려움을 겪는 모습을 보며 처음 팀장을 맡았을 때가 떠올랐습니다. 팀원들이 혼란스러워하는 부분을 짚고 논의한 내용을 정리하는 데 힘썼습니다.",
    learning:
      "다른 팀의 고민을 함께 풀어 보면서 지금까지 팀장으로 쌓은 경험이 어디까지 도움이 되는지 가늠할 수 있었습니다.",
    techStack: ["C", "Python", "YOLO", "React", "Spring Boot"],
    links: {
      github: "https://github.com/2026-DASOM-EXPO",
    },
  },
  {
    id: "once",
    categories: ["Application"],
    title: "한번만",
    tagline: "자취생이 물건을 사기 전 이웃에게 빌려 사용해 볼 수 있는 서비스",
    period: "2026.11.08",
    team: "6명 · 프론트엔드 2명, 백엔드 1명, PM 2명, 디자인 1명",
    contribution:
      "프론트엔드 개발자로 지원했다가 백엔드까지 맡아 풀스택으로 개발했습니다.",
    challenge:
      "팀 프로젝트가 처음인 동료들과 함께하면서 각자 어떤 일을 맡으면 좋을지 정리하고 작업을 요청하는 역할도 맡았습니다.",
    learning:
      "동료에게 배우고 싶어 참여했는데 제가 먼저 설명하고 이끄는 일이 많았습니다. 다음에는 저보다 경험이 많은 개발자와 함께 일하며 그분의 개발 방식을 가까이서 배우고 싶습니다.",
    techStack: ["React", "Spring Boot", "Figma"],
    links: {
      github: "https://github.com/MEDILUXx-xUMC",
    },
  },
  {
    id: "passro",
    categories: ["Web", "Application"],
    title: "Passro",
    tagline:
      "대학생의 통학 동선을 활용한 배달 서비스에서 웹 개발을 맡았습니다.",
    period: "2026.06 — 2026.08",
    team: "12명 · 프론트엔드 5명, 백엔드 5명, PM 1명, 디자인 1명",
    contribution:
      "웹 팀장으로 프론트엔드 화면 대부분을 설계하고 구현했습니다. 사용자가 서비스를 이용하는 과정이 자연스럽게 이어지는지에 특히 신경 썼습니다.",
    challenge:
      "제가 익숙하게 쓰던 구현 방식이 프로젝트에 도입한 최신 방식과 충돌했습니다. 달라진 점을 다시 공부한 뒤 새 방식에 맞춰 코드를 수정했습니다.",
    learning:
      "익숙한 방식도 시간이 지나면 달라질 수 있다는 걸 실감했습니다. 개발 공부에는 끝이 없다는 생각이 들었습니다.",
    techStack: ["React", "Spring Boot"],
    links: {
      github: "https://github.com/UMC-Passro",
    },
  },
  {
    id: "meme",
    categories: ["Application"],
    title: "밈학당",
    period: "2026.05.09",
    tagline: "SOMKATHON에서 PM으로 참가해 기획하고 발표한 프로젝트",
    team: "5명 · PM 1명, 개발자 2명, 디자인 2명",
    contribution:
      "PM으로 기획과 발표를 총괄했습니다. 먼저 프로젝트의 기본 틀을 만들고 개발자, 디자이너와 함께 세부 내용을 다듬었습니다.",
    challenge:
      "아이디어 해커톤이었지만 실제 서비스를 어떻게 구현할지도 설계해야 했습니다. 팀원들에게 작업 과정을 하나씩 설명하면서 기획 문서까지 작성하는 일이 가장 어려웠습니다.",
    learning:
      "전체 과정을 이끌어 보니 다음에는 팀원으로 참여해 하나의 역할에 집중하고, 다른 사람이 팀을 이끄는 방식도 경험해 보고 싶어졌습니다.",
    techStack: ["React", "MySQL", "Redis", "Spring Boot"],
    links: {},
  },
];
