const interests = [
  [
    "Gaming",
    "요즘은 오버워치를 합니다. 다른 생각 없이 몰입할 수 있어서 좋아합니다. 제가 꽤 잘해서 재미있는 걸지도 모르고요.",
  ],
  [
    "Reading",
    "독서 모임에 참여하면서 책을 읽는 시간이 늘었습니다. 같은 책을 다른 사람은 어떻게 읽었는지 듣는 재미도 있습니다.",
  ],
  [
    "Music",
    "발라드를 가장 좋아합니다. 한국 노래부터 일본과 미국 음악까지 두루 듣습니다.",
  ],
  [
    "Movies & Anime",
    "영화와 애니메이션을 즐겨 봅니다. 요즘은 바빠서 영화 볼 시간이 줄어든 게 조금 아쉽습니다.",
  ],
  [
    "Workout",
    "격투기를 좋아해서 직접 배웠습니다. 요즘은 틈이 날 때 헬스장에서 운동합니다.",
  ],
  [
    "Learning",
    "유튜브에서 지식인사이드를 즐겨 봅니다. 최근에는 영어로 대화해 보고 싶어 회화 연습도 시작했습니다.",
  ],
];
export default function BeyondSection() {
  return (
    <section id="beyond">
      <div className="section-screen">
        <h2>Beyond Code</h2>
        <ul className="interests">
          {interests.map(([title, body]) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{body}</p>
            </li>
          ))}
        </ul>
      </div>
      <div className="vision">
        <small>My Vision</small>
        <h3>앞으로의 제가 기대됩니다.</h3>
        <p>
          AI 시대에 제가 키우고 싶은 힘은 창의력입니다. 지금은 AI를 공부하며
          어떤 문제를 발견하고 무엇을 만들지 고민하고 있습니다. UMC 11기에는
          좋은 동료들과 첫 모바일 프로젝트를 경험하고 싶어 지원했습니다.
        </p>
        <p>
          지금 목표는 취업해 실무를 배우는 것입니다. 언젠가 제가 구상한 서비스로
          꼭 창업하고 싶습니다. 사실 마음 같아서는 당장 시작하고 싶을 만큼
          기대됩니다.
        </p>
      </div>
      <div className="my-color">
        <small>My Color</small>
        <h3>나만의 색을 잃지 않는 사람으로.</h3>
        <p>
          모두가 같은 방향으로 달려갈 때,
          <br />
          저는 가끔 다른 방향으로 걸어 보고 싶습니다.
        </p>
        <p>
          누군가 걸어간 길에서 배우기도 하고,
          <br />
          때로는 저만의 길을 직접 만들어 가면서.
        </p>
        <p>
          훗날 지금의 저를 돌아봤을 때 부끄럽지 않도록,
          <br />
          내일은 조금 더 나은 제가 되고 싶습니다.
        </p>
      </div>
    </section>
  );
}
