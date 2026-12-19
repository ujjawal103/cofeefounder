import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

import brewBarImg from "../../assets/brew-bar.jpg";
import islandImg from "../../assets/experience-island.jpg";
import pouroverImg from "../../assets/pourover.jpg";
import vanillaImg from "../../assets/vanilla-feature.jpg";

const SLIDE_DURATION_MS = 5600;
const CROSSFADE_S = 0.88;
const SWIPE_THRESHOLD_PX = 42;

const HERO_SLIDES = [
  {
    src: brewBarImg,
    fig: "FIG. 01",
    title: "The Culinary Counter",
    description:
      "Focused preparation and unhurried pours along the sculptural steel bar.",
    alt: "Two hosts preparing filter and espresso service at the curved stainless steel counter",
    kbFrom: { scale: 1.05, x: "0%", y: "0%" },
    kbTo: { scale: 1.12, x: "-1.5%", y: "-1.2%" },
  },
  {
    src: islandImg,
    fig: "FIG. 02",
    title: "The Central Island",
    description:
      "Travertine, walnut, and brushed steel framed beneath a suspended brass ring.",
    alt: "Minimalist circular stainless steel counter inside a warm travertine and walnut interior",
    kbFrom: { scale: 1.12, x: "1.4%", y: "0%" },
    kbTo: { scale: 1.05, x: "0%", y: "-0.8%" },
  },
  {
    src: pouroverImg,
    fig: "FIG. 03",
    title: "Ritual of Extraction",
    description:
      "Measured streams and delicate steam rising beside sunlit natural stone.",
    alt: "Hot water streaming from a matte black gooseneck kettle into a ribbed glass dripper",
    kbFrom: { scale: 1.05, x: "-1%", y: "1%" },
    kbTo: { scale: 1.11, x: "0.8%", y: "-1%" },
  },
  {
    src: vanillaImg,
    fig: "FIG. 04",
    title: "Botanical Study",
    description:
      "Split vanilla pods, raw honey, and dark house extraction in deep shadow.",
    alt: "Still life of split vanilla bean pods, honey drizzle, roasted beans, and espresso pour",
    kbFrom: { scale: 1.05, x: "-0.8%", y: "0%" },
    kbTo: { scale: 1.12, x: "0.8%", y: "-1%" },
  },
];

function pad2(n) {
  return String(n).padStart(2, "0");
}

