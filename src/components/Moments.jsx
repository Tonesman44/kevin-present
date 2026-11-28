import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { themes } from "../data/profile";

function Card({ moment, index }) {
  const colors = themes[moment.theme];
  return (
    <article className="momentCard" style={{ "--card": colors.accent }}>
      <div className="momentIndex">{String(index + 1).padStart(2, "0")}</div>
      <div className="momentLine">{moment.line}</div>
      <div>
        <p className="momentDate">{moment.date}</p>
        <h3 className="momentTitle">{moment.title}</h3>
        <p className="momentText">{moment.text}</p>
      </div>
    </article>
  );
}

// Vertical scrolling drives a horizontal strip while the section is pinned.
export default function Moments({ moments, onEnter }) {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const [distance, setDistance] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;
    const measure = () => setDistance(Math.max(0, track.scrollWidth - window.innerWidth));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);
  const barScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const heading = (
    <div className="container momentsHead">
      <p className="kicker">Signature moments</p>
      <h2 className="sectionTitle">Six games that tell the story</h2>
    </div>
  );

  if (reduceMotion) {
    return (
      <section className="section moments">
        {heading}
        <div className="momentsStatic">
          {moments.map((m, i) => (
            <Card key={m.title} moment={m} index={i} />
          ))}
        </div>
      </section>
    );
  }

  return (
    <motion.section
      className="moments momentsPinned"
      ref={sectionRef}
      style={{ height: `calc(100vh + ${distance}px)` }}
      onViewportEnter={onEnter}
      viewport={{ amount: 0.2 }}
    >
      <div className="momentsSticky">
        {heading}
        <motion.div className="momentsTrack" ref={trackRef} style={{ x }}>
          {moments.map((m, i) => (
            <Card key={m.title} moment={m} index={i} />
          ))}
        </motion.div>
        <div className="container">
          <div className="momentsBar">
            <motion.div className="momentsBarFill" style={{ scaleX: barScale }} />
          </div>
        </div>
      </div>
    </motion.section>
  );
}
