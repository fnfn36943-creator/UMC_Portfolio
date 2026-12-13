import { useState } from "react";
import { contact } from "../../data/career";
import GlassCard from "../common/GlassCard";
export default function ContactSection({
  notify,
}: {
  notify: (message: string) => void;
}) {
  const [failed, setFailed] = useState(false);
  const { email, github, blog } = contact;
  const profileStart = github ? github.lastIndexOf("/") + 1 : 0;
  async function copy() {
    if (!email) return;
    try {
      await navigator.clipboard.writeText(email);
      setFailed(false);
      notify("이메일 주소가 복사되었습니다");
    } catch {
      setFailed(true);
      notify("이메일을 복사하지 못했습니다");
    }
  }
  return email || github || blog ? (
    <section
      id="contact"
      className="section-screen max-w-xl mx-auto text-center"
    >
      <h2>Let’s Connect</h2>
      <h3>“그 사람이랑 함께 있으면 편안하고 믿음이 가.”</h3>
      <p className="my-7">
        누군가 저를 떠올릴 때 이런 생각이 들면 좋겠습니다. 어려울 때 편하게 말을
        걸 수 있고, 일을 맡기면 마음이 놓이는 친절한 이웃처럼요.
      </p>
      <GlassCard>
        <div className="flex flex-col items-center gap-4 px-4 py-8 sm:px-8">
          {email && (
            <button onClick={copy} className="break-all text-sm sm:text-base">
              <span className="font-semibold">{email}</span>{" "}
              <span className="inline-block">· 복사</span>
            </button>
          )}
          {github && (
            <a
              className="max-w-full font-semibold"
              href={github}
              target="_blank"
              rel="noopener noreferrer"
            >
              {github.slice(0, profileStart)}
              <wbr />
              <span className="inline-block">
                {github.slice(profileStart)} ↗
              </span>
            </a>
          )}
          {blog && (
            <a href={blog} target="_blank" rel="noopener noreferrer">
              Blog ↗
            </a>
          )}
          {failed && (
            <div className="w-full break-all">
              <p className="select-all">{email}</p>
              <a href={"mailto:" + email}>메일 앱 열기</a>
            </div>
          )}
        </div>
      </GlassCard>
    </section>
  ) : null;
}
