import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

import vanillaImg from "../../assets/vanilla-feature.jpg";
import pouroverImg from "../../assets/pourover.jpg";
import tinsImg from "../../assets/coffee-tins.jpg";
import islandImg from "../../assets/experience-island.jpg";
import brewBarImg from "../../assets/brew-bar.jpg";

/**
 * Isolated editorial data arrays — swap image paths, copy, or destinations here.
 */
const MARQUEE_ROWS = [
  {
    id: "locations",
    label: "Locations",
    items: ["GWALIOR", "LUCKNOW", "MADHYA PRADESH"],
    subtext: "EXPLORE OUR HOSPITALITY • CULINARY EXPERIENCES • VEDACHAL",
    to: "/ledger",
    duration: "30s",
    tint: "color-mix(in srgb, #d99b72 18%, var(--color-surface-elevated))",
  },
  {
    id: "reservations",
    label: "Reservations",
    items: ["TABLE BOOKING", "VIP RESERVATIONS", "PRIVATE DINING"],
    subtext: "RESERVE YOUR EXPERIENCE • DISCOVER YOUR TABLE • MAKE IT MEMORABLE",
    to: "/reservation/table",
    duration: "34s",
    tint: "color-mix(in srgb, #8ea184 18%, var(--color-surface-elevated))",
  },
  {
    id: "franchise",
    label: "Franchise & Partnerships",
    items: ["PREMIUM CAFE", "FINE DINE", "FRANCHISE", "PARTNERSHIP"],
    subtext: "BUILD WITH VEDACHAL • PREMIUM HOSPITALITY • CULINARY VENTURES",
    to: "/franchise/premium-cafe",
    duration: "28s",
    tint: "color-mix(in srgb, var(--color-secondary) 22%, var(--color-surface-elevated))",
  },
  {
    id: "menu",
    label: "Menu & Experiences",
    items: ["SIGNATURE MENU", "CULINARY EXPERIENCES", "FOOD & DRINKS"],
    subtext: "EXPLORE THE MENU • DISCOVER NEW FLAVOURS • EXPERIENCE VEDACHAL",
    to: "/menu",
    duration: "32s",
    tint: "color-mix(in srgb, #c2a988 20%, var(--color-surface-elevated))",
  },
];

const SHOWCASE_SLIDES = [
  {
    src: vanillaImg,
    fig: "FIG. 01",
    title: "Botanical Extraction",
    description:
      "Split vanilla pods, raw honey, and dark house infusion composed in deep studio shadow.",
    alt: "Split vanilla pods, honey drizzle, and espresso extraction on dark stone",
    kbFrom: { scale: 1.04, x: "0%", y: "0%" },
    kbTo: { scale: 1.11, x: "-1%", y: "-1%" },
  },
  {
    src: pouroverImg,
    fig: "FIG. 02",
    title: "Single-Origin Pour",
    description:
      "Measured hot-water streams and rising steam framed against sunlit natural stone.",
    alt: "Gooseneck kettle pouring hot water into a ribbed glass dripper",
    kbFrom: { scale: 1.05, x: "1%", y: "0.5%" },
    kbTo: { scale: 1.11, x: "-0.8%", y: "-0.8%" },
  },
  {
    src: tinsImg,
    fig: "FIG. 03",
    title: "The Pantry Archive",
    description:
      "Matte storage tins alongside roasted hazelnuts, pistachios, cardamom pods, and rose petals.",
    alt: "Minimalist cylindrical tins beside porcelain dishes of nuts, cardamom, and rose petals",
    kbFrom: { scale: 1.04, x: "-0.8%", y: "0%" },
    kbTo: { scale: 1.1, x: "0.8%", y: "-0.6%" },
  },
  {
    src: islandImg,
    fig: "FIG. 04",
    title: "The Dining Stage",
    description:
      "Brushed stainless steel, walnut, and warm travertine beneath a suspended brass ring light.",
    alt: "Minimalist circular stainless steel counter inside a warm travertine interior",
    kbFrom: { scale: 1.05, x: "0.8%", y: "0%" },
    kbTo: { scale: 1.11, x: "-1%", y: "-0.6%" },
  },
  {
    src: brewBarImg,
    fig: "FIG. 05",
    title: "Counter Craftsmanship",
    description:
      "Quiet, focused hospitality unfolding live along the curved architectural bar.",
    alt: "Hosts preparing pours at the curved ribbed stainless steel counter",
    kbFrom: { scale: 1.04, x: "0%", y: "0.6%" },
    kbTo: { scale: 1.11, x: "-1.2%", y: "-1%" },
  },
];

