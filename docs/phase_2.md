# Phase 2. 환경 구축 및 뼈대 설계 명세서

| 항목 | 내용 |
| :--- | :--- |
| **문서 버전** | v2.0 (환경 정합성 `R02`~`R05` 및 단일 스토리지 키 확정 반영) |
| **목표** | Vite + React + TypeScript 엄격 환경 정비, Tailwind CSS v4 플러그인 연결, `useLocalStorage` 자가 복구 훅 및 단계별 빌드 경계 구축 |

---

## 1. 실행 환경 및 빌드 설정 기준 (`R02`, `R03`)

* **런타임 및 패키지 명령:** Node.js `v20 LTS` 이상 환경에서 기존 워크스페이스 기준 `npm ci`로 의존성을 고정 설치하며, `npm run dev`(개발), `npm run lint`(정적 분석), `npm run build`(프로덕션 번들)가 각 단계마다 독립적으로 통과해야 한다.
* **Vite 설정 (`vite.config.ts`):** `@tailwindcss/vite` 플러그인을 정식 등록해 Tailwind v4 `@theme` 및 유틸리티 클래스가 정상 컴파일되도록 연결한다.
* **CSS 진입점 통일:** `src/main.tsx`가 참조하는 `src/index.css`를 단일 스타일 진입점으로 유지해 경로 불일치를 방지한다.
* **TypeScript 엄격 검사 (`tsconfig.app.json`):** `"strict": true`와 `"verbatimModuleSyntax": true`를 준수하며, 모든 타입 전용 import는 반드시 `import type` 구문을 사용한다.

---

## 2. 디렉토리 아키텍처 (경량화 반영)

북마크·필터·모달 관련 파일을 제거하고 로딩 페이지, 배경 레이어 경계, 토스트 알림 중심으로 구조를 단순화한다.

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
│   │   ├── FloatingNav.tsx        # 슬림 상단 중앙 플로팅 네비게이션 + 모션 축소 토글
│   │   └── Toast.tsx              # 하단 중앙 플로팅 알림 토스트 (aria-live="polite")
│   └── sections/
│       ├── HeroSection.tsx        # 중앙 대형 타이틀 + 플로팅 대표 프로젝트 카드
│       ├── AboutSection.tsx       # 스크롤 연동 경력 타임라인 + 기술 스택
│       ├── ProjectsSection.tsx    # 무경계 글래스 프로젝트 그리드 (외부 링크 / 토스트 안내)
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
* `Project`: `id`, `title`, `tagline`, `period`, `techStack`, `thumbnailUrl`, `thumbnailAlt`, `featured?(boolean)`, `links({ demo?: string; github?: string })`
* `CareerItem`: `id`, `period`, `role`, `organization`, `summary`
* `SkillGroup`: `category("Core" | "Interaction & 3D" | "Tools & Workflow")`, `skills(string[])`
* `ReducedMotionPreference`: `"system" | "reduce" | "no-preference"`
* `ToastItem`: `id(number)`, `message(string)`, `tone("info" | "success" | "warning")`

### 3.2 `localStorage` 단일 관리 키 및 검증 계약 (`R04`)

| Key | 허용 타입 및 값 | 기본값 | 복원 및 오류 처리 정책 |
| :--- | :--- | :--- | :--- |
| `portfolio_reduced_motion` | `"system" \| "reduce" \| "no-preference"` | `"system"` | • 인라인 초기값 참조를 `useRef`로 고정해 불필요한 재실행 방지<br>• 연속 함수형 업데이트(`prev => next`) 시 최신 상태를 보장<br>• 레거시 `boolean` 값은 대응 문자열로 마이그레이션하고, 손상된 JSON·허용 외 값은 `"system"`으로 자가 복구<br>• 스토리지 쓰기 차단(시크릿 모드 등) 시 예외를 삼키고 세션 메모리 상태로 동작 유지 |

---

## 4. 단계별 독립 빌드 경계 (`R05`)

* **Phase 3 (정적 UI 단계):** `BackgroundLayer`는 CSS 정적 리퀴드 배경(`StaticLiquidBackground`)만 렌더링하며, 이 상태에서 `npm run lint`와 `npm run build`가 독립적으로 통과해야 한다.
* **Phase 4 (인터랙션 연동 단계):** `BackgroundLayer` 내부에 `React.lazy` 기반 `LiquidWaveCanvas`, `<Suspense fallback={<StaticLiquidBackground />}>`, WebGL 오류 포착용 `ErrorBoundary`를 연결해 상위 섹션 수정 없이 3D 배경을 활성화한다.