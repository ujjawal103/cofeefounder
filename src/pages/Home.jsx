import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AmbientCanvas from "../components/AmbientCanvas.jsx";
import ClickSpark from "../components/ClickSpark.jsx";
import CustomCursor from "../components/CustomCursor.jsx";
import Navbar from "../components/Navbar.jsx";
import OrnamentRule from "../components/OrnamentRule.jsx";
import SiteFooter from "../components/SiteFooter.jsx";
import EntryGate from "../components/home/EntryGate.jsx";
import OptionWheel from "../components/home/OptionWheel.jsx";
import SoundToggle from "../components/home/SoundToggle.jsx";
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
  const [specimenIdx, setSpecimenIdx] = useState(0);
  const [heroScroll, setHeroScroll] = useState(0);

  const activeSpecimen = FEATURED_SPECIMENS[specimenIdx];

  useEffect(() => {
    document.body.style.overflow = entered ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [entered]);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setHeroScroll(window.scrollY));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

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

  const enterSite = () => {
    setEntered(true);
    window.scrollTo(0, 0);
  };

  const heroParallax = Math.min(heroScroll * 0.14, 90);

  return (
    <div className="fd-root">
      <ClickSpark sparkColor="#6e4a29" sparkCount={10} sparkRadius={18} />
      <CustomCursor />
      <AmbientCanvas />
      <SoundToggle />
      <Navbar visible={entered} hasSoundToggle />
      <EntryGate entered={entered} onEnter={enterSite} />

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
                <Link to="/menu" className="fd-hero-meta-link">
                  Explore Menu
                </Link>
              </div>
            </div>
          </div>

          <div className="fd-hero-right">
            <img
              src={brewBarImg}
              alt="Two baristas at the sculptural stainless steel VEDACHAL brew bar"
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

        {/* I. Sticky Dual Counter-Rotating Option Wheel */}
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
                <span>VEDACHAL ARCHIVE</span>
                <span>STUDY 001</span>
              </div>
              <div className="fd-artboard-frame">
                <img
                  src={studyArtImg}
                  alt="Each of our ingredients has a resume — VEDACHAL ingredient study 001"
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
              “Calling <span className="fd-quote-brand">VEDACHAL</span> a coffee shop{" "}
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
              aria-label="Follow VEDACHAL on Instagram"
              className="fd-insta-pill"
            >
              <span className="fd-insta-pill-icon">
                <InstagramIcon />
              </span>
              <span className="fd-insta-pill-copy">
                <span className="fd-insta-pill-label">Follow us on Instagram</span>
                <span className="fd-insta-pill-handle">@vedachal.experience</span>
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

      <SiteFooter />
    </div>
  );
}
