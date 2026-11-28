import { motion, useMotionTemplate, useMotionValue, useSpring } from "motion/react";

// Card that tilts toward the cursor, with a highlight that follows it.
function TiltCard({ honor, index }) {
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const gx = useMotionValue(50);
  const gy = useMotionValue(50);
  const srx = useSpring(rx, { stiffness: 200, damping: 18 });
  const sry = useSpring(ry, { stiffness: 200, damping: 18 });
  const glow = useMotionTemplate`radial-gradient(240px circle at ${gx}% ${gy}%, color-mix(in srgb, var(--accent) 35%, transparent), transparent 70%)`;

  function onMove(e) {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    ry.set((px - 0.5) * 16);
    rx.set((0.5 - py) * 16);
    gx.set(px * 100);
    gy.set(py * 100);
  }
  function onLeave() {
    rx.set(0);
    ry.set(0);
  }

  return (
    <motion.li
      className="honorWrap"
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.55, delay: (index % 4) * 0.07 }}
    >
      <motion.div
        className="honorCard"
        style={{ rotateX: srx, rotateY: sry }}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
      >
        <motion.div className="honorGlow" style={{ background: glow }} aria-hidden="true" />
        <div className="honorYear">{honor.year}</div>
        <h3 className="honorTitle">{honor.title}</h3>
        <p className="honorOrg">{honor.org}</p>
      </motion.div>
    </motion.li>
  );
}

export default function Honors({ honors }) {
  return (
    <section className="section">
      <div className="container">
        <p className="kicker">Honors</p>
        <h2 className="sectionTitle">The trophy case</h2>
        <ul className="honorGrid">
          {honors.map((h, i) => (
            <TiltCard key={h.title} honor={h} index={i} />
          ))}
        </ul>
      </div>
    </section>
  );
}
