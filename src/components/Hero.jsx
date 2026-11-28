import { useRef } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import Magnetic from "./Magnetic";

const START = 1.0; // seconds, after the intro curtain lifts

function Letters({ text, delay }) {
  return (
    <span className="heroWord" aria-hidden="true">
      {text.split("").map((ch, i) => (
        <span className="heroLetterClip" key={i}>
          <motion.span
            className="heroLetter"
            initial={{ y: "110%" }}
            animate={{ y: 0 }}
            transition={{ delay: delay + i * 0.045, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            {ch}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

export default function Hero({ profile, onEnter }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const photoScale = useTransform(scrollYProgress, [0, 1], [1.06, 1.22]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  // The big jersey number drifts with the cursor.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const numX = useSpring(mx, { stiffness: 60, damping: 18 });
  const numY = useSpring(my, { stiffness: 60, damping: 18 });

  function onMove(e) {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width - 0.5) * -60);
    my.set(((e.clientY - r.top) / r.height - 0.5) * -40);
  }

  const ticker = [...profile.ticker, ...profile.ticker];

  return (
    <motion.header
      className="hero"
      ref={ref}
      onPointerMove={onMove}
      onViewportEnter={onEnter}
      viewport={{ amount: 0.5 }}
    >
      <motion.div className="heroPhoto" style={{ y: photoY, scale: photoScale }}>
        <img src={profile.actionPhoto.src} alt={profile.actionPhoto.alt} />
      </motion.div>
      <div className="heroShade" aria-hidden="true" />

      <motion.div className="heroNumber" style={{ x: numX, y: numY }} aria-hidden="true">
        26
      </motion.div>

      <motion.div className="heroContent container" style={{ y: contentY, opacity: contentOpacity }}>
        <motion.p
          className="eyebrow"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: START - 0.1, duration: 0.6 }}
        >
          {profile.position} · {profile.hometown}
        </motion.p>

        <h1 className="heroName" aria-label={`${profile.firstName} ${profile.lastName}`}>
          <Letters text={profile.firstName.toUpperCase()} delay={START} />
          <Letters text={profile.lastName.toUpperCase()} delay={START + 0.2} />
        </h1>

        <motion.ol
          className="heroPath"
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { delayChildren: START + 0.7, staggerChildren: 0.12 } } }}
        >
          {profile.path.map((p) => (
            <motion.li
              key={p}
              variants={{ hidden: { opacity: 0, x: -14 }, show: { opacity: 1, x: 0 } }}
              transition={{ duration: 0.5 }}
            >
              {p}
            </motion.li>
          ))}
        </motion.ol>

        <motion.div
          className="heroActions"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: START + 1.1, duration: 0.6 }}
        >
          <Magnetic className="btn btnPrimary" href="#film">
            Watch the film
          </Magnetic>
          <Magnetic className="btn" href="#career">
            See the career
          </Magnetic>
        </motion.div>
      </motion.div>

      <div className="ticker" aria-hidden="true">
        <div className="tickerTrack">
          {ticker.map((t, i) => (
            <span className="tickerItem" key={i}>
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.header>
  );
}
