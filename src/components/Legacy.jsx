import { motion } from "motion/react";

export default function Legacy({ legacy }) {
  return (
    <section className="section legacy">
      <div className="container">
        <p className="kicker">Family legacy</p>
        <h2 className="sectionTitle">Four brothers, one game</h2>
        <p className="legacyIntro">{legacy.intro}</p>

        <ul className="legacyGrid">
          {legacy.family.map((m, i) => (
            <motion.li
              key={m.name}
              className={`legacyCard${m.self ? " isSelf" : ""}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.55, delay: i * 0.08 }}
              whileHover={{ y: -6 }}
            >
              <div className="legacyName">{m.name}</div>
              <div className="legacySchool">{m.school}</div>
              <p className="legacyNote">{m.note}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
