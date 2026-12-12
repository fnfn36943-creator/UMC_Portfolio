import PhilosophySection from "./components/sections/PhilosophySection";
import ExperienceSection from "./components/sections/ExperienceSection";
import SkillsSection from "./components/sections/SkillsSection";
import BeyondSection from "./components/sections/BeyondSection";
import { MotionConfig } from "motion/react";
import { useCallback, useEffect, useState, useRef } from "react";
import { useReducedMotionPref } from "./hooks/useReducedMotionPref";
import { useSectionScroll } from "./hooks/useSectionScroll";
import { useScrollReveal } from "./hooks/useScrollReveal";
import type { ToastItem } from "./types/portfolio";
import BackgroundLayer from "./components/background/BackgroundLayer";
import FloatingNav from "./components/common/FloatingNav";
import MotionSettings from "./components/common/MotionSettings";
import Preloader from "./components/common/Preloader";
import Toast, { toastLifetime } from "./components/common/Toast";
import HeroSection from "./components/sections/HeroSection";
import AboutSection from "./components/sections/AboutSection";
import ProjectsSection from "./components/sections/ProjectsSection";
import ContactSection from "./components/sections/ContactSection";

export default function App() {
  const motion = useReducedMotionPref();
  const [background, setBackground] = useState(false);
  const [fonts, setFonts] = useState(false);
  const [expired, setExpired] = useState(false);
  const [toast, setToast] = useState<ToastItem | null>(null);
  const sequence = useRef(0);
  const ready = expired || (background && fonts);
  const scrollToSection = useSectionScroll(ready, motion.reduced);
  useScrollReveal(ready && !motion.reduced);
  const onReady = useCallback(() => setBackground(true), []);
  useEffect(() => {
    const timeout = setTimeout(() => setExpired(true), 2500);
    const finish = () => setFonts(true);
    const styles = Array.from(
      document.querySelectorAll<HTMLLinkElement>(
        'link[rel="stylesheet"][media="print"]',
      ),
    );
    const controller = new AbortController();
    const pending = styles.map(
      (link) =>
        new Promise<void>((resolve) => {
          const settle = () => resolve();
          link.addEventListener("load", settle, {
            once: true,
            signal: controller.signal,
          });
          link.addEventListener("error", settle, {
            once: true,
            signal: controller.signal,
          });
        }),
    );
    Promise.all(pending)
      .then(() => document.fonts.ready)
      .then(finish, finish);
    return () => {
      clearTimeout(timeout);
      controller.abort();
    };
  }, []);
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), toastLifetime);
    return () => clearTimeout(timer);
  }, [toast]);
  function notify(message: string) {
    setToast({ id: ++sequence.current, message, tone: "info" });
  }
  const privateProject = () => notify("공개된 프로젝트 링크가 없습니다");
  return (
    <MotionConfig reducedMotion={motion.reduced ? "always" : "never"}>
      <div data-reduced={motion.reduced} data-ready={ready}>
        <BackgroundLayer onReady={onReady} reduced={motion.reduced} />
        {!ready && <Preloader />}
        <div inert={!ready} onClick={scrollToSection}>
          <FloatingNav />
          <MotionSettings {...motion} />
          <main className="portfolio relative z-10">
            <HeroSection />
            <AboutSection />
            <PhilosophySection />
            <ExperienceSection />
            <SkillsSection />
            <ProjectsSection notify={privateProject} />
            <BeyondSection />
            <ContactSection notify={notify} />
          </main>
        </div>
        <Toast item={toast} reduced={motion.reduced} />
      </div>
    </MotionConfig>
  );
}