const SLIDE_DURATION_MS = 5000;
const CROSSFADE_S = 0.85;
const SWIPE_THRESHOLD_PX = 40;

function pad2(n) {
  return String(n).padStart(2, "0");
}

function MarqueeSequence({ items, subtext, hidden = false }) {
  // Duplicate items twice inside each half so even ultrawide displays stay gap-free
  const repeatedMain = [...items, ...items];
  const repeatedSub = [subtext, subtext, subtext];

  return (
    <div className="flex shrink-0 flex-col gap-1.5 pr-8 sm:pr-10" aria-hidden={hidden}>
      <div className="flex items-center whitespace-nowrap">
        {repeatedMain.map((word, idx) => (
          <span key={`${word}-${idx}`} className="inline-flex items-center">
            <span className="font-serif text-[clamp(2rem,3.4vw,3.35rem)] font-medium uppercase leading-none tracking-[0.04em] text-[var(--color-text-strong)]">
              {word}
            </span>
            <span
              className="mx-5 text-[0.95rem] text-[var(--color-primary)] sm:mx-7"
              aria-hidden="true"
            >
              ✦
            </span>
          </span>
        ))}
      </div>

      <div className="flex items-center whitespace-nowrap">
        {repeatedSub.map((line, idx) => (
          <span
            key={idx}
            className="mr-10 text-[0.65rem] font-semibold uppercase tracking-[0.26em] text-[var(--color-text-muted)] sm:text-[0.68rem]"
          >
            {line}
          </span>
        ))}
      </div>
    </div>
  );
}

