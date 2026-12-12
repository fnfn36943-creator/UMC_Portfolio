# Phase 4. 인터랙션 고도화 명세서

| 항목 | 내용 |
| :--- | :--- |
| **문서 버전** | v2.1 |
| **목표** | 커스텀 GLSL 셰이더 3D 리퀴드 웨이브 배경, 스크롤 명도 연동, 포인터 투과 추적, 모바일·WebGL 폴백 및 모션 축소 제어 구현 |
| **전제 조건** | Phase 3 정적 UI, 전용 로딩 페이지(`Preloader`) 및 `useReducedMotionPref` 훅 완료 |

---

## 1. 커스텀 GLSL 셰이더 3D 배경 설계 (`LiquidWaveCanvas.tsx`)

* **레이어 분리 및 이벤트 투과 (`R12`):**
  * 캔버스 래퍼는 `fixed inset-0 z-0 pointer-events-none aria-hidden="true"`로 고정하여 전경의 카드 클릭·텍스트 선택·스크롤을 절대 가로채지 않는다.
  * 마우스 인터랙션은 `window`의 `pointermove` 이벤트를 수신해 `[-1, 1]` 범위로 정규화하고, 프레임 루프에서 감쇠 보간(Lerp)하여 셰이더의 `uPointer` 유니폼으로 전달한다. 커서가 뷰포트 밖으로 이탈하면 중앙 기본값으로 부드럽게 복귀한다.
* **GLSL 셰이더 유니폼 계약:**
  * `uTime`: 흐르는 리퀴드 유리 리본의 파동 시간 값 (`effectiveReducedMotion === true`일 때 증가 중단)
  * `uPointer`: 정규화된 커서 좌표 (`vec2`)
  * `uSkillsTop`: Skills의 상단 위치를 뷰포트 높이로 나눈 값이다. 셰이더에서 경계 위아래 22% 구간의 픽셀을 부드럽게 보간해 하늘색과 흰색 리본으로 전환한다.
  * `uScrollProgress`: 전체 진행률로 리본의 광량을 조절한다. 섹션별 색상은 전경 뒤에 겹쳐 실제 콘텐츠 높이와 정렬하며 CSS 폴백과 공유한다.
  * `uResolution`: 뷰포트 해상도 비율 보정 값
* **배경 준비 신호:** CSS 배경을 표시하며 3D 청크를 로드한다. 셰이더가 정상 렌더링한 첫 프레임 또는 확정된 정적 폴백의 마운트 후 `onReady`를 호출한다. 최초로 도달한 유효 신호를 사용하고, 본문 표시 시점은 [Phase 3의 로딩 계약](phase_3_ui.md)을 따른다.

---

## 2. 모바일 분기 및 WebGL 폴백 정책 (`R12`)

* **터치 디바이스 분기:**
  * `window.matchMedia("(pointer: coarse)")` 감지 시 `window` 포인터 추적 리스너를 등록하지 않고, `<Canvas dpr={[1, 1.5]}>` 제한 하에 자동 유영하는 저부하 GLSL 셰이더만 구동한다.
* **WebGL 실패 및 미지원 폴백:**
  * 초기 컨텍스트가 없거나 렌더러 생성에 실패하면 `StaticLiquidBackground`로 전환한다. `ErrorBoundary`는 자식 렌더링과 지연 청크 로딩의 예외를 처리한다.
  * 실제 캔버스의 `webglcontextlost` 이벤트와 Three.js의 `renderer.debug.onShaderError` 콜백은 `BackgroundLayer`에 실패를 직접 알린다. 셰이더 오류 확인을 빌드에서도 활성화한다. 실패 상태가 되면 해당 세션의 페이지에서 3D 레이어를 언마운트하고 스크롤 명도 보간 CSS 배경을 사용한다. 본문이 이미 표시됐다면 배경만 교체한다.

---

## 3. 모션 축소 우선순위 및 GPU 루프 정지 (`R11`)

* **우선순위 규칙:** 사용자 수동 저장값(`"reduce"` / `"no-preference"`)이 OS `prefers-reduced-motion` 설정보다 항상 우선하며, 저장값이 `"system"`일 때만 OS 설정을 따른다.
* **영역별 모션 축소 동작 기준:**
  1. **3D GLSL 캔버스:** `<Canvas frameloop="demand">`로 전환하고 `uTime` 증가와 포인터 추적을 중지한다. 스크롤·리사이즈로 유니폼 값이 직접 변경되면 `invalidate()`를 호출해 필요한 프레임만 요청한다.
  2. **전경 UI (`MotionConfig`):** `<MotionConfig reducedMotion={effectiveReducedMotion ? "always" : "never"}>`에 계산된 상태를 전달한다. 모션 축소 시 Hero 콘텐츠와 타임라인 진행선을 최종 상태로 표시하고, 카드 호버 이동을 생략하며, 헤더 표시 상태는 즉시 전환한다. 블러·불투명도 등 Motion이 자동으로 생략하지 않는 효과와 CSS 전환도 같은 상태를 기준으로 생략한다.
  3. **로딩 및 토스트 전환:** 페이드·블러 트랜지션 시간을 제거해 즉시 전환한다. 토스트가 표시되는 시간은 3초다.

---

## 4. 전경 섹션 인터랙션 명세

* **플로팅 헤더 (`FloatingNav`):** `useScroll`과 `useMotionValueEvent`로 스크롤 방향을 감지해 아래로 스크롤 시(`120px` 초과) 상단으로 부드럽게 숨기고, 위로 스크롤하거나 헤더 내부 요소에 포커스가 있을 때 즉시 복귀한다.
* **Hero 시퀀스 (`HeroSection`):** 초기 진입 시 중앙 헤드라인의 블러가 걷히며 등장한다. About과 하단 화살표 모두 1.2초 동안 About까지 이동한다.
* **Experience 타임라인 (`ExperienceSection`):** `useScroll`과 `useTransform`으로 경력 타임라인 세로 진행선의 `scaleY`를 스크롤 진행률에 동기화한다.
* **Projects 카드 (`ProjectsSection`):** 무경계 글래스 카드 호버 시 미세한 상단 부상과 내부 하이라이트 강조 효과를 적용한다(Tailwind `transition-all`과 `motion` 속성 중복 금지).

* 정밀 포인터에서는 About 카드 표면의 반사가 포인터를 따른다.
* My Color 문장은 순서대로 등장하며 스크롤에 맞춰 배경에 보랏빛이 더해진다. 모션 축소에서는 순차 효과와 포인터 반사를 생략하고 문장 전체를 즉시 표시한다.
* 첫 화면 이후에도 밝은 물결 위에 놓인 본문과 섹션 제목의 대비를 보호한다.

### 본문 등장

* Hero 이외의 제목과 본문, 목록 행, 카드는 뷰포트 아래에서 들어올 때 살짝 올라오면서 선명해진다. 같은 행의 카드는 왼쪽부터 약간의 시차를 둔다. 위쪽으로 지나간 내용을 다시 읽을 때는 그대로 보인다.
* 레이아웃 공간은 항상 유지한다. 키보드로 포커스한 항목은 즉시 보이고 모션 축소 또는 스크롤 애니메이션 미지원 시 본문 전체를 기본 상태로 표시한다.
