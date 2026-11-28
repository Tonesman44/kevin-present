import { useEffect, useRef } from "react";
import { animate, motion, useInView, useReducedMotion } from "motion/react";

function format(v, decimals) {
  if (!decimals) return Math.round(v).toString();
  return v.toFixed(decimals).replace(/^0/, ""); // .429, the way shooting pct is written
}

export function CountUp({ value, decimals = 0, duration = 1.6 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node || !inView) return undefined;
    if (reduceMotion) {
      node.textContent = format(value, decimals);
      return undefined;
    }
    const controls = animate(0, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        node.textContent = format(v, decimals);
      },
    });
    return () => controls.stop();
  }, [inView, value, decimals, duration, reduceMotion]);

  return <span ref={ref}>{format(0, decimals)}</span>;
}

export default function Numbers({ profile }) {
  const [lead, ...rest] = profile.careerTotals;

  return (
    <section className="section numbers">
      <div className="container">
        <p className="kicker">By the numbers</p>

        <div className="numbersGrid">
          <motion.div
            className="leadStat"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7 }}
          >
            <div className="leadValue">
              <CountUp value={lead.value} duration={2} />
            </div>
            <div className="leadLabel">{lead.label}</div>
          </motion.div>

          <div className="statGrid">
            {rest.map((s, i) => (
              <motion.div
                className="stat"
                key={s.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
              >
                <div className="statValue">
                  <CountUp value={s.value} decimals={s.decimals} />
                </div>
                <div className="statLabel">{s.label}</div>
              </motion.div>
            ))}
          </div>

          <motion.aside
            className="playerCard"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <img src={profile.headshot.src} alt={profile.headshot.alt} />
            <dl className="bioList">
              {profile.bio.map((b) => (
                <div key={b.label}>
                  <dt>{b.label}</dt>
                  <dd>{b.value}</dd>
                </div>
              ))}
            </dl>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
