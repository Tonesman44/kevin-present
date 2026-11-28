import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

function embedSrc(v) {
  if (v.kind === "youtube") return `https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0`;
  return `https://player.vimeo.com/video/${v.id}?autoplay=1`;
}

function Poster({ video }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <div className="posterFallback" />;
  return <img src={video.poster} alt="" loading="lazy" onError={() => setFailed(true)} />;
}

export default function FilmRoom({ videos }) {
  const [open, setOpen] = useState(null);
  const active = videos.find((v) => v.id === open);

  // While the player is open: Escape closes it and the page behind stops scrolling.
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    window.__lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      window.__lenis?.start();
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <section className="section" id="film">
      <div className="container">
        <p className="kicker">Film room</p>
        <h2 className="sectionTitle">Watch him play</h2>

        <div className="filmGrid">
          {videos.map((v, i) => (
            <motion.button
              type="button"
              className="filmCard"
              key={v.id}
              layoutId={`film-${v.id}`}
              onClick={() => setOpen(v.id)}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover="hover"
              aria-label={`Play ${v.title}`}
            >
              <motion.div className="filmPoster" variants={{ hover: { scale: 1.06 } }} transition={{ duration: 0.5 }}>
                <Poster video={v} />
              </motion.div>
              <div className="filmShade" />
              <motion.div
                className="playBtn"
                variants={{ hover: { scale: 1.15 } }}
                transition={{ type: "spring", stiffness: 300, damping: 14 }}
                aria-hidden="true"
              >
                <svg viewBox="0 0 24 24" width="26" height="26">
                  <path d="M8 5v14l11-7z" fill="currentColor" />
                </svg>
              </motion.div>
              <div className="filmMeta">
                <div className="filmSub">{v.sub}</div>
                <div className="filmTitle">{v.title}</div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-label={active.title}
            initial={{ backgroundColor: "rgba(0,0,0,0)" }}
            animate={{ backgroundColor: "rgba(0,0,0,0.88)" }}
            exit={{ backgroundColor: "rgba(0,0,0,0)" }}
            onClick={() => setOpen(null)}
          >
            <motion.div
              className="modalPlayer"
              layoutId={`film-${active.id}`}
              onClick={(e) => e.stopPropagation()}
              transition={{ type: "spring", stiffness: 220, damping: 26 }}
            >
              <iframe
                src={embedSrc(active)}
                title={active.title}
                allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                allowFullScreen
              />
            </motion.div>
            <motion.div
              className="modalBar"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 0.25 } }}
              exit={{ opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <span>{active.title}</span>
              <a href={active.link} target="_blank" rel="noreferrer">
                Open original
              </a>
              <button type="button" className="modalClose" onClick={() => setOpen(null)} autoFocus>
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
