import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import AmbientCanvas from "../components/AmbientCanvas.jsx";
import ClickSpark from "../components/ClickSpark.jsx";
import CustomCursor from "../components/CustomCursor.jsx";
import Navbar from "../components/Navbar.jsx";
import OrnamentRule from "../components/OrnamentRule.jsx";
import SiteFooter from "../components/SiteFooter.jsx";
import EntryGate from "../components/home/EntryGate.jsx";
import HeroCarousel from "../components/home/HeroCarousel.jsx";
import HeroHeadline from "../components/home/HeroHeadline.jsx";
import MarqueeShowcase from "../components/home/MarqueeShowcase.jsx";
import OptionWheel from "../components/home/OptionWheel.jsx";
import SoundToggle from "../components/home/SoundToggle.jsx";
import { INGREDIENTS } from "../data/ingredients.js";

import studyArtImg from "../assets/study-artboard.jpg";
import islandImg from "../assets/experience-island.jpg";
import pouroverImg from "../assets/pourover.jpg";
import tinsImg from "../assets/coffee-tins.jpg";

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
  const [heroScroll, setHeroScroll] = useState(0);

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
        className={`relative z-[2] [transition:opacity_0.7s_ease] ${entered ? "opacity-100" : "opacity-0"
          }`}
      >
        {/* 0. Split 50/50 Hero */}
        <section className="mt-20 grid min-h-[calc(100dvh-5rem)] grid-cols-1 md:grid-cols-2">
          <div className="flex flex-col px-8 pb-12 pt-8 sm:p-12 md:p-10 xl:px-20 xl:py-10">
            <div className="my-auto flex flex-col gap-9 py-6">
              <HeroHeadline entered={entered} />

              <p
                className={`m-0 max-w-[34rem] text-[clamp(1.1rem,1.45vw,1.35rem)] font-light leading-[1.42] text-[var(--color-text-secondary)] [transition:opacity_0.9s_ease_0.45s,transform_0.9s_cubic-bezier(0.2,0.8,0.1,1)_0.45s] ${entered ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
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
                className={`flex items-center gap-4 pt-2 text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-[var(--color-text-muted)] [transition:opacity_0.9s_ease_0.65s] ${entered ? "opacity-100" : "opacity-0"
                  }`}
              >
                <span>Scroll to explore</span>
                <span
                  className="h-px flex-[0_0_2.5rem] bg-[var(--color-border-strong)]"
                  aria-hidden="true"
                />
                <Link
                  to="/menu"
                  className="group relative inline-flex items-center gap-2 pb-1 text-[var(--color-primary)] [transition:color_0.3s_ease] hover:text-[var(--color-primary-hover)] active:opacity-80"
                >
                  <span>Explore Menu</span>
                  <ArrowRight
                    size={13}
                    strokeWidth={1.8}
                    aria-hidden="true"
                    className="-translate-x-0.5 opacity-75 [transition:transform_0.35s_cubic-bezier(0.22,1,0.36,1),opacity_0.35s_ease] group-hover:translate-x-1 group-hover:opacity-100"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-0 left-0 right-0 h-px origin-right scale-x-[0.3] bg-[var(--color-primary)] opacity-60 [transition:transform_0.45s_cubic-bezier(0.22,1,0.36,1),opacity_0.3s_ease] group-hover:origin-left group-hover:scale-x-100 group-hover:opacity-100"
                  />
                </Link>
              </div>
            </div>
          </div>

          <HeroCarousel heroParallax={heroParallax} active={entered} />
        </section>

        {/* I. Sticky Dual Counter-Rotating Option Wheel */}
        <OptionWheel items={INGREDIENTS} />

        {/* Editorial Infinite Marquee + Stationary Culinary Showcase */}
        <MarqueeShowcase />



        {/* II. The Vedachal Experience */}
        <section className="relative mt-24 overflow-hidden px-6 py-24 md:mt-32 md:px-16 md:py-36">

          {/* Editorial Header */}
          <div
            className="mx-auto mb-16 max-w-[1500px]"
            data-reveal
          >
            <div className="mb-10 flex items-center justify-between border-b border-[var(--color-border)] pb-5">
              <div className="flex items-center gap-4">
                <span className="text-[0.72rem] font-semibold tracking-[0.25em] text-[var(--color-primary)]">
                  II / THE EXPERIENCE
                </span>
                <span className="h-px w-10 bg-[var(--color-primary-border)]" />
                <span className="hidden text-[0.65rem] uppercase tracking-[0.25em] text-[var(--color-text-muted)] sm:inline">
                  A Different Way to Experience Hospitality
                </span>
              </div>

              <span className="font-serif text-sm italic text-[var(--color-text-muted)]">
                Est. in Experience
              </span>
            </div>

            <div className="grid items-end gap-8 md:grid-cols-[1.35fr_0.65fr]">

              <h2 className="m-0 max-w-[850px] font-serif text-[clamp(3rem,7vw,6.8rem)] font-light leading-[0.98] tracking-[-0.055em] text-[var(--color-text-strong)]">
                More than a place.
                <br />
                <span className="italic text-[var(--color-primary)]">
                  A feeling
                </span>{" "}
                worth returning to.
              </h2>

              <p className="mb-2 max-w-[360px] text-[0.95rem] leading-[1.9] text-[var(--color-text-secondary)] md:justify-self-end">
                We believe the finest experiences are made of many things —
                remarkable flavours, thoughtful spaces, and the moments
                people share around a table.
              </p>

            </div>
          </div>

          {/* Cinematic Editorial Image */}
          <div
            className="relative mx-auto max-w-[1500px]"
            data-reveal
          >
            <div className="relative min-h-[480px] overflow-hidden bg-[var(--color-mat)] md:min-h-[680px]">

              <img
                src={studyArtImg}
                alt="The art of culinary experiences and hospitality at Vedachal"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1800ms] ease-out hover:scale-[1.025]"
              />

              {/* Image atmosphere */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-black/10 to-transparent" />

              <div className="absolute left-6 top-7 flex items-center gap-3 text-white/80 md:left-12 md:top-12">
                <span className="h-px w-8 bg-[var(--color-primary)]" />
                <span className="text-[0.65rem] font-semibold uppercase tracking-[0.3em]">
                  The Vedachal Perspective
                </span>
              </div>

              <div className="absolute bottom-8 left-6 max-w-[620px] text-white md:bottom-14 md:left-12">
                <span className="mb-4 block text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-white/70">
                  BEYOND THE ORDINARY
                </span>

                <p className="m-0 font-serif text-[clamp(2.3rem,5vw,4.8rem)] font-light leading-[1.08] tracking-[-0.03em]">
                  Every detail has a place.
                  <br />
                  Every moment has a purpose.
                </p>
              </div>

              <div className="absolute bottom-8 right-6 hidden text-right text-white/75 md:bottom-14 md:right-12 md:block">
                <span className="block text-[0.62rem] tracking-[0.28em]">
                  VEDACHAL
                </span>
                <span className="mt-2 block font-serif text-sm italic">
                  Food · Space · People
                </span>
              </div>

            </div>

            {/* Overlapping editorial note */}
            <div className="relative z-10 -mt-5 ml-auto w-[92%] border border-[var(--color-border)] bg-[var(--color-artboard)] p-6 shadow-[0_25px_60px_-35px_var(--color-shadow-strong)] md:-mt-16 md:w-[55%] md:p-10">

              <div className="flex items-start justify-between gap-5">

                <div>
                  <span className="mb-4 block text-[0.62rem] font-semibold uppercase tracking-[0.3em] text-[var(--color-primary)]">
                    OUR BELIEF
                  </span>

                  <p className="m-0 max-w-[550px] font-serif text-[clamp(1.45rem,2.5vw,2.25rem)] font-light leading-[1.35] text-[var(--color-text-strong)]">
                    The best memories are rarely just about the food.
                    They're about{" "}
                    <span className="italic text-[var(--color-primary)]">
                      everything around it.
                    </span>
                  </p>
                </div>

                <span className="hidden font-serif text-5xl italic text-[var(--color-primary)] opacity-50 sm:block">
                  II.
                </span>

              </div>

            </div>
          </div>

          {/* Three Brand Pillars */}
          <div className="mx-auto mt-24 grid max-w-[1500px] grid-cols-1 border-t border-[var(--color-border)] md:mt-32 md:grid-cols-3">

            <div className="group border-b border-[var(--color-border)] py-9 md:border-b-0 md:border-r md:pr-10">
              <span className="mb-7 block text-[0.65rem] font-semibold tracking-[0.25em] text-[var(--color-primary)]">
                01 — THE CULINARY
              </span>

              <h3 className="mb-4 font-serif text-3xl font-light text-[var(--color-text-strong)] transition-colors duration-300 group-hover:text-[var(--color-primary)]">
                Flavour with character.
              </h3>

              <p className="m-0 max-w-[340px] text-sm leading-[1.8] text-[var(--color-text-muted)]">
                Thoughtfully imagined food and beverages, made to turn
                an ordinary meal into something worth remembering.
              </p>
            </div>

            <div className="group border-b border-[var(--color-border)] py-9 md:border-b-0 md:border-r md:px-10">
              <span className="mb-7 block text-[0.65rem] font-semibold tracking-[0.25em] text-[var(--color-primary)]">
                02 — THE SPACE
              </span>

              <h3 className="mb-4 font-serif text-3xl font-light text-[var(--color-text-strong)] transition-colors duration-300 group-hover:text-[var(--color-primary)]">
                Atmosphere with purpose.
              </h3>

              <p className="m-0 max-w-[340px] text-sm leading-[1.8] text-[var(--color-text-muted)]">
                Spaces imagined for different occasions, from relaxed
                cafe moments to memorable fine dining.
              </p>
            </div>

            <div className="group py-9 md:pl-10">
              <span className="mb-7 block text-[0.65rem] font-semibold tracking-[0.25em] text-[var(--color-primary)]">
                03 — THE HOSPITALITY
              </span>

              <h3 className="mb-4 font-serif text-3xl font-light text-[var(--color-text-strong)] transition-colors duration-300 group-hover:text-[var(--color-primary)]">
                Moments that connect.
              </h3>

              <p className="m-0 max-w-[340px] text-sm leading-[1.8] text-[var(--color-text-muted)]">
                Thoughtful service and welcoming experiences that
                bring people together, one visit at a time.
              </p>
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
