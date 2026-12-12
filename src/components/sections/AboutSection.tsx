import { useEffect, useRef } from "react";
const traits = [
  [
    "Curiosity",
    "호기심",
    "게임을 만들고 싶던 마음이 웹, 하드웨어, AI에 대한 궁금증으로 이어졌습니다.",
  ],
  [
    "Immersion",
    "몰입",
    "이 페이지의 작은 화살표도 빛이 흐르는 순서와 날개의 곡률을 여러 번 바꿔 봤습니다.",
  ],
  [
    "Creativity",
    "창의성",
    "머릿속 아이디어를 화면에 옮기고 직접 움직여 보는 걸 좋아합니다.",
  ],
  [
    "Ownership",
    "책임감",
    "누군가 팀을 이끌어야 하는데 다들 망설일 때, 제가 먼저 손을 듭니다.",
  ],
  [
    "Communication",
    "소통",
    "다른 의견을 들으면 먼저 이유를 묻습니다. 더 나은 방법이라면 제 생각도 바꿉니다.",
  ],
  [
    "Growth",
    "성장",
    "혼자 풀기 어려운 문제는 동료에게 묻고, 부족한 부분을 찾아 공부합니다.",
  ],
];
export default function AboutSection() {
  const grid = useRef<HTMLUListElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      for (const e of entries)
        if (e.isIntersecting) {
          e.target.classList.add("arrived");
          observer.unobserve(e.target);
        }
    });
    for (const el of grid.current!.children) observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return (
    <section id="about" tabIndex={-1}>
      <h2>About Me</h2>
      <div className="intro">
        <h3>안녕하세요, 박찬서입니다.</h3>
        <p>
          어릴 때부터 게임을 좋아해 직접 만들어 보고 싶었습니다. 대학에서 웹과
          하드웨어를 접하면서 제가 쓴 코드 한 줄에 눈앞의 화면이 달라지는 재미를
          알게 됐습니다. 그 순간이 좋아 프론트엔드에 빠졌습니다.
        </p>
        <p>
          예전에는 혼자 무언가에 몰두하는 시간을 더 좋아했습니다. 요즘은 다른
          사람과 의견을 주고받다가 혼자서는 떠올리지 못했을 방법을 발견하는
          순간도 즐깁니다.
        </p>
      </div>
      <ul className="traits" ref={grid}>
        {traits.map(([name, title, desc]) => (
          <li
            key={name}
            className="liquid-glass"
            onPointerMove={(e) => {
              if (
                e.pointerType !== "mouse" ||
                e.currentTarget.closest('[data-reduced="true"]')
              )
                return;
              const el = e.currentTarget,
                rect = el.getBoundingClientRect();
              el.style.setProperty("--x", e.clientX - rect.left + "px");
              el.style.setProperty("--y", e.clientY - rect.top + "px");
            }}
          >
            <small>{name}</small>
            <h3>{title}</h3>
            <p>{desc}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
