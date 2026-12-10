# Phase 4. 인터랙션 고도화 명세서

| 항목 | 내용 |
| :--- | :--- |
| **문서 버전** | v2.0 (커스텀 GLSL 셰이더 · 포인터 투과 · 모바일 분기 · 모션 축소 GPU 정지 `R11`~`R12` 반영) |
| **목표** | 커스텀 GLSL 셰이더 3D 리퀴드 웨이브 배경, 스크롤 명도 연동, 포인터 투과 추적, 모바일·WebGL 폴백 및 모션 축소 제어 구현 |
| **전제 조건** | Phase 3 정적 UI, 전용 로딩 페이지(`Preloader`) 및 `useReducedMotionPref` 훅 완료 |

---

## 1. 커스텀 GLSL 셰이더 3D 배경 설계 (`LiquidWaveCanvas.tsx`, `D1-B`, `D5-A`)

* **레이어 분리 및 이벤트 투과 (`R12`):**
  * 캔버스 래퍼는 `fixed inset-0 z-0 pointer-events-none aria-hidden="true"`로 고정하여 전경의 카드 클릭·텍스트 선택·스크롤을 절대 가로채지 않는다.
  * 마우스 인터랙션은 `window`의 `pointermove` 이벤트를 수신해 `[-1, 1]` 범위로 정규화하고, 프레임 루프에서 감쇠 보간(Lerp)하여 셰이더의 `uPointer` 유니폼으로 전달한다. 커서가 뷰포트 밖으로 이탈하면 중앙 기본값으로 부드럽게 복귀한다.
* **GLSL 셰이더 유니폼 계약:**
  * `uTime`: 흐르는 리퀴드 유리 리본의 파동 시간 값 (`effectiveReducedMotion === true`일 때 증가 중단)
  * `uPointer`: 정규화된 커서 좌표 (`vec2`)
  * `uScrollProgress`: 페이지 전체 스크롤 진행률(`0.0 ~ 1.0`). 프래그먼트 셰이더에서 최상단 옵시디언 블랙(`#07070B`)부터 하단부 딥 슬레이트(`#1E2433` ~ `#2A3346`) 및 시안·인디고 확산 광원으로 배경 명도를 실시간 보간한다.
  * `uResolution`: 뷰포트 해상도 비율 보정 값
* **로딩 페이지 해제 연동:** 셰이더 첫 프레임 렌더링 직후 `onReady` 콜백을 호출해 `Preloader`를 해제한다.

---

## 2. 모바일 분기 및 WebGL 폴백 정책 (`R12`, `D7-A`)

* **터치 디바이스 분기 (`D7-A`):**
  * `window.matchMedia("(pointer: coarse)")` 감지 시 `window` 포인터 추적 리스너를 등록하지 않고, `<Canvas dpr={[1, 1.5]}>` 제한 하에 자동 유영하는 저부하 GLSL 셰이더만 구동한다.
* **WebGL 실패 및 미지원 폴백:**
  * 초기 마운트 시 WebGL 컨텍스트 가용성을 확인하고, 미지원 환경이거나 `webglcontextlost`·셰이더 컴파일 오류가 발생하면 `BackgroundLayer`의 `ErrorBoundary`가 이를 포착해 즉시 `StaticLiquidBackground`(스크롤 명도 보간 CSS 그라데이션)로 전환하며 로딩 페이지를 정상 종료한다.

---

## 3. 모션 축소 우선순위 및 GPU 루프 정지 (`R11`)

* **우선순위 규칙:** 사용자 수동 저장값(`"reduce"` / `"no-preference"`)이 OS `prefers-reduced-motion` 설정보다 항상 우선하며, 저장값이 `"system"`일 때만 OS 설정을 따른다.
* **영역별 모션 축소 동작 기준:**
  1. **3D GLSL 캔버스:** `useFrame` 조기 반환에 그치지 않고 R3F `<Canvas frameloop="demand">`로 전환해 GPU 연속 렌더 루프를 완전히 정지한다. 단, 스크롤 위치에 따른 배경 명도 보간(`uScrollProgress`)은 정적 상태에서도 반영한다.
  2. **전경 UI (`MotionConfig`):** 최상단 `<MotionConfig reducedMotion={effectiveReducedMotion ? "always" : "user"}>`를 적용해 Hero 순차 등장, 스크롤 진행선 확장, 카드 호버 부상, 헤더 슬라이드 효과를 즉시 정지/단순화한다.
  3. **로딩 및 토스트 전환:** 페이드·블러 트랜지션 시간을 제거해 즉시 전환한다.

---

## 4. 전경 섹션 인터랙션 명세

* **플로팅 헤더 (`FloatingNav`):** `useScroll`과 `useMotionValueEvent`로 스크롤 방향을 감지해 아래로 스크롤 시(`120px` 초과) 상단으로 부드럽게 숨기고, 위로 스크롤하거나 헤더 내부 요소에 포커스가 있을 때 즉시 복귀한다.
* **Hero 시퀀스 (`HeroSection`):** 초기 진입 시 중앙 헤드라인의 블러가 걷히며 등장한 뒤 중앙 대표 프로젝트 카드가 순차 부상한다.
* **About 타임라인 (`AboutSection`):** `useScroll`과 `useTransform`으로 경력 타임라인 세로 진행선의 `scaleY`를 스크롤 진행률에 동기화한다.
* **Projects 카드 (`ProjectsSection`):** 무경계 글래스 카드 호버 시 미세한 상단 부상과 내부 하이라이트 강조 효과를 적용한다(Tailwind `transition-all`과 `motion` 속성 중복 금지).