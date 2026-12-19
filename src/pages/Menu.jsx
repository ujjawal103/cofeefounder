import { useEffect, useMemo, useState } from "react";
import AmbientCanvas from "../components/AmbientCanvas.jsx";
import ClickSpark from "../components/ClickSpark.jsx";
import CustomCursor from "../components/CustomCursor.jsx";
import Navbar from "../components/Navbar.jsx";
import SiteFooter from "../components/SiteFooter.jsx";
import MenuCard from "../components/menu/MenuCard.jsx";
import { getMenu } from "../services/menuService.js";

export default function Menu() {
  const [categories, setCategories] = useState(["All"]);
  const [items, setItems] = useState([]);
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    getMenu().then((data) => {
      if (!active) return;
      setCategories(data.categories);
      setItems(data.items);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      const catOk = category === "All" || item.category === category;
      const qOk =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.notes.toLowerCase().includes(q) ||
        item.origin.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [items, category, query]);

  return (
    <div className="fd-page">
      <ClickSpark sparkColor="#6e4a29" sparkCount={10} sparkRadius={18} />
      <CustomCursor />
      <AmbientCanvas />
      <Navbar />

      <main className="fd-ledger">
        <section className="fd-ledger-head">
          <p className="fd-eyebrow">
            <span className="fd-eyebrow-num">MN</span>
            <span className="fd-eyebrow-rule" aria-hidden="true" />
            <span>VEDACHAL Menu</span>
          </p>
          <h1 className="fd-ledger-title">
            Poured with <span className="fd-keyword">discipline</span>.
          </h1>
          <p className="fd-ledger-sub">
            Every cup and pastry is built from single-origin ingredients documented in our archive. Powered by our modular menu service, ready for live backend sync.
          </p>

          <div className="fd-ledger-searchbar">
            <div className="fd-search-field">
              <input
                type="search"
                className="fd-ledger-search"
                placeholder="Search drinks, origins, or notes"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search menu"
              />
            </div>
            <p className="fd-ledger-record-count">
              {filtered.length} {filtered.length === 1 ? "selection" : "selections"}
            </p>
          </div>

          <div className="fd-ledger-tabs" role="tablist" aria-label="Menu categories">
            {categories.map((cat) => (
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
        </section>

        <section className="fd-archive">
          {loading ? (
            <p className="fd-ledger-record-count">Loading menu...</p>
          ) : (
            <div className="vc-menu-grid">
              {filtered.map((item) => (
                <MenuCard key={item.id} item={item} onSelect={setSelected} />
              ))}
            </div>
          )}
        </section>
      </main>

      {selected && (
        <div
          className="fd-modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelected(null)}
        >
          <div
            className="fd-modal-sheet"
            style={{ background: selected.surface }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="fd-modal-head">
              <span className="fd-modal-kicker">
                {selected.code} · {selected.category}
              </span>
              <button
                type="button"
                className="fd-modal-close"
                onClick={() => setSelected(null)}
              >
                [ Close ]
              </button>
            </div>
            <h2 className="fd-modal-title" style={{ marginTop: "1.5rem" }}>
              {selected.name}
            </h2>
            <p className="fd-standing-notes">{selected.description}</p>
            <dl className="fd-modal-grid" style={{ marginTop: "1.5rem" }}>
              <div>
                <dt>Origin</dt>
                <dd>{selected.origin}</dd>
              </div>
              <div>
                <dt>Price</dt>
                <dd>₹ {selected.price}</dd>
              </div>
              <div>
                <dt>Served</dt>
                <dd>{selected.temp}</dd>
              </div>
              <div>
                <dt>Intensity</dt>
                <dd>{selected.intensity} / 5</dd>
              </div>
              <div className="fd-modal-span">
                <dt>Tasting Notes</dt>
                <dd>{selected.notes}</dd>
              </div>
            </dl>
          </div>
        </div>
      )}

      <SiteFooter />
    </div>
  );
}
