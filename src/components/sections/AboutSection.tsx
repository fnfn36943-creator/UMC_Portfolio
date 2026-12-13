const traits = [
  [
    "Curiosity",
    "호기심",
    "게임을 만들고 싶던 마음이 웹, 하드웨어, AI에 대한 궁금증으로 이어졌습니다.",
  ],
  ["Immersion", "몰입", "어떤 분야에 꽂히면 한동안 그것만 파고드는 편입니다."],
  [
    "Creativity",
    "창의성",
    "남들이 미처 생각하지 못한 부분을 상상해 보려고 합니다. 그러다 보면 새로운 아이디어가 많이 떠오릅니다.",
  ],
  [
    "Ownership",
    "책임감",
    "다들 망설일 때 먼저 나서는 편이고, 한 번 맡은 일은 끝까지 해내려고 노력합니다.",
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
  return (
    <section className="section-screen" id="about" tabIndex={-1}>
      <h2>About Me</h2>
      <div className="intro">
        <h3>안녕하세요, 박찬서입니다.</h3>
        <p>
          어렸을 때 게임으로 컴퓨터를 처음 접했습니다. 게임에 푹 빠져 지내던
          어느 날, ‘컴퓨터와 관련된 일을 하면 행복하지 않을까?’ 하고 떠올린
          생각이 지금까지 이어지고 있습니다.
        </p>
        <p>
          처음에는 게임 개발자가 되고 싶었습니다. 지금은 대학에서 접한 웹과 AI에
          빠져 두 분야를 공부하고 있습니다.
        </p>
      </div>
      <ul className="traits">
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