function MarqueeBand({ row }) {
  return (
    <div
      style={{ backgroundColor: row.tint }}
      className="group/row relative flex min-h-[148px] flex-1 items-center overflow-hidden border-b border-[var(--color-border)] last:border-b-0 [transition:background-color_var(--transition-theme)] sm:min-h-[168px]"
    >
      {/* Seamless dual-track marquee */}
      <div className="w-full overflow-hidden py-7 pr-[104px] sm:py-8 sm:pr-[126px]">
        <div
          style={{
            animationName: "vdMarqueeLeft",
            animationDuration: row.duration,
            animationTimingFunction: "linear",
            animationIterationCount: "infinite",
          }}
          className="flex w-max will-change-transform group-hover/row:[animation-play-state:paused] motion-reduce:[animation:none]"
        >
          <MarqueeSequence items={row.items} subtext={row.subtext} />
          <MarqueeSequence items={row.items} subtext={row.subtext} hidden />
        </div>
      </div>

      {/* Right-edge subtle fade + clickable ENTER → link */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-[2] w-36 sm:w-44"
        style={{
          background: `linear-gradient(to left, ${row.tint} 62%, transparent 100%)`,
        }}
      />

      <Link
        to={row.to}
        aria-label={`Enter ${row.label}`}
        className="group/cta absolute right-0 top-0 bottom-0 z-10 flex items-center gap-2 border-l border-[var(--color-border)]/70 px-5 text-[0.66rem] font-semibold uppercase tracking-[0.22em] text-[var(--color-text-strong)] [transition:color_0.25s_ease,background-color_0.25s_ease] hover:bg-[var(--color-primary-soft)] hover:text-[var(--color-primary)] sm:px-6 sm:text-[0.7rem]"
      >
        <span>Enter</span>
        <ArrowRight
          size={13}
          strokeWidth={1.8}
          aria-hidden="true"
          className="[transition:transform_0.3s_cubic-bezier(0.22,1,0.36,1)] group-hover/cta:translate-x-1"
        />
      </Link>
    </div>
  );
}

// function ProductShowcaseCard() {
//   const prefersReduced = useReducedMotion();
//   const [index, setIndex] = useState(0);
//   const [hovered, setHovered] = useState(false);
//   const [tabHidden, setTabHidden] = useState(
//     () => typeof document !== "undefined" && document.hidden
//   );
//   const [progressKey, setProgressKey] = useState(0);
//   const touchStartX = useRef(null);

//   const total = SHOWCASE_SLIDES.length;
//   const slide = SHOWCASE_SLIDES[index];
//   const isPaused = hovered || tabHidden || Boolean(prefersReduced);

//   const goTo = useCallback(
//     (next) => {
//       const wrapped = ((next % total) + total) % total;
//       setIndex(wrapped);
//       setProgressKey((k) => k + 1);
//     },
//     [total]
//   );

//   const goNext = useCallback(() => goTo(index + 1), [goTo, index]);
//   const goPrev = useCallback(() => goTo(index - 1), [goTo, index]);

//   // Preload only the next image
//   useEffect(() => {
//     const nextIdx = (index + 1) % total;
//     const img = new Image();
//     img.src = SHOWCASE_SLIDES[nextIdx].src;
//   }, [index, total]);

//   // Pause autoplay when browser tab is hidden
//   useEffect(() => {
//     const onVisibility = () => setTabHidden(document.hidden);
//     document.addEventListener("visibilitychange", onVisibility);
//     return () => document.removeEventListener("visibilitychange", onVisibility);
//   }, []);

//   // Autoplay loop
//   useEffect(() => {
//     if (isPaused) return;
//     const timer = window.setTimeout(() => {
//       setIndex((prev) => (prev + 1) % total);
//       setProgressKey((k) => k + 1);
//     }, SLIDE_DURATION_MS);

//     return () => window.clearTimeout(timer);
//   }, [index, progressKey, isPaused, total]);

//   const onKeyDown = (e) => {
//     if (e.key === "ArrowRight") {
//       e.preventDefault();
//       goNext();
//     } else if (e.key === "ArrowLeft") {
//       e.preventDefault();
//       goPrev();
//     }
//   };

//   const onTouchStart = (e) => {
//     touchStartX.current = e.touches[0]?.clientX ?? null;
//   };

//   const onTouchEnd = (e) => {
//     if (touchStartX.current === null) return;
//     const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
//     const delta = endX - touchStartX.current;
//     touchStartX.current = null;
//     if (Math.abs(delta) >= SWIPE_THRESHOLD_PX) {
//       if (delta < 0) goNext();
//       else goPrev();
//     }
//   };

//   return (
//     <div className="flex items-center justify-center bg-[var(--color-background)]/40 p-6 [transition:background-color_var(--transition-theme)] sm:p-8 lg:p-10 xl:p-12">
//       <div
//         role="region"
//         aria-roledescription="carousel"
//         aria-label="Culinary collection showcase"
//         tabIndex={0}
//         onKeyDown={onKeyDown}
//         onMouseEnter={() => setHovered(true)}
//         onMouseLeave={() => setHovered(false)}
//         onTouchStart={onTouchStart}
//         onTouchEnd={onTouchEnd}
//         className="relative aspect-[4/5] w-full max-w-[680px] overflow-hidden rounded-[1.5rem] border border-[var(--color-border)] bg-[var(--color-media-fallback)] outline-none [box-shadow:0_28px_70px_-32px_var(--color-shadow-strong)] focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] md:aspect-auto md:h-full md:min-h-[560px]"
//       >
//         {/* Crossfading Ken Burns photography inside stationary frame */}
//         <AnimatePresence initial={false} mode="sync">
//           <motion.div
//             key={slide.fig}
//             className="absolute inset-0 h-full w-full will-change-[transform,opacity]"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             transition={{
//               duration: prefersReduced ? 0.2 : CROSSFADE_S,
//               ease: [0.22, 1, 0.36, 1],
//             }}
//           >
//             <motion.img
//               src={slide.src}
//               alt={slide.alt}
//               draggable={false}
//               className="block h-full w-full select-none object-cover will-change-transform"
//               initial={prefersReduced ? { scale: 1.03 } : slide.kbFrom}
//               animate={prefersReduced ? { scale: 1.03 } : slide.kbTo}
//               transition={{
//                 duration: (SLIDE_DURATION_MS + 900) / 1000,
//                 ease: "linear",
//               }}
//             />
//           </motion.div>
//         </AnimatePresence>

//         {/* Bottom dark translucent scrim */}
//         <div
//           aria-hidden="true"
//           className="pointer-events-none absolute inset-0"
//           style={{
//             background:
//               "linear-gradient(to top, rgba(15, 14, 11, 0.92) 0%, rgba(15, 14, 11, 0.56) 30%, rgba(15, 14, 11, 0.14) 56%, transparent 80%)",
//           }}
//         />

//         {/* Bottom editorial caption & controls */}
//         <div className="absolute inset-x-0 bottom-0 z-10 px-6 pb-6 pt-8 backdrop-blur-[2px] sm:px-8 sm:pb-7">
//           {/* Thin gold progress indicator */}
//           <div
//             className="mb-4 h-px w-full overflow-hidden bg-white/20"
//             aria-hidden="true"
//           >
//             {prefersReduced ? (
//               <div
//                 className="h-full origin-left bg-[var(--color-primary)]"
//                 style={{ transform: `scaleX(${(index + 1) / total})` }}
//               />
//             ) : (
//               <motion.div
//                 key={`${progressKey}-${isPaused ? "paused" : "play"}`}
//                 className="h-full origin-left bg-[var(--color-primary)]"
//                 initial={{ scaleX: 0 }}
//                 animate={{ scaleX: isPaused ? 0 : 1 }}
//                 transition={
//                   isPaused
//                     ? { duration: 0.2 }
//                     : { duration: SLIDE_DURATION_MS / 1000, ease: "linear" }
//                 }
//               />
//             )}
//           </div>

//           <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
//             <div className="min-w-0 flex-1" aria-live="polite">
//               <AnimatePresence mode="wait" initial={false}>
//                 <motion.div
//                   key={slide.fig}
//                   initial={prefersReduced ? false : { opacity: 0, y: 8 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
//                   transition={{
//                     duration: prefersReduced ? 0.15 : 0.45,
//                     ease: [0.22, 1, 0.36, 1],
//                   }}
//                 >
//                   <p className="m-0 mb-1.5 flex items-center gap-2 text-[0.65rem] font-semibold uppercase tracking-[0.26em] text-[var(--color-secondary,#d6b66c)]">
//                     <span>Culinary Collection</span>
//                     <span className="text-white/40">/</span>
//                     <span className="tabular-nums text-white/80">{slide.fig}</span>
//                   </p>
//                   <h3 className="m-0 font-serif text-[clamp(1.5rem,2.4vw,2.15rem)] font-normal leading-[1.1] tracking-[-0.01em] text-[#faf8f2]">
//                     {slide.title}
//                   </h3>
//                   <p className="mb-0 mt-1.5 max-w-[28rem] text-[0.82rem] font-light leading-[1.45] text-[#faf8f2]/76">
//                     {slide.description}
//                   </p>
//                 </motion.div>
//               </AnimatePresence>
//             </div>

//             {/* Minimal arrows, counter, and slide dots */}
//             <div className="flex shrink-0 items-center justify-between gap-3 sm:flex-col sm:items-end sm:gap-2.5">
//               <div className="flex items-center gap-1.5">
//                 {SHOWCASE_SLIDES.map((s, idx) => (
//                   <button
//                     key={s.fig}
//                     type="button"
//                     aria-label={`View slide ${idx + 1}: ${s.title}`}
//                     aria-current={idx === index ? "true" : undefined}
//                     onClick={() => goTo(idx)}
//                     className={`h-[3px] rounded-full [transition:width_0.3s_ease,background-color_0.3s_ease] ${idx === index
//                       ? "w-5 bg-[var(--color-primary)]"
//                       : "w-2 bg-white/30 hover:bg-white/55"
//                       }`}
//                   />
//                 ))}
//               </div>

//               <div className="flex items-center gap-2.5">
//                 <span className="text-[0.66rem] font-semibold tabular-nums tracking-[0.2em] text-[#faf8f2]/70">
//                   <span className="text-[var(--color-secondary,#d6b66c)]">
//                     {pad2(index + 1)}
//                   </span>
//                   <span className="mx-1 text-white/35">/</span>
//                   <span>{pad2(total)}</span>
//                 </span>
//                 <div className="flex items-center gap-1.5">
//                   <button
//                     type="button"
//                     onClick={goPrev}
//                     aria-label="Previous showcase slide"
//                     className="flex h-8 w-8 items-center justify-center border border-white/25 bg-black/25 text-[#faf8f2]/90 backdrop-blur-[4px] [transition:border-color_0.25s_ease,color_0.25s_ease,background-color_0.25s_ease] hover:border-[var(--color-primary)] hover:bg-[var(--color-primary)]/20 hover:text-[var(--color-secondary,#d6b66c)] active:scale-95"
//                   >
//                     <ChevronLeft size={15} strokeWidth={1.6} aria-hidden="true" />
//                   </button>
//                   <button
//                     type="button"
//                     onClick={goNext}
//                     aria-label="Next showcase slide"
//                     className="flex h-8 w-8 items-center justify-center border border-white/25 bg-black/25 text-[#faf8f2]/90 backdrop-blur-[4px] [transition:border-color_0.25s_ease,color_0.25s_ease,background-color_0.25s_ease] hover:border-[var(--color-primary)] hover:bg-[var(--color-primary)]/20 hover:text-[var(--color-secondary,#d6b66c)] active:scale-95"
//                   >
//                     <ChevronRight size={15} strokeWidth={1.6} aria-hidden="true" />
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

function ProductShowcaseCard() {
  const prefersReduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [tabHidden, setTabHidden] = useState(
    () => typeof document !== "undefined" && document.hidden
  );
  const [progressKey, setProgressKey] = useState(0);
  const touchStartX = useRef(null);

  const total = SHOWCASE_SLIDES.length;
  const isPaused = hovered || tabHidden || Boolean(prefersReduced);

  // Clone the first slide at the end so the peek slot is never empty on the last item
  const displaySlides = [...SHOWCASE_SLIDES, { ...SHOWCASE_SLIDES[0], _clone: true }];

  const goTo = useCallback(
    (next) => {
      const wrapped = ((next % total) + total) % total;
      setIndex(wrapped);
      setProgressKey((k) => k + 1);
    },
    [total]
  );

  const goNext = useCallback(() => goTo(index + 1), [goTo, index]);
  const goPrev = useCallback(() => goTo(index - 1), [goTo, index]);

  // Preload next image
  useEffect(() => {
    const nextIdx = (index + 1) % total;
    const img = new Image();
    img.src = SHOWCASE_SLIDES[nextIdx].src;
  }, [index, total]);

  // Pause autoplay when tab is hidden
  useEffect(() => {
    const onVisibility = () => setTabHidden(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  // Auto-advance loop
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

  // Each card takes 78% of the container width + 16px gap => ~22-25% peek of next card
  const CARD_WIDTH_PCT = 78;
  const CARD_GAP_PX = 16;

  return (
    <div className="flex flex-col justify-center bg-[var(--color-background)]/55 p-6 [transition:background-color_var(--transition-theme)] sm:p-8 lg:p-10 xl:p-12">
      {/* Top minimal rail header */}
      <div className="mb-4 flex items-center justify-between px-1">
        <div className="flex items-center gap-2.5">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-primary)]" />
          <span className="text-[0.65rem] font-semibold uppercase tracking-[0.26em] text-[var(--color-foreground)]/60">
            Curated Selection
          </span>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-[0.68rem] font-semibold tabular-nums tracking-[0.2em] text-[var(--color-foreground)]/50">
            <span className="text-[var(--color-primary)]">{pad2(index + 1)}</span>
            <span className="mx-1 opacity-40">/</span>
            <span>{pad2(total)}</span>
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous showcase slide"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface,transparent)] text-[var(--color-foreground)]/80 [transition:border-color_0.25s_ease,background-color_0.25s_ease,color_0.25s_ease] hover:border-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white active:scale-95"
            >
              <ChevronLeft size={14} strokeWidth={1.8} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next showcase slide"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface,transparent)] text-[var(--color-foreground)]/80 [transition:border-color_0.25s_ease,background-color_0.25s_ease,color_0.25s_ease] hover:border-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white active:scale-95"
            >
              <ChevronRight size={14} strokeWidth={1.8} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Carousel Viewport: 1 full card + ~25% peek of next card */}
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Culinary collection showcase"
        tabIndex={0}
        onKeyDown={onKeyDown}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        className="relative w-full max-w-[680px] overflow-hidden outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
      >
        <motion.div
          className="flex"
          style={{ gap: `${CARD_GAP_PX}px` }}
          animate={{
            x: `calc(-${index * CARD_WIDTH_PCT}% - ${index * CARD_GAP_PX}px)`,
          }}
          transition={{
            duration: prefersReduced ? 0.2 : 0.72,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {displaySlides.map((s, idx) => {
            const isActive = idx === index;
            return (
              <motion.article
                key={s._clone ? `${s.fig}-clone` : s.fig}
                onClick={() => !isActive && goTo(idx)}
                animate={{
                  scale: isActive ? 1 : 0.96,
                  opacity: isActive ? 1 : 0.62,
                }}
                transition={{
                  duration: prefersReduced ? 0.15 : 0.55,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ width: `${CARD_WIDTH_PCT}%` }}
                className={`group flex h-[540px] shrink-0 origin-left flex-col overflow-hidden rounded-[1.5rem] border border-[var(--color-border)] bg-[var(--color-surface,#141310)] [box-shadow:0_24px_60px_-28px_var(--color-shadow-strong)] sm:h-[580px] ${isActive ? "cursor-default" : "cursor-pointer"
                  }`}
              >
                {/* 75% Pure Image Section */}
                <div className="relative h-[75%] w-full overflow-hidden bg-[var(--color-media-fallback)]">
                  <motion.img
                    src={s.src}
                    alt={s.alt}
                    draggable={false}
                    className="h-full w-full select-none object-cover will-change-transform"
                    animate={
                      isActive && !prefersReduced
                        ? { scale: 1.06 }
                        : { scale: 1 }
                    }
                    transition={{
                      duration: isActive ? (SLIDE_DURATION_MS + 600) / 1000 : 0.6,
                      ease: "linear",
                    }}
                  />

                  {/* Subtle top-left editorial badge */}
                  <span className="absolute left-4 top-4 rounded-full border border-white/25 bg-black/35 px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-[#faf8f2] backdrop-blur-md">
                    {s.fig}
                  </span>
                </div>

                {/* 25% Clean Editorial Text Section */}
                <div className="relative flex h-[25%] flex-col justify-between overflow-hidden px-5 py-4 sm:px-6 sm:py-5">
                  {/* Oversized subtle watermark number */}
                  {/* <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-3 right-3 select-none font-serif text-[4.25rem] leading-none text-[var(--color-foreground)]/[0.06]"
                  >
                    {pad2((idx % total) + 1)}
                  </span> */}

                  <div className="relative z-10 min-w-0">
                    <h3 className="m-0 truncate font-serif text-[clamp(1.25rem,2vw,1.65rem)] font-normal leading-tight tracking-[-0.01em] text-[var(--color-foreground)]">
                      {s.title}
                    </h3>
                    <p className="mb-0 mt-1 line-clamp-2 text-[0.8rem] font-light leading-[1.45] text-[var(--color-foreground)]/65">
                      {s.description}
                    </p>
                  </div>

                  {/* Thin card-level progress bar for the active card */}
                  <div className="relative z-10 mt-2 h-[2px] w-full overflow-hidden rounded-full bg-[var(--color-border)]/70">
                    {isActive && !prefersReduced ? (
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
                    ) : isActive && prefersReduced ? (
                      <div className="h-full w-full bg-[var(--color-primary)]" />
                    ) : null}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </motion.div>

        {/* Subtle right-edge fade mask to blend the peeking card smoothly */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[var(--color-background)]/40 to-transparent"
        />
      </div>
    </div>
  );
}


export default function MarqueeShowcase() {
  return (
    <section
      aria-label="Explore Vedachal"
      className="grid min-h-[82vh] grid-cols-1 overflow-x-clip border-b border-[var(--color-border)] md:grid-cols-2"
    >
      {/* Left Half: 4 Independent Seamless Infinite Marquee Bands */}
      <div className="flex min-w-0 flex-col border-b border-[var(--color-border)] md:border-b-0 md:border-r">
        {MARQUEE_ROWS.map((row) => (
          <MarqueeBand key={row.id} row={row} />
        ))}
      </div>

      {/* Right Half: Stationary Product Showcase Card */}
      <ProductShowcaseCard />
    </section>
  );
}
