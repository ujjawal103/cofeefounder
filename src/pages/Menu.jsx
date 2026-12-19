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
    <div className="fd-page relative min-h-screen bg-transparent text-[var(--color-text)]">
      <ClickSpark sparkCount={10} sparkRadius={18} />
      <CustomCursor />
      <AmbientCanvas />
      <Navbar />

      <main className="relative z-[2] mx-auto max-w-[1320px] px-8 pb-[6.5rem] pt-[8.5rem] md:px-16 md:pb-[7.5rem] md:pt-36">
        <section>
          <p className="m-0 flex items-center gap-3 text-[0.78rem] font-semibold uppercase tracking-[0.3em] text-[var(--color-primary)]">
            <span className="tabular-nums opacity-[0.76]">MN</span>
            <span
              className="inline-block h-px w-7 bg-[var(--color-primary-border)]"
              aria-hidden="true"
            />
            <span>VEDACHAL Menu</span>
          </p>
          <h1 className="mt-4 font-serif text-[clamp(2.8rem,5.5vw,4.9rem)] font-light leading-[1.02] tracking-[-0.025em] text-[var(--color-text-strong)]">
            Poured with{" "}
            <span className="font-normal italic text-[var(--color-primary)]">
              discipline
            </span>
            .
          </h1>
          <p className="mt-5 max-w-[42rem] text-[1rem] leading-[1.65] text-[var(--color-text-muted)]">
            Every dish, pour, and pastry is crafted from ingredients documented in our archive. Powered by our modular menu service, ready for live backend sync.
          </p>

          <div className="mt-10 flex flex-col gap-4 border-b border-[var(--color-border)] pb-6 min-[720px]:flex-row min-[720px]:items-center min-[720px]:justify-between">
            <div className="relative w-full max-w-[400px]">
              <input
                type="search"
                placeholder="Search drinks, origins, or notes"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search menu"
                className="w-full rounded-[var(--radius-pill)] border border-[var(--color-input-border)] bg-[var(--color-input-bg)] py-[0.72rem] pl-5 pr-12 text-[0.9rem] text-[var(--color-text)] outline-none placeholder:text-[var(--color-text-muted)] [transition:border-color_var(--transition-fast),box-shadow_var(--transition-fast),background-color_var(--transition-theme)] focus:border-[var(--color-primary)] focus:[box-shadow:0_0_0_3px_var(--color-focus-ring)]"
              />
            </div>
            <p className="m-0 text-[0.74rem] font-semibold uppercase tabular-nums tracking-[0.2em] text-[var(--color-text-muted)]">
              {filtered.length} {filtered.length === 1 ? "selection" : "selections"}
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-[0.55rem]" role="tablist" aria-label="Menu categories">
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

        <section className="mt-16">
          {loading ? (
            <p className="m-0 text-[0.74rem] font-semibold uppercase tabular-nums tracking-[0.2em] text-[var(--color-text-muted)]">
              Loading menu...
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-[1.35rem] min-[680px]:grid-cols-2 min-[1080px]:grid-cols-3 min-[1080px]:gap-[1.6rem]">
              {filtered.map((item) => (
                <MenuCard key={item.id} item={item} onSelect={setSelected} />
              ))}
            </div>
          )}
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
            className="max-h-[90vh] w-full max-w-[600px] overflow-y-auto rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[color-mix(in_srgb,var(--card-tone,var(--color-primary))_var(--color-card-tint-mix),var(--color-surface-elevated))] p-[clamp(1.5rem,4vw,2.5rem)] text-[var(--color-text)] [box-shadow:0_32px_80px_-24px_var(--color-shadow-modal)]"
          >
            <div className="flex items-center justify-between border-b border-[var(--color-border)] pb-4">
              <span className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-[var(--color-primary)]">
                {selected.code} · {selected.category}
              </span>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-[var(--color-text-muted)] [transition:color_var(--transition-fast)] hover:text-[var(--color-primary)]"
              >
                [ Close ]
              </button>
            </div>
            <h2 className="mb-6 mt-6 font-serif text-[clamp(2rem,4.5vw,2.8rem)] font-normal leading-[1.05] text-[var(--color-text-strong)]">
              {selected.name}
            </h2>
            <p className="m-0 max-w-[30rem] text-[1rem] leading-[1.6] text-[var(--color-text-secondary)]">
              {selected.description}
            </p>
            <dl className="m-0 mt-6 grid grid-cols-2 gap-5 border-t border-[var(--color-border)] pt-6">
              <div>
                <dt className="mb-[0.3rem] text-[0.64rem] font-semibold uppercase tracking-[0.22em] text-[var(--color-text-muted)]">
                  Origin
                </dt>
                <dd className="m-0 text-[0.94rem] leading-[1.6] text-[var(--color-text-secondary)]">
                  {selected.origin}
                </dd>
              </div>
              <div>
                <dt className="mb-[0.3rem] text-[0.64rem] font-semibold uppercase tracking-[0.22em] text-[var(--color-text-muted)]">
                  Price
                </dt>
                <dd className="m-0 text-[0.94rem] leading-[1.6] text-[var(--color-text-secondary)]">
                  ₹ {selected.price}
                </dd>
              </div>
              <div>
                <dt className="mb-[0.3rem] text-[0.64rem] font-semibold uppercase tracking-[0.22em] text-[var(--color-text-muted)]">
                  Served
                </dt>
                <dd className="m-0 text-[0.94rem] leading-[1.6] text-[var(--color-text-secondary)]">
                  {selected.temp}
                </dd>
              </div>
              <div>
                <dt className="mb-[0.3rem] text-[0.64rem] font-semibold uppercase tracking-[0.22em] text-[var(--color-text-muted)]">
                  Intensity
                </dt>
                <dd className="m-0 text-[0.94rem] leading-[1.6] text-[var(--color-text-secondary)]">
                  {selected.intensity} / 5
                </dd>
              </div>
              <div className="col-span-full">
                <dt className="mb-[0.3rem] text-[0.64rem] font-semibold uppercase tracking-[0.22em] text-[var(--color-text-muted)]">
                  Tasting Notes
                </dt>
                <dd className="m-0 text-[0.94rem] leading-[1.6] text-[var(--color-text-secondary)]">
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
