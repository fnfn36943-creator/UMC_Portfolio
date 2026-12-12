import { useEffect, useState } from "react";

function ScrollCue() {
  const [visible, setVisible] = useState(() => window.scrollY <= 4);

  useEffect(() => {
    const update = () => setVisible(window.scrollY <= 4);
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <a
      href="#about"
      aria-label="Scroll — About으로 이동"
      className="scroll-cue"
      inert={!visible}
    >
      SCROLL
      <svg
        aria-hidden="true"
        viewBox="0 0 28 56"
        fill="none"
        stroke="url(#scroll-light)"
        strokeWidth="1.8"
        strokeLinecap="round"
      >
        <defs>
          <linearGradient
            id="scroll-light"
            gradientUnits="userSpaceOnUse"
            x1="14"
            y1="2"
            x2="14"
            y2="50"
          >
            <stop stopColor="#b4ceff" stopOpacity=".45" />
            <stop offset=".7" stopColor="#9dddff" />
            <stop offset="1" stopColor="#f4fbff" />
          </linearGradient>
        </defs>
        <path pathLength="1" d="M14 2 V50" />
        <g className="scroll-wings">
          <path pathLength="1" d="M14 50 Q8.5 46 4 40" />
          <path pathLength="1" d="M14 50 Q19.5 46 24 40" />
        </g>
      </svg>
    </a>
  );
}

export default function HeroSection() {
  return (
    <section id="hero" className="hero">
      <div className="hero-copy">
        <p className="eyebrow">Creative Developer</p>
        <h1>
          PARK <br />
          CHAN SEO
        </h1>
        <p className="tagline">
          호기심으로 시작하고, <wbr />
          창의력으로 나만의 길을 만들어갑니다.
        </p>
      </div>
      <ScrollCue />
    </section>
  );
}
