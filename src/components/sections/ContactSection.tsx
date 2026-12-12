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
    <section id="contact" className="max-w-xl mx-auto text-center">
      <h2>Contact</h2>
      <GlassCard>
        <div className="p-8 flex flex-wrap justify-center gap-6">
          {email && <button onClick={copy}>이메일 복사</button>}
          {github && (
            <a href={github} target="_blank" rel="noopener noreferrer">
              GitHub ↗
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
