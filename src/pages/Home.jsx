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
    <div className="fd-root relative min-h-screen bg-transparent text-[var(--color-text)]">
      <ClickSpark sparkCount={10} sparkRadius={18} />
      <CustomCursor />
      <AmbientCanvas />
      <SoundToggle />
      <Navbar visible={entered} hasSoundToggle />
      <EntryGate entered={entered} onEnter={enterSite} />

      <main
        className={`relative z-[2] [transition:opacity_0.7s_ease] ${
          entered ? "opacity-100" : "opacity-0"
        }`}
      >
        {/* 0. Split 50/50 Hero */}
        <section className="mt-20 grid min-h-[calc(100dvh-5rem)] grid-cols-1 md:grid-cols-2">
          <div className="flex flex-col px-8 pb-12 pt-8 sm:p-12 md:p-10 xl:px-20 xl:py-10">
            <div className="my-auto flex flex-col gap-9 py-6">
              <h1 className="m-0 font-serif text-[clamp(2.85rem,5.2vw,4.8rem)] font-light leading-[1.02] tracking-[-0.025em] text-[var(--color-text-strong)]">
                <span className="block overflow-hidden py-[0.08em]">
                  <span
                    className={`fd-clip-in block [transition:transform_1s_cubic-bezier(0.2,0.8,0.1,1)] ${
                      entered ? "translate-y-0" : "translate-y-[110%]"
                    }`}
                    style={{ transitionDelay: "0.08s" }}
                  >
                    The{" "}
                    <span className="font-normal italic text-[var(--color-primary)]">
                      craft
                    </span>{" "}
                    is
                    <br />
                    not the point.
                  </span>
                </span>
                <span className="block overflow-hidden py-[0.08em]">
                  <span
                    className={`fd-clip-in block [transition:transform_1s_cubic-bezier(0.2,0.8,0.1,1)] ${
                      entered ? "translate-y-0" : "translate-y-[110%]"
                    }`}
                    style={{ transitionDelay: "0.22s" }}
                  >
                    What’s behind it is.
                  </span>
                </span>
              </h1>

              <p
                className={`m-0 max-w-[34rem] text-[clamp(1.1rem,1.45vw,1.35rem)] font-light leading-[1.42] text-[var(--color-text-secondary)] [transition:opacity_0.9s_ease_0.45s,transform_0.9s_cubic-bezier(0.2,0.8,0.1,1)_0.45s] ${
                  entered ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                }`}
              >
                <span className="block">
                  Our ingredients have a very strict admissions process.
                </span>
                ‘Good enough’ doesn’t make the cut.
                <br />
                <br />
                And yes, we’re quite particular.
              </p>

              <div
                className={`flex items-center gap-4 pt-2 text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-[var(--color-text-muted)] [transition:opacity_0.9s_ease_0.65s] ${
                  entered ? "opacity-100" : "opacity-0"
                }`}
              >
                <span>Scroll to explore</span>
                <span
                  className="h-px flex-[0_0_2.5rem] bg-[var(--color-border-strong)]"
                  aria-hidden="true"
                />
                <Link
                  to="/menu"
                  className="text-[var(--color-primary)] hover:text-[var(--color-primary-hover)]"
                >
                  Explore Menu
                </Link>
              </div>
            </div>
          </div>

          <div className="relative min-h-[60vh] overflow-hidden bg-[var(--color-media-fallback)] md:min-h-full">
            <img
              src={brewBarImg}
              alt="Two baristas at the sculptural stainless steel VEDACHAL brew bar"
              className="absolute inset-x-0 -inset-y-[6%] block h-[112%] w-full object-cover will-change-transform"
              style={{ transform: `translate3d(0, ${heroParallax}px, 0) scale(1.08)` }}
            />
            <div
              className="pointer-events-none absolute inset-0 [background:var(--color-image-scrim)]"
              aria-hidden="true"
            />
            <div className="absolute bottom-6 left-7 right-7 flex justify-between text-[0.7rem] font-medium uppercase tracking-[0.28em] text-[var(--color-image-caption)]">
              <span>FIG. 01</span>
              <span>The Culinary Counter</span>
            </div>
          </div>
        </section>

        {/* I. Sticky Dual Counter-Rotating Option Wheel */}
        <OptionWheel items={INGREDIENTS} />

        {/* Feature Split: Botanical Specimen Showcase */}
        <section className="grid min-h-dvh grid-cols-1 border-t border-[var(--color-border)] md:grid-cols-2">
          <div
            className="flex flex-col justify-center gap-8 bg-[color-mix(in_srgb,var(--color-background)_88%,transparent)] px-8 py-20 lg:px-[4.5rem]"
            data-reveal
          >
            <p className="m-0 flex items-center gap-3 text-[0.78rem] font-semibold uppercase tracking-[0.3em] text-[var(--color-primary)]">
              <span className="tabular-nums opacity-[0.76]">LAB</span>
              <span
                className="inline-block h-px w-7 bg-[var(--color-primary-border)]"
                aria-hidden="true"
              />
              <span>Specimen Notes</span>
            </p>

            <h2 className="m-0 font-serif text-[clamp(2.4rem,4.2vw,3.9rem)] font-light leading-[1.05] tracking-[-0.025em] text-[var(--color-text-strong)]">
              Precision extraction,{" "}
              <span className="font-normal italic text-[var(--color-primary)]">
                uncompromising
              </span>{" "}
              inputs.
            </h2>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Featured specimens">
              {FEATURED_SPECIMENS.map((item, idx) => {
                const active = idx === specimenIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSpecimenIdx(idx)}
                    className={`inline-flex items-center gap-2 border px-[0.9rem] py-2 text-[0.72rem] font-semibold uppercase tracking-[0.16em] [transition:border-color_var(--transition-fast),color_var(--transition-fast),background-color_var(--transition-fast)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] ${
                      active
                        ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-[var(--color-primary-contrast)] hover:text-[var(--color-primary-contrast)]"
                        : "border-[var(--color-border)] bg-[var(--color-surface-elevated)] text-[var(--color-text-muted)]"
                    }`}
                  >
                    <span>{item.id}</span>
                    <span>{item.first}</span>
                  </button>
                );
              })}
            </div>

            <div
              key={activeSpecimen.id}
              className="border border-[var(--color-border)] bg-[var(--color-surface)] p-7 animate-[fdPanelFade_0.35s_ease] [transition:background-color_var(--transition-theme),border-color_var(--transition-theme)]"
            >
              <div className="mb-[0.85rem] flex justify-between text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-[var(--color-primary)]">
                <span>NO. {activeSpecimen.id}</span>
                <span className="text-[var(--color-text-muted)]">{activeSpecimen.category}</span>
              </div>
              <h3 className="mb-5 mt-0 font-serif text-[2.15rem] font-normal leading-[1.1] text-[var(--color-text-strong)]">
                {activeSpecimen.name}
              </h3>
              <dl className="mb-5 mt-0 grid grid-cols-[repeat(auto-fit,minmax(160px,1fr))] gap-4 border-y border-[var(--color-border)] py-4">
                <div>
                  <dt className="mb-[0.3rem] text-[0.66rem] font-semibold uppercase tracking-[0.22em] text-[var(--color-text-muted)]">
                    Origin
                  </dt>
                  <dd className="m-0 text-[0.9rem] font-normal text-[var(--color-text)]">
                    {activeSpecimen.origin}
                  </dd>
                </div>
                <div>
                  <dt className="mb-[0.3rem] text-[0.66rem] font-semibold uppercase tracking-[0.22em] text-[var(--color-text-muted)]">
                    Profile
                  </dt>
                  <dd className="m-0 text-[0.9rem] font-normal text-[var(--color-text)]">
                    {activeSpecimen.notes}
                  </dd>
                </div>
              </dl>
              <p className="m-0 text-[0.92rem] leading-[1.6] text-[var(--color-text-secondary)]">
                {activeSpecimen.resume}
              </p>
            </div>
          </div>

          <div className="group relative min-h-[60vh] overflow-hidden bg-[var(--color-media-fallback)]">
            <img
              src={vanillaImg}
              alt="Macro still life of Madagascar vanilla pods, roasted coffee beans, and espresso extraction"
              loading="lazy"
              className="absolute inset-0 block h-full w-full object-cover [transition:transform_1.2s_ease] group-hover:scale-[1.04]"
            />
            <div
              className="pointer-events-none absolute inset-0 [background:var(--color-image-scrim)]"
              aria-hidden="true"
            />
            <div className="absolute bottom-6 left-7 right-7 flex justify-between text-[0.7rem] font-medium uppercase tracking-[0.28em] text-[var(--color-image-caption)]">
              <span>NO. 07</span>
              <span>Sava Vanilla · House Extraction</span>
            </div>
          </div>
        </section>

        {/* II. The Study */}
        <section className="mt-24 grid min-h-dvh grid-cols-1 md:mt-32 md:grid-cols-2">
          <div
            className="flex flex-col justify-center gap-[1.85rem] px-8 py-[4.5rem] lg:px-[4.5rem] lg:py-20"
            data-reveal
          >
            <p className="m-0 flex items-center gap-3 text-[0.78rem] font-semibold uppercase tracking-[0.3em] text-[var(--color-primary)]">
              <span className="tabular-nums opacity-[0.76]">II</span>
              <span
                className="inline-block h-px w-7 bg-[var(--color-primary-border)]"
                aria-hidden="true"
              />
              <span>The Study</span>
            </p>

            <h2 className="m-0 font-serif text-[clamp(2.4rem,4.2vw,3.9rem)] font-light leading-[1.05] tracking-[-0.025em] text-[var(--color-text-strong)]">
              Each of our ingredients has a{" "}
              <span className="font-normal italic text-[var(--color-primary)]">
                resume
              </span>
              .
            </h2>

            <p className="m-0 max-w-[34rem] text-[1rem] leading-[1.7] text-[var(--color-text-secondary)]">
              Before anything earns a place behind the bar, it is documented like an archival specimen — traced to its harvest region, evaluated for volatile aroma clarity, and paired strictly by structural balance.
            </p>

            <ol className="my-2 flex list-none flex-col border-t border-[var(--color-border)] p-0">
              <li className="flex gap-5 border-b border-[var(--color-border)] py-[1.1rem]">
                <span className="pt-[0.15rem] text-[0.72rem] font-semibold tabular-nums tracking-[0.2em] text-[var(--color-primary)]">
                  01
                </span>
                <div>
                  <strong className="mb-[0.2rem] block text-[0.92rem] font-semibold text-[var(--color-text-strong)]">
                    Strict Admissions
                  </strong>
                  <p className="m-0 text-[0.88rem] text-[var(--color-text-muted)]">
                    No synthetic syrups, shortcuts, or masked flavors.
                  </p>
                </div>
              </li>
              <li className="flex gap-5 border-b border-[var(--color-border)] py-[1.1rem]">
                <span className="pt-[0.15rem] text-[0.72rem] font-semibold tabular-nums tracking-[0.2em] text-[var(--color-primary)]">
                  02
                </span>
                <div>
                  <strong className="mb-[0.2rem] block text-[0.92rem] font-semibold text-[var(--color-text-strong)]">
                    Origin Transparency
                  </strong>
                  <p className="m-0 text-[0.88rem] text-[var(--color-text-muted)]">
                    Every nut, spice, fruit, and estate lot indexed by region.
                  </p>
                </div>
              </li>
              <li className="flex gap-5 border-b border-[var(--color-border)] py-[1.1rem]">
                <span className="pt-[0.15rem] text-[0.72rem] font-semibold tabular-nums tracking-[0.2em] text-[var(--color-primary)]">
                  03
                </span>
                <div>
                  <strong className="mb-[0.2rem] block text-[0.92rem] font-semibold text-[var(--color-text-strong)]">
                    Live Craftsmanship
                  </strong>
                  <p className="m-0 text-[0.88rem] text-[var(--color-text-muted)]">
                    Prepared openly on the central stainless steel island.
                  </p>
                </div>
              </li>
            </ol>

            <Link
              to="/ledger"
              className="mt-2 inline-flex items-center justify-center self-start border border-[var(--color-primary)] bg-[var(--color-btn-bg)] px-8 py-4 text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-[var(--color-primary)] backdrop-blur-[6px] [transition:background-color_0.3s_ease,color_0.3s_ease,border-color_0.3s_ease] hover:border-[var(--color-btn-hover-bg)] hover:bg-[var(--color-btn-hover-bg)] hover:text-[var(--color-btn-hover-text)]"
            >
              [ Open The Ledger ]
            </Link>
          </div>

          <div className="flex items-center justify-center bg-[var(--color-mat)] p-[clamp(2rem,5vw,4.5rem)] [transition:background-color_var(--transition-theme)]">
            <div
              className="w-full max-w-[520px] border border-[var(--color-border)] bg-[var(--color-artboard)] p-6 [box-shadow:0_30px_60px_-30px_var(--color-shadow-strong)] [transition:background-color_var(--transition-theme),border-color_var(--transition-theme)]"
              data-reveal
            >
              <div className="flex justify-between border-b border-[var(--color-border)] pb-4 text-[0.65rem] font-semibold tracking-[0.28em] text-[var(--color-text-muted)]">
                <span>VEDACHAL ARCHIVE</span>
                <span>STUDY 001</span>
              </div>
              <div className="relative my-4 aspect-[3/4] overflow-hidden bg-[var(--color-surface)]">
                <img
                  src={studyArtImg}
                  alt="Each of our ingredients has a resume — VEDACHAL ingredient study 001"
                  loading="lazy"
                  className="block h-full w-full object-cover"
                />
              </div>
              <div className="flex items-end justify-between border-t border-[var(--color-border)] pt-4">
                <div>
                  <span className="block text-[0.62rem] font-semibold tracking-[0.24em] text-[var(--color-primary)]">
                    SPECIMEN PLATE
                  </span>
                  <p className="mb-0 mt-[0.2rem] font-serif text-[1.35rem] font-normal text-[var(--color-text-strong)]">
                    Botanicals, Spices &amp; Reserve
                  </p>
                </div>
                <span className="text-[0.65rem] tabular-nums tracking-[0.2em] text-[var(--color-text-muted)]">
                  28.4595° N
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Centered Ornamental Pull Quote */}
        <section className="w-full px-8 py-28 md:px-16 md:py-40">
          <div
            className="mx-auto flex max-w-[48rem] flex-col items-center text-center"
            data-reveal
          >
            <OrnamentRule />
            <blockquote className="mb-0 mt-10 text-balance font-serif text-[clamp(2rem,4.1vw,3.35rem)] font-light leading-[1.24] tracking-[-0.02em] text-[var(--color-text-strong)]">
              “Calling{" "}
              <span className="font-medium italic text-[var(--color-primary)]">
                VEDACHAL
              </span>{" "}
              a restaurant{" "}
              <br className="hidden md:block" />
              is like calling an Aston Martin{" "}
              <br className="hidden md:block" />
              Vanquish GT a car.”
            </blockquote>
            <p className="mb-10 mt-8 text-[0.78rem] font-medium uppercase tracking-[0.35em] text-[var(--color-primary)]">
              RIDICULOUS
            </p>
            <OrnamentRule />
          </div>
        </section>

        {/* III. Instagram Spotlight */}
        <section className="pb-32">
          <div className="px-8 md:px-16" data-reveal>
            <p className="m-0 flex items-center gap-3 text-[0.78rem] font-semibold uppercase tracking-[0.3em] text-[var(--color-primary)]">
              <span className="tabular-nums opacity-[0.76]">III</span>
              <span
                className="inline-block h-px w-7 bg-[var(--color-primary-border)]"
                aria-hidden="true"
              />
              <span>Instagram</span>
            </p>
            <h2 className="mb-0 mt-4 font-serif text-[clamp(3rem,5.5vw,4.4rem)] font-light leading-none tracking-[-0.025em] text-[var(--color-text-strong)]">
              <span className="font-normal italic text-[var(--color-primary)]">
                Spotlight
              </span>
              .
            </h2>

            <a
              href="https://www.instagram.com/foundre.experience"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow VEDACHAL on Instagram"
              className="group mt-8 inline-flex items-center gap-4 rounded-[var(--radius-pill)] border border-[var(--color-border-strong)] bg-[var(--color-surface-elevated)] py-2 pl-2 pr-6 [transition:background-color_0.3s_ease,border-color_0.3s_ease] hover:border-[var(--color-primary)] hover:bg-[var(--color-primary)]"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-[var(--radius-pill)] bg-[var(--color-text-strong)] text-[var(--color-background)] [transition:background-color_0.3s_ease,color_0.3s_ease] group-hover:bg-[var(--color-primary-contrast)] group-hover:text-[var(--color-primary)]">
                <InstagramIcon />
              </span>
              <span className="flex flex-col text-left leading-[1.2]">
                <span className="text-[0.72rem] font-semibold uppercase tracking-[0.25em] text-[var(--color-text-muted)] [transition:color_0.3s_ease] group-hover:text-[var(--color-primary-contrast)]">
                  Follow us on Instagram
                </span>
                <span className="mt-1 text-[0.98rem] font-light text-[var(--color-text-strong)] [transition:color_0.3s_ease] group-hover:text-[var(--color-primary-contrast)]">
                  @vedachal.experience
                </span>
              </span>
              <span
                className="ml-2 text-[var(--color-text-muted)] [transition:transform_0.3s_ease,color_0.3s_ease] group-hover:translate-x-1 group-hover:text-[var(--color-primary-contrast)]"
                aria-hidden="true"
              >
                →
              </span>
            </a>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 px-8 md:grid-cols-3 md:gap-8 md:px-16">
            {GALLERY_ITEMS.map((item, i) => (
              <figure
                key={item.index}
                className="group m-0"
                data-reveal
                style={{ transitionDelay: `${i * 0.08}s` }}
              >
                <div className="relative aspect-[4/3] overflow-hidden border border-[var(--color-border-subtle)] bg-[var(--color-surface)]">
                  <img
                    src={item.src}
                    alt={item.caption}
                    loading="lazy"
                    className="block h-full w-full object-cover [transition:transform_0.8s_cubic-bezier(0.2,0.8,0.1,1)] group-hover:scale-[1.05]"
                  />
                </div>
                <figcaption className="mt-4 flex gap-4 border-t border-[var(--color-border)] pt-4">
                  <span className="text-[0.7rem] font-semibold tabular-nums tracking-[0.2em] text-[var(--color-primary)]">
                    {item.index}
                  </span>
                  <div>
                    <strong className="mb-[0.2rem] block text-[0.9rem] font-semibold text-[var(--color-text-strong)]">
                      {item.label}
                    </strong>
                    <p className="m-0 text-[0.82rem] leading-[1.45] text-[var(--color-text-muted)]">
                      {item.caption}
                    </p>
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
