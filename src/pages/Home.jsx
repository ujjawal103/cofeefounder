import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import AmbientCanvas from "../components/AmbientCanvas.jsx";
import ClickSpark from "../components/ClickSpark.jsx";
import CustomCursor from "../components/CustomCursor.jsx";
import OptionWheel from "../components/OptionWheel.jsx";
import { INGREDIENTS } from "../data/ingredients.js";

import brewBarImg from "../assets/brew-bar.jpg";
import vanillaImg from "../assets/vanilla-feature.jpg";
import studyArtImg from "../assets/study-artboard.jpg";
import islandImg from "../assets/experience-island.jpg";
import pouroverImg from "../assets/pourover.jpg";
import tinsImg from "../assets/coffee-tins.jpg";

const FEATURED_SPECIMENS = ["07", "01", "09", "24"].map(
  (id) => INGREDIENTS.find((item) => item.id === id) || INGREDIENTS[0]
);

const GALLERY_ITEMS = [
  {
    src: islandImg,
    index: "01",
    label: "The Island",
    caption: "Sculpted stainless steel stage beneath warm ring light.",
  },
  {
    src: pouroverImg,
    index: "02",
    label: "Filter Craft",
    caption: "Precision bloom extraction poured to exact water temperature.",
  },
  {
    src: tinsImg,
    index: "03",
    label: "Retail Archive",
    caption: "Numbered tins housing whole nuts, spices, and single-estate lots.",
  },
];

function OrnamentRule() {
  return (
    <div className="fd-ornament" aria-hidden="true">
      <span className="fd-ornament-line fd-ornament-line--left" />
      <span className="fd-ornament-diamond" />
      <span className="fd-ornament-line fd-ornament-line--right" />
    </div>
  );
}

function VolumeIcon({ muted }) {
  if (muted) {
    return (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M15 8a5 5 0 0 1 1.912 4.934m-1.377 2.602a5 5 0 0 1 -.535 .464" />
        <path d="M17.7 5a9 9 0 0 1 2.362 11.086m-1.676 2.299a9 9 0 0 1 -.686 .615" />
        <path d="M9.069 5.054l.431 -.554a.8 .8 0 0 1 1.5 .5v2m0 4v8a.8 .8 0 0 1 -1.5 .5l-3.5 -4.5h-2a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 1 -1h2l1.294 -1.664" />
        <path d="M3 3l18 18" />
      </svg>
    );
  }
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M15 8a5 5 0 0 1 0 8" />
      <path d="M17.7 5a9 9 0 0 1 0 14" />
      <path d="M6 15h-2a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 1 -1h2l3.5 -4.5a.8 .8 0 0 1 1.5 .5v14a.8 .8 0 0 1 -1.5 .5l-3.5 -4.5" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 8a4 4 0 0 1 4 -4h8a4 4 0 0 1 4 4v8a4 4 0 0 1 -4 4h-8a4 4 0 0 1 -4 -4z" />
      <path d="M9 12a3 3 0 1 0 6 0a3 3 0 0 0 -6 0" />
      <path d="M16.5 7.5v.01" />
    </svg>
  );
}

