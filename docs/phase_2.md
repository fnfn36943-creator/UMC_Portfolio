# Phase 2. 환경 구축 및 뼈대 설계 명세서

| 항목 | 내용 |
| :--- | :--- |
| **문서 버전** | v2.1 |
| **목표** | Vite + React + TypeScript 엄격 환경 정비, Tailwind CSS v4 플러그인 연결, `useLocalStorage` 자가 복구 훅 및 단계별 빌드 경계 구축 |

---

## 1. 실행 환경 및 빌드 설정 기준 (`R02`, `R03`)

* **런타임:** 로컬과 Vercel 빌드에 Node.js `24.x` LTS를 사용한다. `package.json`의 `engines.node`도 `24.x`로 지정한다. [Vercel 런타임 변경 공지](https://vercel.com/changelog/node-js-20-is-being-deprecated)
* **최초 환경 구축:** 기존 `docs/`가 있는 저장소 루트에 Vite React TypeScript 프로젝트의 소스와 설정을 구성한다. `package.json`에 의존성과 `dev`, `lint`, `build`, `preview` 스크립트를 정의한 뒤 `npm install`로 `package-lock.json`을 생성하고 두 파일을 커밋한다. 이후 새 체크아웃에서는 `npm ci`를 사용한다. 각 단계에서 `npm run dev`로 첫 화면을 확인하고 `npm run lint`와 `npm run build`를 통과시킨다.
* **Vite 설정 (`vite.config.ts`):** `@tailwindcss/vite` 플러그인을 정식 등록해 Tailwind v4 `@theme` 및 유틸리티 클래스가 정상 컴파일되도록 연결한다.
* **CSS 진입점 통일:** `src/main.tsx`가 참조하는 `src/index.css`를 단일 스타일 진입점으로 유지해 경로 불일치를 방지한다.
* **TypeScript 엄격 검사 (`tsconfig.app.json`):** `"strict": true`와 `"verbatimModuleSyntax": true`를 준수하며, 모든 타입 전용 import는 반드시 `import type` 구문을 사용한다.

---

## 2. 디렉토리 아키텍처 (경량화 반영)

프로젝트 영역은 분야 필터와 카드 목록, 상세 모달로 나눈다. 양방향 무한 스크롤과 모션 축소용 페이지네이션은 같은 데이터와 모달을 사용한다.

```text
src/
├── assets/                 # 폰트, 정적 이미지, 프로젝트 썸네일
├── components/
│   ├── background/
│   │   ├── BackgroundLayer.tsx    # [단계별 경계] 지연 로딩·에러 경계·정적 CSS 폴백 캡슐화
│   │   └── LiquidWaveCanvas.tsx   # [독립 레이어] 커스텀 GLSL 셰이더 3D 리퀴드 웨이브 배경
│   ├── common/
│   │   ├── Preloader.tsx          # 전용 초기 로딩 페이지 (스켈레톤 미사용, 최대 2.5초 가드)
│   │   ├── GlassCard.tsx          # 무경계 고투명 리퀴드 글래스 컨테이너 공용 컴포넌트
│   │   ├── FloatingNav.tsx        # 상단 중앙 섹션 탐색
│   │   ├── MotionSettings.tsx     # 오른쪽 하단 고정 버튼과 모션 선택 패널
│   │   └── Toast.tsx              # 하단 중앙 플로팅 알림 토스트 (aria-live="polite")
│   └── sections/
│       ├── HeroSection.tsx        # 이름, 역할, 한 줄 소개, 스크롤 안내
│       ├── AboutSection.tsx       # 자기소개와 여섯 키워드
│       ├── PhilosophySection.tsx  # 개발 철학
│       ├── ExperienceSection.tsx  # 활동, 리더십과 수상
│       ├── SkillsSection.tsx      # 기술과 학습 분야
│       ├── BeyondSection.tsx      # 취미, 목표, My Color
│       ├── ProjectsSection.tsx    # 프로젝트 필터, 그리드와 페이지네이션
│       ├── ProjectFlowRow.tsx     # 무한 스크롤과 일시정지, 드래그 처리
│       ├── ProjectDialog.tsx      # 카드에서 확장되는 상세 모달과 공개 링크
│       ├── ProjectDialog.css      # 상세 모달과 열기 버튼 스타일
│       └── ContactSection.tsx     # 이메일 원클릭 복사(실패 폴백 포함) 및 소셜 링크
├── data/
│   ├── projects.ts                # 프로젝트 정적 데이터
│   └── career.ts                  # 경력 및 기술 스택 정적 데이터
├── hooks/
│   ├── useLocalStorage.ts         # 참조 안정화 및 타입 검증·자가 복구 제네릭 훅
│   └── useReducedMotionPref.ts    # 사용자 저장값과 OS 설정 우선순위 결합 훅
├── types/
│   └── portfolio.ts               # 전역 데이터 모델 및 상태 타입 정의
├── index.css                      # Tailwind v4 @theme 및 .liquid-glass 유틸리티 정의
├── App.tsx
└── main.tsx
```

---

## 3. 전역 데이터 및 상태 계약 (`R03`, `R04`)

### 3.1 정적 도메인 타입 (`src/types/portfolio.ts`)
* `Project`: `id`, `title`, `subtitle?`, `tagline`, `categories(ProjectCategory[])`, `period?`, `team?`, `techStack`, `thumbnailUrl?`, `thumbnailAlt?`, `contribution?`, `challenge?`, `learning?`, `featured?(boolean)`, `links({ demo?: string; github?: string })`
* `CareerItem`: `id`, `period`, `role`, `organization`, `summary`
* `SkillGroup`: `category(string)`, `skills(string[])`
* `ReducedMotionPreference`: `"system" | "reduce" | "no-preference"`
* `ToastItem`: `id(number)`, `message(string)`, `tone("info" | "success" | "warning")`

### 3.2 `localStorage` 단일 관리 키 및 검증 계약 (`R04`)

| Key | 허용 타입 및 값 | 기본값 | 복원 및 오류 처리 정책 |
| :--- | :--- | :--- | :--- |
| `portfolio_reduced_motion` | `"system" \| "reduce" \| "no-preference"` | `"system"` | • 인라인 초기값 참조를 `useRef`로 고정해 불필요한 재실행 방지<br>• 연속 함수형 업데이트(`prev => next`) 시 최신 상태 보장<br>• 레거시 `true`는 `"reduce"`, `false`는 `"no-preference"`로 변환하고, 손상된 JSON·허용 외 값은 `"system"`으로 복구해 저장 가능한 경우 다시 기록<br>• 저장소 읽기·쓰기 차단 시 기본값 또는 세션 메모리 값으로 동작 유지 |

---

## 4. 단계별 독립 빌드 경계 (`R05`)

* **Phase 3 (정적 UI 단계):** `BackgroundLayer`는 `StaticLiquidBackground`만 렌더링하고 마운트 후 `onReady`를 호출한다. 이 상태에서 `npm run lint`와 `npm run build`가 독립적으로 통과해야 한다.
* **Phase 4 (인터랙션 연동 단계):** 같은 `onReady` 계약을 유지한다. `React.lazy`와 `Suspense`로 3D 배경을 로드한다. 임시 정적 배경은 로딩 중의 표시를 맡고, 3D 렌더가 실패하면 확정된 정적 폴백이 `onReady`를 호출한다. 실패 유형별 처리는 [Phase 4](phase_4.md)를 따른다.
