import { useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { themes } from "../data/profile";

const METRICS = [
  { key: "pts", label: "Points" },
  { key: "g", label: "Goals" },
  { key: "a", label: "Assists" },
  { key: "gp", label: "Games" },
];

export default function SeasonChart({ seasons }) {
  const [metric, setMetric] = useState("pts");
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const max = Math.max(...seasons.map((s) => s[metric]));

  return (
    <section className="section">
      <div className="container">
        <p className="kicker">Season by season</p>
        <h2 className="sectionTitle">From 4 points to 44</h2>

        <div className="metricTabs" role="group" aria-label="Choose a stat">
          {METRICS.map((m) => (
            <button
              key={m.key}
              type="button"
              className={`metricTab${metric === m.key ? " isActive" : ""}`}
              aria-pressed={metric === m.key}
              onClick={() => setMetric(m.key)}
            >
              {metric === m.key && (
                <motion.span
                  className="metricPill"
                  layoutId="metricPill"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <span className="metricLabel">{m.label}</span>
            </button>
          ))}
        </div>

        <div className="chart" ref={ref}>
          {seasons.map((s, i) => {
            const pct = s.redshirt ? 0 : (s[metric] / max) * 100;
            return (
              <div className="chartCol" key={s.year}>
                <div className="chartBarArea">
                  {s.redshirt ? (
                    <div className="chartRedshirt">Redshirt</div>
                  ) : (
                    <motion.div
                      className="chartBar"
                      style={{ "--bar": themes[s.theme].accent }}
                      initial={{ height: "0%" }}
                      animate={{ height: inView ? `${Math.max(pct, 2)}%` : "0%" }}
                      transition={{ type: "spring", stiffness: 70, damping: 15, delay: inView ? i * 0.07 : 0 }}
                    >
                      <motion.span
                        className="chartValue"
                        key={metric}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: inView ? 1 : 0, y: 0 }}
                        transition={{ delay: 0.25 + i * 0.07 }}
                      >
                        {s[metric]}
                      </motion.span>
                    </motion.div>
                  )}
                </div>
                <div className="chartYear">{s.year}</div>
                <div className="chartTeam">{s.team}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