export default function Home() {
  const [entered, setEntered] = useState(false);
  const [muted, setMuted] = useState(true);
  const [specimenIdx, setSpecimenIdx] = useState(0);
  const [heroScroll, setHeroScroll] = useState(0);
  const audioCtxRef = useRef(null);
  const gainRef = useRef(null);

  const activeSpecimen = FEATURED_SPECIMENS[specimenIdx];

  /* lock scroll until gate dismissed */
  useEffect(() => {
    document.body.style.overflow = entered ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [entered]);

  /* subtle scroll parallax for hero/feature images */
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        setHeroScroll(window.scrollY);
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  /* reveal on scroll */
  useEffect(() => {
    if (!entered) return;
    const targets = document.querySelectorAll("[data-reveal]");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16 }
    );
    targets.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [entered]);

  /* gentle ambient Web Audio room tone (no external mp3 required) */
  const ensureAudio = () => {
    if (audioCtxRef.current) return audioCtxRef.current;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;

    const ctx = new AudioContextClass();
    const master = ctx.createGain();
    master.gain.value = 0.0;
    master.connect(ctx.destination);

    // Warm low harmonic pad (very subtle)
    const freqs = [110, 164.81, 220];
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const g = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = f;
      filter.type = "lowpass";
      filter.frequency.value = 340;
      g.gain.value = idx === 0 ? 0.035 : 0.015;
      osc.connect(filter);
      filter.connect(g);
      g.connect(master);
      osc.start();
    });

    audioCtxRef.current = ctx;
    gainRef.current = master;
    return ctx;
  };

  useEffect(() => {
    return () => {
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  const toggleSound = () => {
    const nextMuted = !muted;
    setMuted(nextMuted);
    const ctx = ensureAudio();
    if (!ctx || !gainRef.current) return;
    if (ctx.state === "suspended") ctx.resume().catch(() => {});
    const now = ctx.currentTime;
    gainRef.current.gain.cancelScheduledValues(now);
    gainRef.current.gain.linearRampToValueAtTime(nextMuted ? 0.0 : 0.55, now + 0.45);
  };

  const enterSite = () => {
    setEntered(true);
    window.scrollTo(0, 0);
  };

  const onGateKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      enterSite();
    }
  };

  const heroParallax = Math.min(heroScroll * 0.14, 90);

  return (
    <div className="fd-root">
      <ClickSpark sparkColor="#6e4a29" sparkCount={10} sparkRadius={18} />
      <CustomCursor />
      <AmbientCanvas />

      {/* ----- Floating sound toggle ----- */}
      <button
        type="button"
        className="fd-sound-btn"
        onClick={toggleSound}
        aria-label={muted ? "Play ambient sound" : "Mute ambient sound"}
        aria-pressed={muted}
      >
        <VolumeIcon muted={muted} />
      </button>

      {/* ----- Minimal top bar ----- */}
      <header className={`fd-topbar ${entered ? "is-in" : ""}`}>
        <Link to="/" className="fd-topbar-brand">
          Foundré
        </Link>
        <nav className="fd-topbar-nav" aria-label="Primary">
          <Link to="/ledger" className="fd-topbar-link">
            The Ledger
          </Link>
        </nav>
      </header>

      {/* ----- Entry Gate ----- */}
      <div
        role="button"
        tabIndex={entered ? -1 : 0}
        aria-label="Enter site"
        aria-hidden={entered}
        className={`fd-gate ${entered ? "is-gone" : ""}`}
        onClick={enterSite}
        onKeyDown={onGateKeyDown}
      >
        <div className="fd-gate-inner">
          <div className="fd-gate-mark">
            <span className="fd-gate-wordmark">Foundré</span>
            <span className="fd-gate-submark" aria-hidden="true">
              <span className="fd-gate-rule" />
              <span className="fd-gate-dot" />
              <span className="fd-gate-rule" />
            </span>
          </div>
          <p className="fd-gate-cta">Tap to enter</p>
        </div>
      </div>

      {/* ----- Main content ----- */}
      <main className={`fd-main ${entered ? "is-in" : ""}`}>
        {/* 0. Split 50/50 Hero */}
        <section className="fd-hero">
          <div className="fd-hero-left">
            <div className="fd-hero-stack">
              <h1 className="fd-hero-title">
                <span className="fd-clip">
                  <span className="fd-clip-in" style={{ transitionDelay: "0.08s" }}>
                    The <span className="fd-keyword">coffee</span> is
                    <br />
                    not the point.
                  </span>
                </span>
                <span className="fd-clip">
                  <span className="fd-clip-in" style={{ transitionDelay: "0.22s" }}>
                    What’s behind it is.
                  </span>
                </span>
              </h1>

              <p className="fd-hero-copy">
                <span className="fd-hero-copy-line">
                  Our ingredients have a very strict admissions process.
                </span>
                ‘Good enough’ doesn’t make the cut.
                <br />
                <br />
                And yes, we’re quite particular.
              </p>

              <div className="fd-hero-meta">
                <span className="fd-hero-scroll-hint">Scroll to explore</span>
                <span className="fd-hero-meta-rule" aria-hidden="true" />
                <Link to="/ledger" className="fd-hero-meta-link">
                  24 Specimens
                </Link>
              </div>
            </div>
          </div>

          <div className="fd-hero-right">
            <img
              src={brewBarImg}
              alt="Two baristas at the sculptural stainless steel Foundré brew bar"
              className="fd-hero-img"
              style={{ transform: `translate3d(0, ${heroParallax}px, 0) scale(1.08)` }}
            />
            <div className="fd-hero-scrim" aria-hidden="true" />
            <div className="fd-hero-caption">
              <span>FIG. 01</span>
              <span>The Brew Bar</span>
            </div>
          </div>
        </section>

        {/* I. Sticky Dual Arc-Curved Option Wheel */}
        <OptionWheel items={INGREDIENTS} />

        {/* Feature Split: Botanical Specimen Showcase */}
        <section className="fd-split fd-feature">
          <div className="fd-feature-left" data-reveal>
            <p className="fd-eyebrow">
              <span className="fd-eyebrow-num">LAB</span>
              <span className="fd-eyebrow-rule" aria-hidden="true" />
              <span>Specimen Notes</span>
            </p>

            <h2 className="fd-feature-title">
              Precision extraction,{" "}
              <span className="fd-keyword">uncompromising</span> inputs.
            </h2>

            <div className="fd-specimen-tabs" role="tablist" aria-label="Featured specimens">
              {FEATURED_SPECIMENS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === specimenIdx}
                  className={`fd-specimen-tab ${idx === specimenIdx ? "is-active" : ""}`}
                  onClick={() => setSpecimenIdx(idx)}
                >
                  <span>{item.id}</span>
                  <span>{item.first}</span>
                </button>
              ))}
            </div>

            <div className="fd-specimen-panel" key={activeSpecimen.id}>
              <div className="fd-specimen-header">
                <span className="fd-specimen-num">NO. {activeSpecimen.id}</span>
                <span className="fd-specimen-cat">{activeSpecimen.category}</span>
              </div>
              <h3 className="fd-specimen-name">{activeSpecimen.name}</h3>
              <dl className="fd-specimen-meta">
                <div>
                  <dt>Origin</dt>
                  <dd>{activeSpecimen.origin}</dd>
                </div>
                <div>
                  <dt>Profile</dt>
                  <dd>{activeSpecimen.notes}</dd>
                </div>
              </dl>
              <p className="fd-specimen-resume">{activeSpecimen.resume}</p>
            </div>
          </div>

          <div className="fd-feature-right">
            <img
              src={vanillaImg}
              alt="Macro still life of Madagascar vanilla pods, roasted coffee beans, and espresso extraction"
              className="fd-feature-img"
              loading="lazy"
            />
            <div className="fd-feature-scrim" aria-hidden="true" />
            <div className="fd-hero-caption">
              <span>NO. 07</span>
              <span>Sava Vanilla · Espresso</span>
            </div>
          </div>
        </section>

        {/* II. The Study */}
        <section className="fd-split fd-study">
          <div className="fd-study-left" data-reveal>
            <p className="fd-eyebrow">
              <span className="fd-eyebrow-num">II</span>
              <span className="fd-eyebrow-rule" aria-hidden="true" />
              <span>The Study</span>
            </p>

            <h2 className="fd-study-title">
              Each of our ingredients has a{" "}
              <span className="fd-keyword">resume</span>.
            </h2>

            <p className="fd-study-body">
              Before anything earns a place behind the bar, it is documented like an archival specimen — traced to its harvest region, evaluated for volatile aroma clarity, and paired strictly by structural balance.
            </p>

            <ol className="fd-study-list">
              <li>
                <span className="fd-study-idx">01</span>
                <div>
                  <strong>Strict Admissions</strong>
                  <p>No syrups, shortcuts, or masked roast profiles.</p>
                </div>
              </li>
              <li>
                <span className="fd-study-idx">02</span>
                <div>
                  <strong>Origin Transparency</strong>
                  <p>Every nut, spice, fruit, and estate lot indexed by region.</p>
                </div>
              </li>
              <li>
                <span className="fd-study-idx">03</span>
                <div>
                  <strong>Live Craftsmanship</strong>
                  <p>Prepared openly on the central stainless steel island.</p>
                </div>
              </li>
            </ol>

            <Link to="/ledger" className="fd-bracket-btn fd-study-cta">
              [ Open The Ledger ]
            </Link>
          </div>

          <div className="fd-study-right">
            <div className="fd-artboard" data-reveal>
              <div className="fd-artboard-top">
                <span>FOUNDRÉ ARCHIVE</span>
                <span>STUDY 001</span>
              </div>
              <div className="fd-artboard-frame">
                <img
                  src={studyArtImg}
                  alt="Each of our ingredients has a resume — Foundré ingredient study 001"
                  loading="lazy"
                />
              </div>
              <div className="fd-artboard-bottom">
                <div>
                  <span className="fd-artboard-label">SPECIMEN PLATE</span>
                  <p className="fd-artboard-title">Botanicals, Seeds &amp; Roast</p>
                </div>
                <span className="fd-artboard-code">28.4595° N</span>
              </div>
            </div>
          </div>
        </section>

        {/* Centered Ornamental Pull Quote */}
        <section className="fd-quote-section">
          <div className="fd-quote-inner" data-reveal>
            <OrnamentRule />
            <blockquote className="fd-quote-text">
              “Calling <span className="fd-quote-brand">Foundré</span> a coffee shop{" "}
              <br className="fd-br-desktop" />
              is like calling an Aston Martin{" "}
              <br className="fd-br-desktop" />
              Vanquish GT a car.”
            </blockquote>
            <p className="fd-quote-tag">RIDICULOUS</p>
            <OrnamentRule />
          </div>
        </section>

        {/* III. Instagram Spotlight */}
        <section className="fd-insta">
          <div className="fd-insta-head" data-reveal>
            <p className="fd-eyebrow">
              <span className="fd-eyebrow-num">III</span>
              <span className="fd-eyebrow-rule" aria-hidden="true" />
              <span>Instagram</span>
            </p>
            <h2 className="fd-insta-title">
              <span className="fd-keyword">Spotlight</span>.
            </h2>

            <a
              href="https://www.instagram.com/foundre.experience"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow Foundré on Instagram, @foundre.experience"
              className="fd-insta-pill"
            >
              <span className="fd-insta-pill-icon">
                <InstagramIcon />
              </span>
              <span className="fd-insta-pill-copy">
                <span className="fd-insta-pill-label">Follow us on Instagram</span>
                <span className="fd-insta-pill-handle">@foundre.experience</span>
              </span>
              <span className="fd-insta-pill-arrow" aria-hidden="true">
                →
              </span>
            </a>
          </div>

          <div className="fd-insta-gallery">
            {GALLERY_ITEMS.map((item, i) => (
              <figure
                key={item.index}
                className="fd-gallery-card"
                data-reveal
                style={{ transitionDelay: `${i * 0.08}s` }}
              >
                <div className="fd-gallery-media">
                  <img src={item.src} alt={item.caption} loading="lazy" />
                </div>
                <figcaption className="fd-gallery-cap">
                  <span className="fd-gallery-idx">{item.index}</span>
                  <div>
                    <strong>{item.label}</strong>
                    <p>{item.caption}</p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      </main>

      {/* ----- Solid Black Footer ----- */}
      <footer className="fd-footer">
        <div className="fd-footer-mark" aria-hidden="true">
          Foundré
        </div>
        <div className="fd-footer-bar">
          <p>© 2026 Foundré. All rights reserved.</p>
          <nav aria-label="Policies">
            <ul className="fd-footer-pills">
              <li>
                <Link to="/terms-and-services">Terms and Services</Link>
              </li>
              <li>
                <Link to="/refund-and-return">Refund and Return</Link>
              </li>
              <li>
                <Link to="/privacy-policy">Privacy Policy</Link>
              </li>
            </ul>
          </nav>
        </div>
      </footer>
    </div>
  );
}
