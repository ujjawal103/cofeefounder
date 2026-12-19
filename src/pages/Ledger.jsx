import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { CATEGORIES, INGREDIENTS } from "../data/ingredients.js";
import CustomCursor from "../components/CustomCursor.jsx";
import ClickSpark from "../components/ClickSpark.jsx";

export default function Ledger() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState(INGREDIENTS[0].id);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return INGREDIENTS.filter((item) => {
      const catOk = category === "All" || item.category === category;
      const queryOk =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.origin.toLowerCase().includes(q) ||
        item.notes.toLowerCase().includes(q);
      return catOk && queryOk;
    });
  }, [category, query]);

  const active = filtered.find((x) => x.id === selectedId) || filtered[0] || null;

  return (
    <div className="fd-page">
      <ClickSpark />
      <CustomCursor />

      <header className="fd-topbar">
        <Link to="/" className="fd-topbar-brand">
          Foundré
        </Link>
        <nav className="fd-topbar-nav">
          <Link to="/" className="fd-topbar-link">
            Home
          </Link>
          <span className="fd-topbar-link is-current">Ledger</span>
        </nav>
      </header>

      <main className="fd-ledger">
        <section className="fd-ledger-head">
          <p className="fd-eyebrow">
            <span className="fd-eyebrow-num">00</span>
            <span className="fd-eyebrow-rule" aria-hidden="true" />
            <span>The Ledger Archive</span>
          </p>
          <h1 className="fd-ledger-title">
            Every ingredient has a <span className="fd-keyword">resume</span>.
          </h1>
          <p className="fd-ledger-sub">
            A hand-entered index tracking origin, volatile tasting profile, and admission notes across all 24 house elements.
          </p>

          <div className="fd-ledger-controls">
            <div className="fd-ledger-tabs" role="tablist" aria-label="Filter by category">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={category === cat}
                  className={`fd-ledger-tab ${category === cat ? "is-active" : ""}`}
                  onClick={() => setCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
            <input
              type="search"
              className="fd-ledger-search"
              placeholder="Search name, origin, or note..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search ingredients"
            />
          </div>
        </section>

        <section className="fd-ledger-grid">
          <div className="fd-ledger-list">
            {filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`fd-ledger-row ${active?.id === item.id ? "is-active" : ""}`}
                onClick={() => setSelectedId(item.id)}
              >
                <span className="fd-ledger-id">{item.id}</span>
                <span className="fd-ledger-name">{item.name}</span>
                <span className="fd-ledger-origin">{item.origin}</span>
                <span className="fd-ledger-cat">{item.category}</span>
              </button>
            ))}
            {filtered.length === 0 && (
              <p className="fd-ledger-empty">No matching ingredients found.</p>
            )}
          </div>

          <aside className="fd-ledger-dossier" aria-live="polite">
            {active ? (
              <div
                className="fd-dossier-card"
                style={{ background: active.surface, "--card-tone": active.tone }}
              >
                <div className="fd-dossier-top">
                  <span>SPECIMEN {active.id}</span>
                  <span>{active.category}</span>
                </div>
                <div className="fd-dossier-swatch" style={{ background: active.tone }} />
                <h2 className="fd-dossier-name">{active.name}</h2>
                <dl className="fd-dossier-meta">
                  <div>
                    <dt>Origin</dt>
                    <dd>{active.origin}</dd>
                  </div>
                  <div>
                    <dt>Profile</dt>
                    <dd>{active.notes}</dd>
                  </div>
                  <div>
                    <dt>Admission Note</dt>
                    <dd>{active.resume}</dd>
                  </div>
                </dl>
              </div>
            ) : (
              <div className="fd-dossier-card">
                <p>Select an ingredient to inspect its dossier.</p>
              </div>
            )}
          </aside>
        </section>
      </main>
    </div>
  );
}
