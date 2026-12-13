const values = [
  [
    "사용자는 어디서 불편할까?",
    "기능을 만들기 전에 처음 쓰는 사람의 입장에서 다음 행동을 떠올립니다. 버튼이 눈에 들어오는지, 누른 뒤 무슨 일이 일어났는지 알 수 있는지 살핍니다.",
  ],
  [
    "동료가 다시 쓰기 쉬울까?",
    "함께 작업하는 동료가 제가 만든 코드를 읽고 다른 화면에서도 쉽게 재사용할 수 있는지 생각합니다.",
  ],
  [
    "같은 결과를 떠올리고 있을까?",
    "팀장을 맡으며 모호한 설명 하나가 일정을 얼마나 늦출 수 있는지 겪었습니다. 기대하는 결과를 구체적이고 명확하게 이야기하고 서로 이해한 내용이 같은지 확인합니다.",
  ],
  [
    "AI가 만든 코드를 설명할 수 있을까?",
    "개발 속도가 빨라지는 만큼 제 실력이 줄어들지는 않을까 고민했습니다. 지금은 기술을 이해하고 결과를 판단하는 힘을 기르고 있습니다. AI를 더 깊이 이해하기 위해 하네스 엔지니어링도 공부합니다.",
  ],
];
export default function PhilosophySection() {
  return (
    <section className="section-screen" id="philosophy">
      <h2>Development Philosophy</h2>
      <ol className="principles">
        {values.map(([title, body], i) => (
          <li key={title}>
            <small aria-hidden="true">0{i + 1}</small>
            <div>
              <h3>{title}</h3>
              <p>{body}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
