import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import AmbientCanvas from "../components/AmbientCanvas.jsx";
import ClickSpark from "../components/ClickSpark.jsx";
import CustomCursor from "../components/CustomCursor.jsx";
import Navbar from "../components/Navbar.jsx";
import SiteFooter from "../components/SiteFooter.jsx";
import AllMenuRows, { ALL_MENU_DISHES } from "../components/menu/AllMenuRows.jsx";
import MenuHero from "../components/menu/MenuHero.jsx";

export default function Menu() {
  const prefersReduced = useReducedMotion();
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(ALL_MENU_DISHES.map((d) => d.category)));
    return ["All", ...unique];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_MENU_DISHES.filter((item) => {
      const catOk = category === "All" || item.category === category;
      const qOk =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.notes.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [category, query]);

  return (
    <div className="fd-page relative min-h-screen bg-transparent text-[var(--color-text)]">
      <ClickSpark sparkCount={10} sparkRadius={18} />
      <CustomCursor />
      <AmbientCanvas />
      <Navbar />

      <MenuHero />

      <main className="relative z-[2] pb-[6.5rem] pt-16 md:pb-[7.5rem] md:pt-20">
        <section className="mx-auto max-w-[1320px] px-6 text-center sm:px-10 md:px-16">
          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="m-0 inline-flex items-center justify-center gap-3 text-[0.72rem] font-semibold uppercase tracking-[0.3em] text-[var(--color-primary)]"
          >
            <span
              className="inline-block h-px w-6 bg-[var(--color-primary-border)]"
              aria-hidden="true"
            />
            <span>All Menu</span>
            <span
              className="inline-block h-px w-6 bg-[var(--color-primary-border)]"
              aria-hidden="true"
            />
          </motion.p>

          <motion.h2
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-3 font-serif text-[clamp(1.85rem,3.6vw,3.1rem)] font-light leading-[1.1] tracking-[-0.02em] text-[var(--color-text-strong)]"
          >
            Every course,{" "}
            <motion.span
              animate={
                prefersReduced
                  ? undefined
                  : { opacity: [0.78, 1, 0.78] }
              }
              transition={{
                duration: 4.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="font-normal italic text-[var(--color-primary)]"
            >
              curated
            </motion.span>{" "}
            in motion.
          </motion.h2>

          <div className="mx-auto mt-8 flex max-w-[920px] flex-col items-center justify-center gap-3.5 border-b border-[var(--color-border)] pb-5 sm:flex-row">
            <div className="relative w-full max-w-[360px]">
              <input
                type="search"
                placeholder="Search dishes, courses, or notes"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search menu"
                className="w-full rounded-[var(--radius-pill)] border border-[var(--color-input-border)] bg-[var(--color-input-bg)] py-[0.65rem] pl-5 pr-5 text-[0.88rem] text-[var(--color-text)] outline-none placeholder:text-[var(--color-text-muted)] [transition:border-color_var(--transition-fast),box-shadow_var(--transition-fast),background-color_var(--transition-theme)] focus:border-[var(--color-primary)] focus:[box-shadow:0_0_0_3px_var(--color-focus-ring)]"
              />
            </div>
            <p className="m-0 shrink-0 text-[0.7rem] font-semibold uppercase tabular-nums tracking-[0.2em] text-[var(--color-text-muted)]">
              {filtered.length} {filtered.length === 1 ? "dish" : "dishes"}
            </p>
          </div>

          <div
            className="mt-5 flex flex-wrap justify-center gap-[0.55rem]"
            role="tablist"
            aria-label="Menu categories"
          >
            {categories.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(cat)}
                  className={`inline-flex items-center gap-2 rounded-[var(--radius-pill)] border px-[0.95rem] py-[0.45rem] text-[0.72rem] font-semibold uppercase tracking-[0.14em] [transition:border-color_var(--transition-fast),color_var(--transition-fast),background-color_var(--transition-fast)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] ${
                    active
                      ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-[var(--color-primary-contrast)] hover:text-[var(--color-primary-contrast)]"
                      : "border-[var(--color-border)] bg-[var(--color-surface-elevated)] text-[var(--color-text-muted)]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </section>

        <section className="mx-auto mt-14 max-w-[1600px]">
          <AllMenuRows items={filtered} onSelect={setSelected} />
        </section>
      </main>

      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setSelected(null)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[var(--color-overlay)] p-5 backdrop-blur-[8px] animate-[fdModalFade_0.25s_ease]"
        >
          <div
            style={{ "--card-tone": selected.tone }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-[580px] overflow-y-auto rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[color-mix(in_srgb,var(--card-tone,var(--color-primary))_var(--color-card-tint-mix),var(--color-surface-elevated))] p-[clamp(1.5rem,4vw,2.5rem)] text-[var(--color-text)] [box-shadow:0_32px_80px_-24px_var(--color-shadow-modal)]"
          >
            <div className="flex items-center justify-between border-b border-[var(--color-border)] pb-4">
              <span className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-[var(--color-primary)]">
                {selected.category}
              </span>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-[var(--color-text-muted)] [transition:color_var(--transition-fast)] hover:text-[var(--color-primary)]"
              >
                [ Close ]
              </button>
            </div>

            <div className="my-6 flex justify-center">
              <div className="h-44 w-44 overflow-hidden rounded-full border border-[var(--color-primary-border)] bg-[var(--color-surface-elevated)] [box-shadow:0_20px_44px_-20px_var(--color-shadow-strong)]">
                <img
                  src={selected.image}
                  alt={selected.title}
                  className="h-full w-full scale-[1.12] object-cover object-center"
                />
              </div>
            </div>

            <h2 className="mb-4 mt-0 text-center font-serif text-[clamp(1.9rem,4vw,2.6rem)] font-normal leading-[1.06] text-[var(--color-text-strong)]">
              {selected.title}
            </h2>
            <p className="mx-auto my-0 max-w-[30rem] text-center text-[0.98rem] leading-[1.6] text-[var(--color-text-secondary)]">
              {selected.description}
            </p>

            <dl className="m-0 mt-6 grid grid-cols-1 gap-4 border-t border-[var(--color-border)] pt-5 sm:grid-cols-2">
              <div>
                <dt className="mb-[0.25rem] text-[0.64rem] font-semibold uppercase tracking-[0.22em] text-[var(--color-text-muted)]">
                  Presentation
                </dt>
                <dd className="m-0 text-[0.92rem] leading-[1.55] text-[var(--color-text-secondary)]">
                  {selected.served}
                </dd>
              </div>
              <div>
                <dt className="mb-[0.25rem] text-[0.64rem] font-semibold uppercase tracking-[0.22em] text-[var(--color-text-muted)]">
                  Tasting Notes
                </dt>
                <dd className="m-0 text-[0.92rem] leading-[1.55] text-[var(--color-text-secondary)]">
                  {selected.notes}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      )}

      <SiteFooter />
    </div>
  );
}
