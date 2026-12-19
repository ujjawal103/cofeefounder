import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const EMPHASIS_CYCLE = ["craft", "point", "behind"];
const CYCLE_INTERVAL_MS = 4200;
const ENTRANCE_EASE = [0.2, 0.8, 0.1, 1];
const BREATHE_EASE = [0.42, 0, 0.58, 1];

export default function HeroHeadline({ entered }) {
  const prefersReduced = useReducedMotion();
  const [phaseIdx, setPhaseIdx] = useState(0);

  // Subtle, unhurried editorial emphasis cycle after entrance completes
  useEffect(() => {
    if (!entered || prefersReduced) return;

    let intervalId = null;
    const startTimer = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        if (document.hidden) return;
        setPhaseIdx((prev) => (prev + 1) % EMPHASIS_CYCLE.length);
      }, CYCLE_INTERVAL_MS);
    }, 1800);

    return () => {
      window.clearTimeout(startTimer);
      if (intervalId) window.clearInterval(intervalId);
    };
  }, [entered, prefersReduced]);

  const activeWord = prefersReduced ? "craft" : EMPHASIS_CYCLE[phaseIdx];

  const getSecondaryWordMotion = (key) => {
    if (prefersReduced) return { opacity: 1, y: 0, filter: "blur(0px)" };
    const isActive = activeWord === key;
    return {
      opacity: isActive ? 1 : 0.88,
      y: isActive ? -1.5 : 0,
      filter: isActive ? "blur(0px)" : "blur(0.2px)",
    };
  };

  return (
    <h1 className="m-0 font-serif text-[clamp(2.85rem,5.2vw,4.8rem)] font-light leading-[1.02] tracking-[-0.025em] text-[var(--color-text-strong)]">
      {/* Line 1: The craft is / not the point. */}
      <span className="block overflow-hidden py-[0.08em]">
        <motion.span
          className="block will-change-transform"
          initial={prefersReduced ? false : { y: "110%", opacity: 0.4 }}
          animate={entered ? { y: "0%", opacity: 1 } : { y: "110%", opacity: 0.4 }}
          transition={{ duration: 0.95, delay: 0.08, ease: ENTRANCE_EASE }}
        >
          <span>The </span>
          <motion.span
            className="relative inline-block font-normal italic text-[var(--color-primary)] will-change-[transform,opacity,filter]"
            animate={
              prefersReduced
                ? { opacity: 1, y: 0 }
                : {
                    opacity: activeWord === "craft" ? 1 : 0.86,
                    y: activeWord === "craft" ? -1.5 : 0,
                    filter: activeWord === "craft" ? "blur(0px)" : "blur(0.25px)",
                  }
            }
            transition={{ duration: 1.15, ease: BREATHE_EASE }}
          >
            craft
            {/* Refined animated metallic-gold hairline underline */}
            <motion.span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-[0.04em] left-0 right-0 h-[1.5px] origin-left bg-[var(--color-primary)]"
              initial={false}
              animate={
                prefersReduced
                  ? { scaleX: 1, opacity: 0.55 }
                  : {
                      scaleX: activeWord === "craft" ? 1 : 0.35,
                      opacity: activeWord === "craft" ? 0.82 : 0.3,
                    }
              }
              transition={{ duration: 1.25, ease: BREATHE_EASE }}
            />
          </motion.span>
          <span> is</span>
          <br />
          <span>not the </span>
          <motion.span
            className="relative inline-block will-change-[transform,opacity,filter]"
            animate={getSecondaryWordMotion("point")}
            transition={{ duration: 1.2, ease: BREATHE_EASE }}
          >
            point.
            <motion.span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-[0.04em] left-0 right-0 h-px origin-left bg-[var(--color-primary)]"
              initial={false}
              animate={
                prefersReduced
                  ? { scaleX: 0, opacity: 0 }
                  : {
                      scaleX: activeWord === "point" ? 1 : 0,
                      opacity: activeWord === "point" ? 0.55 : 0,
                    }
              }
              transition={{ duration: 1.1, ease: BREATHE_EASE }}
            />
          </motion.span>
        </motion.span>
      </span>

      {/* Line 2: What’s behind it is. */}
      <span className="block overflow-hidden py-[0.08em]">
        <motion.span
          className="block will-change-transform"
          initial={prefersReduced ? false : { y: "110%", opacity: 0.4 }}
          animate={entered ? { y: "0%", opacity: 1 } : { y: "110%", opacity: 0.4 }}
          transition={{ duration: 0.95, delay: 0.22, ease: ENTRANCE_EASE }}
        >
          <span>What’s </span>
          <motion.span
            className="relative inline-block will-change-[transform,opacity,filter]"
            animate={getSecondaryWordMotion("behind")}
            transition={{ duration: 1.2, ease: BREATHE_EASE }}
          >
            behind
            <motion.span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-[0.04em] left-0 right-0 h-px origin-left bg-[var(--color-primary)]"
              initial={false}
              animate={
                prefersReduced
                  ? { scaleX: 0, opacity: 0 }
                  : {
                      scaleX: activeWord === "behind" ? 1 : 0,
                      opacity: activeWord === "behind" ? 0.55 : 0,
                    }
              }
              transition={{ duration: 1.1, ease: BREATHE_EASE }}
            />
          </motion.span>
          <span> it is.</span>
        </motion.span>
      </span>
    </h1>
  );
}
