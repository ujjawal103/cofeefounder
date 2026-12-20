import { useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

import tacoImg from "../../assets/FOOD/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDI0LTA3L2hpcHBvdW5pY29ybl9waG90b19vZl9kaXNzZWN0ZWRfZmxvYXRpbmdfdGFjb19zZXBhcmF0ZV9sYXllcl9vZl84M2Q0ODAwNC03MDc0LTRlZjItYjYyOC1jZTU3ODhiYzQxOGEucG5n.jpg";
import eggImg from "../../assets/FOOD/egg.jpg";
import steakImg from "../../assets/FOOD/grilled-steak-with-lemon-tomatoes-arugula_632498-26088.avif";
import burgerImg from "../../assets/FOOD/hamburger-food-generative-ai-free-png.webp";
import greensBowlImg from "../../assets/FOOD/images (1).jpg";
import harvestBowlImg from "../../assets/FOOD/images.jpg";

/**
 * Menu hero dishes — single source of truth with 3 fields: image, title, description.
 */
const MENU_HERO_ITEMS = [
  {
    image: steakImg,
    title: "Charred Herb Steak",
    description:
      "Seared ribeye sliced over wild arugula, blistered cherry tomatoes, and charred lemon.",
  },
  {
    image: burgerImg,
    title: "Artisan Brioche Burger",
    description:
      "Toasted sesame brioche layered with seared patty, aged cheddar, crisp greens, and house relish.",
  },
  {
    image: eggImg,
    title: "Spiced Claypot Skillet",
    description:
      "Slow-simmered pepper ragout crowned with a sunny farm egg and fresh coriander.",
  },
  {
    image: harvestBowlImg,
    title: "Roasted Harvest Bowl",
    description:
      "Charred paneer cubes, edamame, sweet corn, pickled red cabbage, and soft-boiled egg.",
  },
  {
    image: greensBowlImg,
    title: "Garden Greens & Egg",
    description:
      "Tossed baby kale, watermelon radish, spiralized cucumber, and sesame vinaigrette.",
  },
  {
    image: tacoImg,
    title: "Layered Street Taco",
    description:
      "Warm corn tortilla stacked with spiced roasted vegetables, melted cheese, and fresh herbs.",
  },
];

const AUTOPLAY_MS = 3400;
const DRAG_THRESHOLD_PX = 42;

function pad2(n) {
  return String(n).padStart(2, "0");
}

function getDishImageClass(image) {
  if (image === burgerImg) {
    return "block h-full w-full select-none object-contain p-4 sm:p-5 drop-shadow-[0_14px_24px_rgba(0,0,0,0.28)]";
  }
  if (image === tacoImg) {
    return "block h-full w-full scale-[1.22] select-none object-cover object-center";
  }
  return "block h-full w-full scale-[1.15] select-none object-cover object-center";
}

export default function MenuHero() {
  const prefersReduced = useReducedMotion();
  const stageRef = useRef(null);
  const pointerStartX = useRef(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const [tabHidden, setTabHidden] = useState(
    () => typeof document !== "undefined" && document.hidden
  );
  const [isDocked, setIsDocked] = useState(false);
  const [viewportW, setViewportW] = useState(
    () => (typeof window !== "undefined" ? window.innerWidth : 1280)
  );

  const isDesktop = viewportW >= 768;
  const total = MENU_HERO_ITEMS.length;
  const activeItem = MENU_HERO_ITEMS[activeIndex];

  useEffect(() => {
    const onResize = () => setViewportW(window.innerWidth);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    const onVisibility = () => setTabHidden(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  // Scroll-linked dock: tracks sticky hero -> below split section
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setIsDocked(v > 0.42);
  });

  const goTo = useCallback(
    (next) => {
      setActiveIndex(((next % total) + total) % total);
    },
    [total]
  );

  const goNext = useCallback(() => goTo(activeIndex + 1), [goTo, activeIndex]);
  const goPrev = useCallback(() => goTo(activeIndex - 1), [goTo, activeIndex]);

  // Autoplay advances one by one unless paused by user, hidden tab, docked state, or reduced motion
  useEffect(() => {
    if (!autoplay || tabHidden || isDocked || prefersReduced) return;
    const timer = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, AUTOPLAY_MS);
    return () => window.clearTimeout(timer);
  }, [activeIndex, autoplay, tabHidden, isDocked, prefersReduced, total]);

  // Responsive spacing for the horizontal 3D curved wheel
  const xStep =
    viewportW >= 1280 ? 275 : viewportW >= 1024 ? 235 : viewportW >= 768 ? 190 : 148;
  const visibleNeighbors = viewportW >= 768 ? 2 : 1;

  // Scroll-driven transforms for center dish docking into right half (desktop) or top half (mobile)
  const sideOpacity = useTransform(scrollYProgress, [0, 0.34], [1, 0]);
  const heroUiOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const splitOpacity = useTransform(scrollYProgress, [0.44, 0.78], [0, 1]);
  const splitY = useTransform(scrollYProgress, [0.44, 0.8], [24, 0]);
  const dockX = useTransform(
    scrollYProgress,
    [0.1, 0.72],
    ["0%", isDesktop ? "23%" : "0%"]
  );
  const dockY = useTransform(
    scrollYProgress,
    [0.1, 0.72],
    ["0%", isDesktop ? "0%" : "-22%"]
  );
  const dockScale = useTransform(
    scrollYProgress,
    [0.1, 0.72],
    [1, isDesktop ? 1.08 : 0.76]
  );

  const onPointerDown = (e) => {
    if (isDocked) return;
    pointerStartX.current = e.clientX;
  };

  const onPointerUp = (e) => {
    if (isDocked || pointerStartX.current === null) return;
    const delta = e.clientX - pointerStartX.current;
    pointerStartX.current = null;
    if (Math.abs(delta) >= DRAG_THRESHOLD_PX) {
      if (delta < 0) goNext();
      else goPrev();
    }
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goNext();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goPrev();
    }
  };

  return (
    <section
      ref={stageRef}
      aria-label="Culinary Menu Showcase"
      className="relative z-[2] h-[195vh] w-full pt-20"
    >
      {/* Sticky full-viewport stage: transitions seamlessly from 3D Wheel Hero -> Docked Split */}
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Menu dishes wheel"
        tabIndex={0}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        className="sticky top-20 flex h-[calc(100dvh-5rem)] min-h-[540px] w-full flex-col justify-between overflow-hidden outline-none"
      >
        {/* Minimal top cue (Hero state only) */}
        <motion.div
          style={{ opacity: prefersReduced ? 1 : heroUiOpacity }}
          className="relative z-10 flex shrink-0 items-center justify-between px-5 pt-4 text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-[var(--color-text-muted)] sm:px-8 sm:pt-5 md:px-14"
        >
          <span>Drag · Click · Scroll</span>
          <span className="tabular-nums text-[var(--color-primary)]">
            {pad2(activeIndex + 1)} / {pad2(total)}
          </span>
        </motion.div>

        {/* Center Interactive Stage (all layers positioned independently around center) */}
        <div className="relative flex-1 w-full">
          {/* 1. 3D Curved Horizontal Wheel + Scroll-Docking Center Dish */}
          <motion.div
            style={{
              x: prefersReduced ? 0 : dockX,
              y: prefersReduced ? 0 : dockY,
              scale: prefersReduced ? 1 : dockScale,
            }}
            className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center [perspective:1400px]"
          >
            {MENU_HERO_ITEMS.map((item, idx) => {
              const half = Math.floor(total / 2);
              let offset = ((idx - activeIndex + total + half) % total) - half;
              const isCenter = offset === 0;
              const abs = Math.abs(offset);
              const isVisibleNeighbor = abs <= visibleNeighbors;

              // Symmetrical decreasing scale, gentle curved arc & perspective
              const scale = isCenter ? 1 : abs === 1 ? 0.68 : 0.44;
              const xPos =
                offset * xStep + (offset === 0 ? 0 : offset > 0 ? abs * 14 : -abs * 14);
              const yArc = Math.pow(abs, 1.55) * (isDesktop ? 20 : 12);
              const zDepth = -abs * 110;
              const rotateY = -offset * 12;
              const rotateZ = offset * 3;
              const itemOpacity = isCenter
                ? 1
                : isVisibleNeighbor
                  ? abs === 1
                    ? 0.86
                    : 0.56
                  : 0;

              return (
                <motion.div
                  key={item.title}
                  onClick={() => {
                    if (!isCenter && !isDocked && isVisibleNeighbor) goTo(idx);
                  }}
                  style={{
                    zIndex: 30 - abs,
                    opacity: isCenter ? 1 : sideOpacity,
                  }}
                  animate={{
                    x: xPos,
                    y: yArc,
                    z: zDepth,
                    scale,
                    rotateY,
                    rotateZ,
                  }}
                  transition={{
                    duration: prefersReduced ? 0.15 : 0.72,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`absolute flex flex-col items-center justify-center will-change-transform ${
                    !isCenter && !isDocked && isVisibleNeighbor
                      ? "pointer-events-auto cursor-pointer"
                      : "pointer-events-none"
                  }`}
                >
                  {/* Soft low-opacity golden radial glow behind centered dish */}
                  {isCenter && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-12 -z-10 rounded-full opacity-75 blur-2xl"
                      style={{
                        background:
                          "radial-gradient(circle, color-mix(in srgb, var(--color-primary) 26%, transparent) 0%, color-mix(in srgb, var(--color-primary) 10%, transparent) 46%, transparent 74%)",
                      }}
                    />
                  )}

                  <motion.div
                    style={{ opacity: itemOpacity }}
                    className={`relative overflow-hidden rounded-full border bg-[var(--color-surface-elevated)] [transition:border-color_0.35s_ease,box-shadow_0.35s_ease] ${
                      isCenter
                        ? "h-[clamp(200px,28vw,320px)] w-[clamp(200px,28vw,320px)] border-[var(--color-primary-border)] [box-shadow:0_32px_70px_-24px_var(--color-shadow-strong)]"
                        : "h-[clamp(180px,24vw,275px)] w-[clamp(180px,24vw,275px)] border-[var(--color-border)] [box-shadow:0_18px_40px_-22px_var(--color-shadow)]"
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      draggable={false}
                      className={getDishImageClass(item.image)}
                    />
                  </motion.div>

                  {/* Soft pedestal floor shadow under centered dish */}
                  {isCenter && (
                    <div
                      aria-hidden="true"
                      className="mt-4 h-4 w-[62%] rounded-full bg-black/25 blur-md dark:bg-black/55"
                    />
                  )}
                </motion.div>
              );
            })}
          </motion.div>

          {/* 2. Edge-anchored < / > arrows at far left & right ends */}
          <motion.div
            style={{ opacity: prefersReduced ? 1 : heroUiOpacity }}
            className={`pointer-events-none absolute inset-0 z-30 flex items-center justify-between px-3 sm:px-6 md:px-10 ${
              isDocked ? "hidden" : ""
            }`}
          >
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous dish"
              className="pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface-elevated)]/90 text-[var(--color-text)] shadow-sm backdrop-blur-[6px] [transition:border-color_0.25s_ease,color_0.25s_ease,transform_0.2s_ease] hover:scale-105 hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] active:scale-95 sm:h-11 sm:w-11"
            >
              <ChevronLeft size={18} strokeWidth={1.6} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next dish"
              className="pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface-elevated)]/90 text-[var(--color-text)] shadow-sm backdrop-blur-[6px] [transition:border-color_0.25s_ease,color_0.25s_ease,transform_0.2s_ease] hover:scale-105 hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] active:scale-95 sm:h-11 sm:w-11"
            >
              <ChevronRight size={18} strokeWidth={1.6} aria-hidden="true" />
            </button>
          </motion.div>

          {/* 3. Docked Split Text Panel (Left 50% on desktop, Bottom 50% on mobile) */}
          <motion.div
            style={{
              opacity: prefersReduced ? (isDocked ? 1 : 0) : splitOpacity,
              y: prefersReduced ? 0 : splitY,
            }}
            className={`absolute inset-0 z-30 flex items-end justify-center px-6 pb-8 md:items-center md:justify-start md:px-14 md:pb-0 lg:px-20 ${
              isDocked ? "pointer-events-auto" : "pointer-events-none"
            }`}
          >
            <div className="w-full max-w-[34rem] text-center md:w-[48%] md:text-left">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeItem.title}
                  initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="m-0 mb-2.5 flex items-center justify-center gap-3 text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-[var(--color-primary)] md:justify-start">
                    <span className="tabular-nums">{pad2(activeIndex + 1)}</span>
                    <span
                      className="inline-block h-px w-7 bg-[var(--color-primary-border)]"
                      aria-hidden="true"
                    />
                    <span>Signature Selection</span>
                  </p>

                  <h2 className="m-0 font-serif text-[clamp(1.85rem,4.4vw,3.85rem)] font-light leading-[1.04] tracking-[-0.02em] text-[var(--color-text-strong)]">
                    {activeItem.title}
                  </h2>

                  <p className="mb-0 mt-3.5 text-[clamp(0.9rem,1.2vw,1.08rem)] font-light leading-[1.6] text-[var(--color-text-secondary)] md:mt-5">
                    {activeItem.description}
                  </p>

                  <div className="mt-5 flex items-center justify-center gap-2.5 md:mt-7 md:justify-start">
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label="Previous dish"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface-elevated)] text-[var(--color-text)] [transition:border-color_0.25s_ease,color_0.25s_ease] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
                    >
                      <ChevronLeft size={16} strokeWidth={1.6} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      aria-label="Next dish"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface-elevated)] text-[var(--color-text)] [transition:border-color_0.25s_ease,color_0.25s_ease] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
                    >
                      <ChevronRight size={16} strokeWidth={1.6} aria-hidden="true" />
                    </button>
                    <span className="ml-1.5 text-[0.66rem] font-semibold uppercase tracking-[0.22em] text-[var(--color-text-muted)]">
                      Switch Dish
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>

        {/* Bottom Hero Title (title ONLY) + centered 3-column grid + Autoplay */}
        <motion.div
          style={{ opacity: prefersReduced ? 1 : heroUiOpacity }}
          className="relative z-20 grid shrink-0 grid-cols-1 items-center gap-3 px-5 pb-6 sm:px-8 md:grid-cols-[1fr_auto_1fr] md:px-14 md:pb-8"
        >
          <span className="hidden text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-[var(--color-text-muted)] md:block">
            Menu
          </span>

          <div className="text-center" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.h1
                key={activeItem.title}
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                className="m-0 font-serif text-[clamp(1.65rem,3.4vw,3rem)] font-light uppercase leading-none tracking-[0.04em] text-[var(--color-text-strong)]"
              >
                {activeItem.title}
              </motion.h1>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-center gap-3 md:justify-end">
            <span className="hidden font-serif text-[2rem] font-light leading-none tabular-nums text-[var(--color-primary)] opacity-45 lg:inline">
              {pad2(activeIndex + 1)}
            </span>
            <button
              type="button"
              onClick={() => setAutoplay((v) => !v)}
              aria-label={autoplay ? "Pause autoplay" : "Resume autoplay"}
              aria-pressed={autoplay}
              className="inline-flex items-center gap-1.5 rounded-[var(--radius-pill)] border border-[var(--color-border)] bg-[var(--color-surface-elevated)]/90 px-3 py-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-[var(--color-text-muted)] backdrop-blur-[6px] [transition:border-color_0.25s_ease,color_0.25s_ease] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
            >
              {autoplay ? (
                <Pause size={11} strokeWidth={1.8} aria-hidden="true" />
              ) : (
                <Play size={11} strokeWidth={1.8} aria-hidden="true" />
              )}
              <span>Autoplay</span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
