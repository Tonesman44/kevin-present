import { useEffect, useState } from "react";
import { MotionConfig, motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import Lenis from "lenis";

import { profile, themes } from "./data/profile";
import Intro from "./components/Intro";
import Hero from "./components/Hero";
import Numbers from "./components/Numbers";
import Chapters from "./components/Chapters";
import Moments from "./components/Moments";
import SeasonChart from "./components/SeasonChart";
import Honors from "./components/Honors";
import FilmRoom from "./components/FilmRoom";
import Legacy from "./components/Legacy";

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.4 });
  return <motion.div className="progress" style={{ scaleX }} aria-hidden="true" />;
}

export default function App() {
  const reduceMotion = useReducedMotion();
  const [theme, setTheme] = useState("maryland");

  // Smooth inertial scrolling. Skipped when the visitor prefers reduced motion.
  useEffect(() => {
    if (reduceMotion) return undefined;
    const lenis = new Lenis({ autoRaf: true, lerp: 0.1, anchors: true });
    window.__lenis = lenis;
    return () => {
      lenis.destroy();
      delete window.__lenis;
    };
  }, [reduceMotion]);

  const colors = themes[theme];

  return (
    <MotionConfig reducedMotion="user">
      <div className="site" style={{ "--accent": colors.accent, "--accent2": colors.accent2 }}>
        <Intro />
        <ScrollProgress />
        <div className="grain" aria-hidden="true" />

        <Hero profile={profile} onEnter={() => setTheme("maryland")} />
        <main>
          <Numbers profile={profile} />
          <Chapters chapters={profile.chapters} onTheme={setTheme} />
          <Moments moments={profile.moments} onEnter={() => setTheme("sju")} />
          <SeasonChart seasons={profile.seasons} />
          <Honors honors={profile.honors} />
          <FilmRoom videos={profile.videos} />
          <Legacy legacy={profile.legacy} />
        </main>

        <footer className="footer">
          <div className="container">
            <div className="footerName">
              {profile.firstName} {profile.lastName}
            </div>
            <p className="footerNote">Stats and honors compiled from public roster bios and game reports.</p>
            <ul className="sourceList">
              {profile.sources.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noreferrer">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
