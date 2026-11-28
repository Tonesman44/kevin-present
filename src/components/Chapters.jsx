import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

const list = { show: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } } };
const item = {
  hidden: { opacity: 0, x: -24 },
  show: { opacity: 1, x: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

function Chapter({ chapter, index, onTheme }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const bigY = useTransform(scrollYProgress, [0, 1], ["18%", "-18%"]);
  const logoRotate = useTransform(scrollYProgress, [0, 1], [-10, 10]);

  return (
    <motion.section
      className="chapter"
      ref={ref}
      onViewportEnter={() => onTheme(chapter.theme)}
      viewport={{ amount: 0.45 }}
    >
      <motion.div className="chapterBig" style={{ y: bigY }} aria-hidden="true">
        {chapter.big}
      </motion.div>

      <div className="container chapterInner">
        <div className="chapterHead">
          <motion.div className="logoBadge" style={{ rotate: logoRotate }}>
            <img src={chapter.logo.src} alt={chapter.logo.alt} />
          </motion.div>
          <div>
            <p className="kicker">
              Chapter {index + 1} · {chapter.years}
            </p>
            <motion.h2
              className="chapterTitle"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              {chapter.school}
            </motion.h2>
            <p className="chapterPlace">{chapter.place}</p>
          </div>
        </div>

        <div className="chapterBody">
          <div>
            <p className="chapterLede">{chapter.lede}</p>
            <motion.ul
              className="factList"
              variants={list}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
            >
              {chapter.facts.map((f) => (
                <motion.li key={f} variants={item}>
                  {f}
                </motion.li>
              ))}
            </motion.ul>
          </div>

          <motion.div
            className="chapterStat"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ type: "spring", stiffness: 110, damping: 14 }}
          >
            <div className="chapterStatValue">{chapter.stat.value}</div>
            <div className="chapterStatLabel">{chapter.stat.label}</div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}

export default function Chapters({ chapters, onTheme }) {
  return (
    <div id="career">
      {chapters.map((c, i) => (
        <Chapter key={c.id} chapter={c} index={i} onTheme={onTheme} />
      ))}
    </div>
  );
}
