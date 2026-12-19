import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

/**
 * Sticky Dual Counter-Rotating Option Wheel for Section I — The Ingredients.
 * Left wheel: right-aligned ingredient names sweeping smoothly along an arc.
 * Right wheel: synchronized rounded specimen cards rotating in the opposite direction.
 */
export default function OptionWheel({ items }) {
  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== "undefined" && window.innerWidth < 860
  );

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 860);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    let raf = 0;
    let current = 0;

    const update = () => {
      const track = trackRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      const scrollable = Math.max(track.offsetHeight - window.innerHeight, 1);
      const raw = Math.min(Math.max(-rect.top / scrollable, 0), 1);
      current += (raw - current) * 0.14;

      if (Math.abs(raw - current) < 0.0005) {
        current = raw;
      }

      setProgress(current);
      setActiveIndex(Math.round(current * (items.length - 1)));
      raf = requestAnimationFrame(update);
    };

    raf = requestAnimationFrame(update);
    return () => cancelAnimationFrame(raf);
  }, [items.length]);

  const jumpTo = (index) => {
    const track = trackRef.current;
    if (!track) return;
    const scrollable = Math.max(track.offsetHeight - window.innerHeight, 1);
    const ratio = items.length > 1 ? index / (items.length - 1) : 0;
    const targetTop = track.getBoundingClientRect().top + window.scrollY + ratio * scrollable;
    window.scrollTo({ top: targetTop, behavior: "smooth" });
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      jumpTo(Math.min(activeIndex + 1, items.length - 1));
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      jumpTo(Math.max(activeIndex - 1, 0));
    }
  };

  const floatIndex = progress * (items.length - 1);
  const showViewAll = progress > 0.72 || isMobile;
  const activeItem = items[activeIndex] || items[0];

  return (
    <section
      ref={trackRef}
      className="relative h-[360vh] min-[860px]:h-[320vh]"
      aria-label="The Ingredients"
    >
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden">
        <div className="pointer-events-none absolute left-6 top-24 z-[12] md:left-16 md:top-28">
          <p className="m-0 flex items-center gap-3 text-[0.78rem] font-semibold uppercase tracking-[0.3em] text-[var(--color-primary)]">
            <span className="tabular-nums opacity-[0.76]">I</span>
            <span
              className="inline-block h-px w-7 bg-[var(--color-primary-border)]"
              aria-hidden="true"
            />
            <span>The Ingredients</span>
          </p>
        </div>

        {/* Counter indicator */}
        <div
          className="pointer-events-none absolute right-6 top-24 z-[12] text-[0.78rem] font-semibold tabular-nums tracking-[0.22em] md:right-16 md:top-28"
          aria-live="polite"
        >
          <span className="text-[var(--color-primary)]">{activeItem.id}</span>
          <span className="text-[var(--color-text-subtle)]">/</span>
          <span className="text-[var(--color-text-subtle)]">
            {String(items.length).padStart(2, "0")}
          </span>
        </div>

        {/* Dual wheel stage */}
        <div
          className="relative grid h-full w-full grid-cols-1 items-center outline-none min-[860px]:grid-cols-2"
          role="listbox"
          tabIndex={0}
          aria-label="Ingredient Option Wheel"
          onKeyDown={onKeyDown}
        >
          {/* Left Wheel — Typography */}
          <div className="relative h-full w-full">
            {items.map((item, idx) => {
              const delta = idx - floatIndex;
              if (Math.abs(delta) > 7.2) return null;

              const abs = Math.abs(delta);
              const focus = Math.max(0, 1 - abs / 1.15);
              const yStep = isMobile ? 54 : 74;
              const y = delta * yStep;
              const curveX = -Math.pow(abs, 1.55) * (isMobile ? 4 : 14);
              const scale = isMobile
                ? 0.86 + focus * 0.14
                : Math.max(0.7, 0.82 + focus * 0.24 - abs * 0.025);
              const opacity = Math.max(0, 1 - abs / (isMobile ? 4.2 : 6.2));
              const rot = delta * (isMobile ? 1.2 : 2.1);

              return (
                <button
                  key={item.id}
                  type="button"
                  role="option"
                  aria-selected={idx === activeIndex}
                  onClick={() => jumpTo(idx)}
                  className={`absolute left-1/2 top-1/2 -ml-[140px] w-[280px] origin-center whitespace-nowrap py-[0.2rem] text-center font-serif text-[clamp(2rem,4vw,3.5rem)] leading-none tracking-[-0.02em] text-[color-mix(in_srgb,var(--color-primary)_calc(var(--ow-p,0)*100%),var(--color-text-muted))] [transition:font-weight_0.25s_ease] min-[860px]:left-auto min-[860px]:right-14 min-[860px]:ml-0 min-[860px]:w-auto min-[860px]:origin-right min-[860px]:text-right ${
                    idx === activeIndex ? "font-medium" : "font-light"
                  }`}
                  style={{
                    transform: `translate3d(${curveX}px, calc(-50% + ${y}px), 0) rotate(${rot}deg) scale(${scale})`,
                    opacity,
                    "--ow-p": focus,
                  }}
                >
                  {item.name}
                </button>
              );
            })}
          </div>

          {/* Right Wheel — Specimen Visual Cards (counter-rotating) */}
          <div className="relative hidden h-full min-[860px]:block" aria-hidden="true">
            {items.map((item, idx) => {
              const delta = floatIndex - idx;
              if (Math.abs(delta) > 4.2) return null;

              const abs = Math.abs(delta);
              const focus = Math.max(0, 1 - abs / 1.1);
              const yStep = isMobile ? 170 : 216;
              const y = delta * yStep;
              const curveX = Math.pow(abs, 1.5) * (isMobile ? 12 : 34);
              const scale = 0.78 + focus * 0.22;
              const opacity = Math.max(0, 1 - abs / 2.6);
              const rot = -delta * 2.2;
              const selected = idx === activeIndex;

              return (
                <div
                  key={item.id}
                  className={`absolute left-14 top-1/2 flex h-[clamp(168px,16vw,210px)] w-[clamp(270px,26vw,350px)] origin-left flex-col justify-between overflow-hidden rounded-[0.9rem] border bg-[color-mix(in_srgb,var(--card-tone,var(--color-primary))_var(--color-card-tint-mix),var(--color-surface-elevated))] px-[1.35rem] py-[1.2rem] will-change-[transform,opacity] [transition:border-color_var(--transition-fast),background-color_var(--transition-theme)] ${
                    selected
                      ? "border-[var(--color-primary-border)] [box-shadow:0_28px_54px_-26px_var(--color-shadow-strong)]"
                      : "border-[var(--color-border)] [box-shadow:0_18px_40px_-24px_var(--color-shadow)]"
                  }`}
                  style={{
                    transform: `translate3d(${curveX}px, calc(-50% + ${y}px), 0) rotate(${rot}deg) scale(${scale})`,
                    opacity,
                    "--card-tone": item.tone,
                  }}
                >
                  <div className="flex items-center justify-between text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-[var(--color-text-muted)]">
                    <span className="text-[0.68rem] font-semibold uppercase tabular-nums tracking-[0.2em] text-[var(--color-primary)]">
                      NO. {item.id}
                    </span>
                    <span>{item.category}</span>
                  </div>
                  <div
                    className="pointer-events-none absolute -right-7 top-1/2 h-28 w-28 -translate-y-1/2 rounded-full opacity-[0.22]"
                    style={{ background: item.tone }}
                  />
                  <div className="relative z-[1]">
                    <p className="mb-1 mt-0 font-serif text-[1.4rem] font-medium leading-[1.1] text-[var(--color-text-strong)]">
                      {item.origin}
                    </p>
                    <p className="m-0 text-[0.8rem] font-normal text-[var(--color-text-muted)]">
                      {item.notes}
                    </p>
                  </div>
                  <div className="h-[2px] w-9 bg-[var(--card-tone,var(--color-primary))] opacity-80" />
                </div>
              );
            })}
          </div>
        </div>

        {/* Center active detail bar on mobile */}
        <div className="pointer-events-none absolute inset-x-6 bottom-[6.25rem] text-center min-[860px]:hidden">
          <span className="text-[0.68rem] font-semibold uppercase tabular-nums tracking-[0.2em] text-[var(--color-primary)]">
            NO. {activeItem.id} · {activeItem.category}
          </span>
          <p className="mb-[0.15rem] mt-[0.35rem] font-serif text-[1.35rem] text-[var(--color-text-strong)]">
            {activeItem.origin}
          </p>
          <p className="m-0 text-[0.82rem] text-[var(--color-text-muted)]">
            {activeItem.notes}
          </p>
        </div>

        {/* Bottom CTA */}
        <div
          className={`absolute inset-x-0 bottom-10 z-[14] flex justify-center [transition:opacity_0.45s_ease,transform_0.45s_ease] md:bottom-14 ${
            showViewAll
              ? "pointer-events-auto translate-y-0 opacity-100"
              : "pointer-events-none translate-y-[10px] opacity-0"
          }`}
        >
          <Link
            to="/ledger"
            className="inline-flex items-center justify-center border border-[var(--color-primary)] bg-[var(--color-btn-bg)] px-8 py-4 text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-[var(--color-primary)] backdrop-blur-[6px] [transition:background-color_0.3s_ease,color_0.3s_ease,border-color_0.3s_ease] hover:border-[var(--color-btn-hover-bg)] hover:bg-[var(--color-btn-hover-bg)] hover:text-[var(--color-btn-hover-text)]"
          >
            [ View All ]
          </Link>
        </div>
      </div>
    </section>
  );
}
