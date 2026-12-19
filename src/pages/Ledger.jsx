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
    <div className="fd-page">
      <ClickSpark sparkColor="#6e4a29" sparkCount={10} sparkRadius={18} />
      <CustomCursor />
      <AmbientCanvas />
      <Navbar />

      <main className="fd-ledger">
        <section className="fd-ledger-head">
          <p className="fd-eyebrow">
            <span className="fd-eyebrow-num">00</span>
            <span className="fd-eyebrow-rule" aria-hidden="true" />
            <span>The Ledger</span>
          </p>
          <h1 className="fd-ledger-title">
            Everything <span className="fd-keyword">counted</span>.
          </h1>
          <p className="fd-ledger-sub">
            Every ingredient VEDACHAL keeps on the counter, entered by hand — where it comes from and what it tastes like. Nothing is on the menu that isn’t in here first.
          </p>

          <div className="fd-ledger-searchbar">
            <div className="fd-search-field">
              <input
                ref={searchRef}
                type="search"
                className="fd-ledger-search"
                placeholder="Search the ledger"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search the ledger"
              />
              <kbd className="fd-search-kbd" aria-hidden="true">
                /
              </kbd>
            </div>
            <p className="fd-ledger-record-count">
              {filtered.length} {filtered.length === 1 ? "record" : "records"} in the archive
            </p>
          </div>

          <div className="fd-ledger-tabs" role="tablist" aria-label="Filter by category">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={category === cat}
                className={`fd-ledger-tab ${category === cat ? "is-active" : ""}`}
                onClick={() => setCategory(cat)}
              >
                <span>{cat}</span>
                <span className="fd-ledger-tab-num">
                  {String(counts[cat] || 0).padStart(2, "0")}
                </span>
              </button>
            ))}
          </div>
        </section>

        {loading ? (
          <section className="fd-archive">
            <p className="fd-ledger-record-count">Loading archive...</p>
          </section>
        ) : (
          <>
            {isDefaultView && standingEntry && (
              <section className="fd-standing" aria-label="Plate I: The Standing Entry">
                <div className="fd-standing-card">
                  <div className="fd-standing-left">
                    <p className="fd-eyebrow">
                      <span className="fd-eyebrow-num">Plate I</span>
                      <span className="fd-eyebrow-rule" aria-hidden="true" />
                      <span>The Standing Entry</span>
                    </p>
                    <h2 className="fd-standing-title">{standingEntry.name}</h2>
                    <p className="fd-standing-notes">{standingEntry.notes}</p>
                    <button
                      type="button"
                      className="fd-bracket-btn fd-standing-btn"
                      onClick={() => setActiveEntry(standingEntry)}
                    >
                      [ Read the full entry ]
                    </button>
                  </div>

                  <div className="fd-standing-right">
                    <div
                      className="fd-standing-orb"
                      style={{ background: standingEntry.tone }}
                      aria-hidden="true"
                    />
                    <dl className="fd-standing-meta">
                      <div>
                        <dt>Country of Origin</dt>
                        <dd>{standingEntry.origin}</dd>
                      </div>
                      <div>
                        <dt>Category</dt>
                        <dd>{standingEntry.category}</dd>
                      </div>
                      <div>
                        <dt>Code</dt>
                        <dd className="fd-standing-code">{standingEntry.code}</dd>
                      </div>
                    </dl>
                  </div>
                </div>
              </section>
            )}

            <section className="fd-archive" aria-label="The Full Archive">
              <div className="fd-archive-head">
                <h2 className="fd-archive-title">The Full Archive</h2>
                <span className="fd-archive-count">
                  {archiveEntries.length}{" "}
                  {archiveEntries.length === 1 ? "entry" : "entries"}
                </span>
              </div>

              {archiveEntries.length > 0 ? (
                <div className="fd-bento-grid">
                  {archiveEntries.map((entry) => (
                    <LedgerTile key={entry.id} entry={entry} onOpen={setActiveEntry} />
                  ))}
                </div>
              ) : (
                <div className="fd-ledger-empty-box">
                  <p>No archive entries match “{query}”.</p>
                  <button
                    type="button"
                    className="fd-bracket-btn"
                    onClick={() => {
                      setQuery("");
                      setCategory("All");
                    }}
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
