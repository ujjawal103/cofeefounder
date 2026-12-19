import { useEffect, useMemo, useRef, useState } from "react";
import AmbientCanvas from "../components/AmbientCanvas.jsx";
import ClickSpark from "../components/ClickSpark.jsx";
import CustomCursor from "../components/CustomCursor.jsx";
import Navbar from "../components/Navbar.jsx";
import SiteFooter from "../components/SiteFooter.jsx";
import LedgerModal from "../components/ledger/LedgerModal.jsx";
import LedgerTile from "../components/ledger/LedgerTile.jsx";
import { getLedgerArchive } from "../services/ledgerService.js";

export default function Ledger() {
  const [categories, setCategories] = useState(["All"]);
  const [entries, setEntries] = useState([]);
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [activeEntry, setActiveEntry] = useState(null);
  const [loading, setLoading] = useState(true);
  const searchRef = useRef(null);

  useEffect(() => {
    let active = true;
    getLedgerArchive().then((data) => {
      if (!active) return;
      setCategories(data.categories);
      setEntries(data.entries);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (
        e.key === "/" &&
        document.activeElement?.tagName !== "INPUT" &&
        document.activeElement?.tagName !== "TEXTAREA" &&
        !activeEntry
      ) {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeEntry]);

  const counts = useMemo(() => {
    const map = { All: entries.length };
    entries.forEach((entry) => {
      map[entry.category] = (map[entry.category] || 0) + 1;
    });
    return map;
  }, [entries]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return entries.filter((entry) => {
      const catOk = category === "All" || entry.category === category;
      const qOk =
        !q ||
        entry.name.toLowerCase().includes(q) ||
        entry.origin.toLowerCase().includes(q) ||
        entry.notes.toLowerCase().includes(q) ||
        entry.code.toLowerCase().includes(q) ||
        entry.category.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [entries, category, query]);

  const isDefaultView = category === "All" && !query.trim() && entries.length > 0;
  const standingEntry = entries.find((e) => e.featured) || entries[0];
  const archiveEntries =
    isDefaultView && standingEntry
      ? filtered.filter((e) => e.id !== standingEntry.id)
      : filtered;

  return (
    <div className="fd-page relative min-h-screen bg-transparent text-[var(--color-text)]">
      <ClickSpark sparkCount={10} sparkRadius={18} />
      <CustomCursor />
      <AmbientCanvas />
      <Navbar />

      <main className="relative z-[2] mx-auto max-w-[1320px] px-8 pb-[6.5rem] pt-[8.5rem] md:px-16 md:pb-[7.5rem] md:pt-36">
        <section>
          <p className="m-0 flex items-center gap-3 text-[0.78rem] font-semibold uppercase tracking-[0.3em] text-[var(--color-primary)]">
            <span className="tabular-nums opacity-[0.76]">00</span>
            <span
              className="inline-block h-px w-7 bg-[var(--color-primary-border)]"
              aria-hidden="true"
            />
            <span>The Ledger</span>
          </p>
          <h1 className="mt-4 font-serif text-[clamp(2.8rem,5.5vw,4.9rem)] font-light leading-[1.02] tracking-[-0.025em] text-[var(--color-text-strong)]">
            Everything{" "}
            <span className="font-normal italic text-[var(--color-primary)]">
              counted
            </span>
            .
          </h1>
          <p className="mt-5 max-w-[42rem] text-[1rem] leading-[1.65] text-[var(--color-text-muted)]">
            Every ingredient VEDACHAL keeps on the counter, entered by hand — where it comes from and what it tastes like. Nothing is on the menu that isn’t in here first.
          </p>

          <div className="mt-10 flex flex-col gap-4 border-b border-[var(--color-border)] pb-6 min-[720px]:flex-row min-[720px]:items-center min-[720px]:justify-between">
            <div className="relative w-full max-w-[400px]">
              <input
                ref={searchRef}
                type="search"
                placeholder="Search the ledger"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search the ledger"
                className="w-full rounded-[var(--radius-pill)] border border-[var(--color-input-border)] bg-[var(--color-input-bg)] py-[0.72rem] pl-5 pr-12 text-[0.9rem] text-[var(--color-text)] outline-none placeholder:text-[var(--color-text-muted)] [transition:border-color_var(--transition-fast),box-shadow_var(--transition-fast),background-color_var(--transition-theme)] focus:border-[var(--color-primary)] focus:[box-shadow:0_0_0_3px_var(--color-focus-ring)]"
              />
              <kbd
                aria-hidden="true"
                className="pointer-events-none absolute right-[0.9rem] top-1/2 grid h-[1.4rem] w-[1.4rem] -translate-y-1/2 place-items-center rounded border border-[var(--color-border-strong)] font-sans text-[0.7rem] text-[var(--color-text-muted)]"
              >
                /
              </kbd>
            </div>
            <p className="m-0 text-[0.74rem] font-semibold uppercase tabular-nums tracking-[0.2em] text-[var(--color-text-muted)]">
              {filtered.length} {filtered.length === 1 ? "record" : "records"} in the archive
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-[0.55rem]" role="tablist" aria-label="Filter by category">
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
                  <span>{cat}</span>
                  <span
                    className={`tabular-nums ${active ? "opacity-[0.85]" : "opacity-60"}`}
                  >
                    {String(counts[cat] || 0).padStart(2, "0")}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {loading ? (
          <section className="mt-16">
            <p className="m-0 text-[0.74rem] font-semibold uppercase tabular-nums tracking-[0.2em] text-[var(--color-text-muted)]">
              Loading archive...
            </p>
          </section>
        ) : (
          <>
            {isDefaultView && standingEntry && (
              <section className="mt-12" aria-label="Plate I: The Standing Entry">
                <div className="grid grid-cols-1 gap-10 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-[clamp(1.75rem,4vw,3.25rem)] [box-shadow:0_24px_60px_-36px_var(--color-shadow-strong)] [transition:background-color_var(--transition-theme),border-color_var(--transition-theme)] min-[860px]:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] min-[860px]:items-center">
                  <div className="flex flex-col gap-5">
                    <p className="m-0 flex items-center gap-3 text-[0.78rem] font-semibold uppercase tracking-[0.3em] text-[var(--color-primary)]">
                      <span className="tabular-nums opacity-[0.76]">Plate I</span>
                      <span
                        className="inline-block h-px w-7 bg-[var(--color-primary-border)]"
                        aria-hidden="true"
                      />
                      <span>The Standing Entry</span>
                    </p>
                    <h2 className="m-0 font-serif text-[clamp(2.4rem,4.5vw,3.8rem)] font-light leading-[1.03] tracking-[-0.02em] text-[var(--color-text-strong)]">
                      {standingEntry.name}
                    </h2>
                    <p className="m-0 max-w-[30rem] text-[1rem] leading-[1.6] text-[var(--color-text-secondary)]">
                      {standingEntry.notes}
                    </p>
                    <button
                      type="button"
                      onClick={() => setActiveEntry(standingEntry)}
                      className="mt-2 inline-flex items-center justify-center self-start border border-[var(--color-primary)] bg-[var(--color-btn-bg)] px-8 py-4 text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-[var(--color-primary)] backdrop-blur-[6px] [transition:background-color_0.3s_ease,color_0.3s_ease,border-color_0.3s_ease] hover:border-[var(--color-btn-hover-bg)] hover:bg-[var(--color-btn-hover-bg)] hover:text-[var(--color-btn-hover-text)]"
                    >
                      [ Read the full entry ]
                    </button>
                  </div>

                  <div className="relative border-t border-[var(--color-border)] pt-7 min-[860px]:border-l min-[860px]:border-t-0 min-[860px]:pl-10 min-[860px]:pt-0">
                    <div
                      className="mb-7 h-16 w-16 rounded-full opacity-[0.85]"
                      style={{ background: standingEntry.tone }}
                      aria-hidden="true"
                    />
                    <dl className="m-0 grid grid-cols-[repeat(auto-fit,minmax(120px,1fr))] gap-5">
                      <div>
                        <dt className="mb-[0.3rem] text-[0.64rem] font-semibold uppercase tracking-[0.22em] text-[var(--color-text-muted)]">
                          Country of Origin
                        </dt>
                        <dd className="m-0 text-[0.98rem] font-medium text-[var(--color-text-strong)]">
                          {standingEntry.origin}
                        </dd>
                      </div>
                      <div>
                        <dt className="mb-[0.3rem] text-[0.64rem] font-semibold uppercase tracking-[0.22em] text-[var(--color-text-muted)]">
                          Category
                        </dt>
                        <dd className="m-0 text-[0.98rem] font-medium text-[var(--color-text-strong)]">
                          {standingEntry.category}
                        </dd>
                      </div>
                      <div>
                        <dt className="mb-[0.3rem] text-[0.64rem] font-semibold uppercase tracking-[0.22em] text-[var(--color-text-muted)]">
                          Code
                        </dt>
                        <dd className="m-0 font-serif text-[1.2rem] tracking-[0.1em] text-[var(--color-primary)]">
                          {standingEntry.code}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </div>
              </section>
            )}

            <section className="mt-16" aria-label="The Full Archive">
              <div className="mb-7 flex items-baseline justify-between border-b border-[var(--color-border)] pb-4">
                <h2 className="m-0 font-serif text-[clamp(1.75rem,3vw,2.35rem)] font-light text-[var(--color-text-strong)]">
                  The Full Archive
                </h2>
                <span className="text-[0.72rem] font-semibold uppercase tabular-nums tracking-[0.2em] text-[var(--color-primary)]">
                  {archiveEntries.length}{" "}
                  {archiveEntries.length === 1 ? "entry" : "entries"}
                </span>
              </div>

              {archiveEntries.length > 0 ? (
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
                  {archiveEntries.map((entry) => (
                    <LedgerTile key={entry.id} entry={entry} onOpen={setActiveEntry} />
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center gap-5 rounded-[var(--radius-lg)] border border-dashed border-[var(--color-border-strong)] px-8 py-16 text-center text-[var(--color-text-muted)]">
                  <p className="m-0">No archive entries match “{query}”.</p>
                  <button
                    type="button"
                    onClick={() => {
                      setQuery("");
                      setCategory("All");
                    }}
                    className="inline-flex items-center justify-center border border-[var(--color-primary)] bg-[var(--color-btn-bg)] px-8 py-4 text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-[var(--color-primary)] backdrop-blur-[6px] [transition:background-color_0.3s_ease,color_0.3s_ease,border-color_0.3s_ease] hover:border-[var(--color-btn-hover-bg)] hover:bg-[var(--color-btn-hover-bg)] hover:text-[var(--color-btn-hover-text)]"
                  >
                    [ Clear Filters ]
                  </button>
                </div>
              )}
            </section>
          </>
        )}
      </main>

      <SiteFooter />
      <LedgerModal entry={activeEntry} onClose={() => setActiveEntry(null)} />
    </div>
  );
}
