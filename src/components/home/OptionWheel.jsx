import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

/**
 * Sticky Dual Arc-Curved Option Wheel matching Foundré's Section I — The Ingredients.
 * Left wheel: right-aligned ingredient names sweeping smoothly along an arc.
 * Right wheel: synchronized rounded specimen cards with botanical swatch, index & notes.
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
      className="fd-wheel-section"
      aria-label="The Ingredients"
    >
      <div className="fd-wheel-sticky">
        <div className="fd-wheel-eyebrow">
          <p className="fd-eyebrow">
            <span className="fd-eyebrow-num">I</span>
            <span className="fd-eyebrow-rule" aria-hidden="true" />
            <span>The Ingredients</span>
          </p>
        </div>

        {/* Counter indicator */}
        <div className="fd-wheel-counter" aria-live="polite">
          <span className="fd-wheel-counter-cur">{activeItem.id}</span>
          <span className="fd-wheel-counter-sep">/</span>
          <span className="fd-wheel-counter-tot">
            {String(items.length).padStart(2, "0")}
          </span>
        </div>

        {/* Dual wheel stage */}
        <div
          className="fd-wheel-stage"
          role="listbox"
          tabIndex={0}
          aria-label="Ingredient Option Wheel"
          onKeyDown={onKeyDown}
        >
          {/* Left Wheel — Typography */}
          <div className="fd-wheel-col fd-wheel-col--left">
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
                  className={`fd-wheel-name ${idx === activeIndex ? "is-selected" : ""}`}
                  onClick={() => jumpTo(idx)}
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
          <div className="fd-wheel-col fd-wheel-col--right" aria-hidden="true">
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

              return (
                <div
                  key={item.id}
                  className={`fd-wheel-card ${idx === activeIndex ? "is-selected" : ""}`}
                  style={{
                    transform: `translate3d(${curveX}px, calc(-50% + ${y}px), 0) rotate(${rot}deg) scale(${scale})`,
                    opacity,
                    background: item.surface,
                    "--card-tone": item.tone,
                  }}
                >
                  <div className="fd-wheel-card-top">
                    <span className="fd-wheel-card-id">NO. {item.id}</span>
                    <span className="fd-wheel-card-cat">{item.category}</span>
                  </div>
                  <div className="fd-wheel-card-orb" style={{ background: item.tone }} />
                  <div className="fd-wheel-card-body">
                    <p className="fd-wheel-card-origin">{item.origin}</p>
                    <p className="fd-wheel-card-notes">{item.notes}</p>
                  </div>
                  <div className="fd-wheel-card-line" />
                </div>
              );
            })}
          </div>
        </div>

        {/* Center active detail bar on mobile */}
        <div className="fd-wheel-mobile-card">
          <span className="fd-wheel-card-id">NO. {activeItem.id} · {activeItem.category}</span>
          <p className="fd-wheel-mobile-origin">{activeItem.origin}</p>
          <p className="fd-wheel-mobile-notes">{activeItem.notes}</p>
        </div>

        {/* Bottom CTA */}
        <div className={`fd-wheel-cta-wrap ${showViewAll ? "is-visible" : ""}`}>
          <Link to="/ledger" className="fd-bracket-btn">
            [ View All ]
          </Link>
        </div>
      </div>
    </section>
  );
}