export default function HeroCarousel({ heroParallax = 0, active = true }) {
  const prefersReduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [tabHidden, setTabHidden] = useState(
    () => typeof document !== "undefined" && document.hidden
  );
  const [progressKey, setProgressKey] = useState(0);
  const touchStartX = useRef(null);

  const total = HERO_SLIDES.length;
  const slide = HERO_SLIDES[index];
  const isPaused = !active || hovered || tabHidden || Boolean(prefersReduced);

  const goTo = useCallback(
    (nextIndex) => {
      const wrapped = ((nextIndex % total) + total) % total;
      setIndex(wrapped);
      setProgressKey((k) => k + 1);
    },
    [total]
  );

  const goNext = useCallback(() => goTo(index + 1), [goTo, index]);
  const goPrev = useCallback(() => goTo(index - 1), [goTo, index]);

  // Preload only the upcoming slide image (avoid decoding every large image upfront)
  useEffect(() => {
    const nextIdx = (index + 1) % total;
    const preloader = new Image();
    preloader.src = HERO_SLIDES[nextIdx].src;
  }, [index, total]);

  // Pause autoplay cleanly when tab loses visibility
  useEffect(() => {
    const onVisibility = () => setTabHidden(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  // Auto-advance timer (resets cleanly on manual navigation or pause/resume)
  useEffect(() => {
    if (isPaused) return;
    const timer = window.setTimeout(() => {
      setIndex((prev) => (prev + 1) % total);
      setProgressKey((k) => k + 1);
    }, SLIDE_DURATION_MS);

    return () => window.clearTimeout(timer);
  }, [index, progressKey, isPaused, total]);

  const onKeyDown = (e) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goNext();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goPrev();
    }
  };

  const onTouchStart = (e) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const onTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) >= SWIPE_THRESHOLD_PX) {
      if (delta < 0) goNext();
      else goPrev();
    }
  };

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="VEDACHAL culinary highlights"
      tabIndex={0}
      onKeyDown={onKeyDown}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      className="relative min-h-[60vh] overflow-hidden bg-[var(--color-media-fallback)] outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--color-primary)] md:min-h-full"
    >
      {/* Parallax container preserves existing scroll depth decoupled from Ken Burns */}
      <div
        className="absolute inset-x-0 -inset-y-[6%] h-[112%] w-full will-change-transform"
        style={{ transform: `translate3d(0, ${heroParallax}px, 0)` }}
      >
        <AnimatePresence initial={false} mode="sync">
          <motion.div
            key={slide.fig}
            className="absolute inset-0 h-full w-full will-change-[transform,opacity]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReduced ? 0.2 : CROSSFADE_S, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.img
              src={slide.src}
              alt={slide.alt}
              draggable={false}
              className="block h-full w-full select-none object-cover will-change-transform"
              initial={prefersReduced ? { scale: 1.05 } : slide.kbFrom}
              animate={prefersReduced ? { scale: 1.05 } : slide.kbTo}
              transition={{
                duration: (SLIDE_DURATION_MS + 900) / 1000,
                ease: "linear",
              }}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Gradual dark scrim blending seamlessly upward into photograph */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(to top, rgba(15, 14, 11, 0.9) 0%, rgba(15, 14, 11, 0.56) 28%, rgba(15, 14, 11, 0.16) 54%, transparent 78%)",
        }}
      />

      {/* Subtle top edge vignette for visual depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-24"
        style={{
          background:
            "linear-gradient(to bottom, rgba(15, 14, 11, 0.28) 0%, transparent 100%)",
        }}
      />

      {/* Bottom editorial information panel & minimal controls */}
      <div className="absolute inset-x-0 bottom-0 z-10 px-6 pb-6 pt-8 backdrop-blur-[2px] sm:px-8 sm:pb-7">
        {/* Thin animated gold progress track */}
        <div
          className="mb-4 h-px w-full overflow-hidden bg-white/20"
          aria-hidden="true"
        >
          {prefersReduced ? (
            <div
              className="h-full origin-left bg-[var(--color-primary)]"
              style={{ transform: `scaleX(${(index + 1) / total})` }}
            />
          ) : (
            <motion.div
              key={`${progressKey}-${isPaused ? "paused" : "play"}`}
              className="h-full origin-left bg-[var(--color-primary)]"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: isPaused ? 0 : 1 }}
              transition={
                isPaused
                  ? { duration: 0.2 }
                  : { duration: SLIDE_DURATION_MS / 1000, ease: "linear" }
              }
            />
          )}
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
          {/* Editorial copy */}
          <div className="min-w-0 flex-1" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={slide.fig}
                initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={{ duration: prefersReduced ? 0.15 : 0.48, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="mb-1.5 flex items-center gap-2.5 text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-[var(--color-secondary,#d6b66c)]">
                  <span>{slide.fig}</span>
                  <span className="text-white/40">/</span>
                  <span className="tabular-nums text-white/65">{pad2(total)}</span>
                  <span
                    className="hidden h-px w-6 bg-[var(--color-primary)]/70 sm:inline-block"
                    aria-hidden="true"
                  />
                </div>
                <p className="m-0 font-serif text-[clamp(1.2rem,1.9vw,1.65rem)] font-normal uppercase tracking-[0.06em] leading-[1.15] text-[#faf8f2]">
                  {slide.title}
                </p>
                <p className="mb-0 mt-1.5 max-w-[34rem] text-[0.8rem] font-light leading-[1.45] text-[#faf8f2]/75 sm:text-[0.84rem]">
                  {slide.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Minimal understated controls */}
          <div className="flex shrink-0 items-center justify-between gap-3 sm:justify-end">
            <span className="text-[0.66rem] font-semibold tabular-nums tracking-[0.22em] text-[#faf8f2]/70">
              <span className="text-[var(--color-secondary,#d6b66c)]">
                {pad2(index + 1)}
              </span>
              <span className="mx-1 text-white/35">—</span>
              <span>{pad2(total)}</span>
            </span>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous slide"
                className="flex h-8 w-8 items-center justify-center border border-white/25 bg-black/25 text-[#faf8f2]/90 backdrop-blur-[4px] [transition:border-color_0.25s_ease,color_0.25s_ease,background-color_0.25s_ease] hover:border-[var(--color-primary)] hover:bg-[var(--color-primary)]/20 hover:text-[var(--color-secondary,#d6b66c)] active:scale-95"
              >
                <ChevronLeft size={15} strokeWidth={1.6} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next slide"
                className="flex h-8 w-8 items-center justify-center border border-white/25 bg-black/25 text-[#faf8f2]/90 backdrop-blur-[4px] [transition:border-color_0.25s_ease,color_0.25s_ease,background-color_0.25s_ease] hover:border-[var(--color-primary)] hover:bg-[var(--color-primary)]/20 hover:text-[var(--color-secondary,#d6b66c)] active:scale-95"
              >
                <ChevronRight size={15} strokeWidth={1.6} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
