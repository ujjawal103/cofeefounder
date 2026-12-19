import { useState } from "react";
import { Link } from "react-router-dom";
import { Building2, Store } from "lucide-react";
import { submitFranchiseInquiry } from "../../services/franchiseService.js";

const inputClass =
  "w-full rounded-[var(--radius-sm)] border border-[var(--color-input-border)] bg-[var(--color-input-bg)] px-[0.9rem] py-[0.72rem] text-[0.92rem] text-[var(--color-text)] outline-none placeholder:text-[var(--color-text-muted)] [transition:border-color_var(--transition-fast),box-shadow_var(--transition-fast),background-color_var(--transition-theme)] focus:border-[var(--color-primary)] focus:[box-shadow:0_0_0_3px_var(--color-focus-ring)]";

export default function FranchiseTierView({ tier, heroImage }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    city: "",
    spaceStatus: "Looking for property",
  });
  const [submitting, setSubmitting] = useState(false);
  const [receipt, setReceipt] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.city.trim()) return;
    setSubmitting(true);
    try {
      const res = await submitFranchiseInquiry({
        format: tier.slug,
        ...form,
      });
      setReceipt(res);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="relative z-[2] pt-20">
      {/* Split Hero */}
      <section className="grid min-h-[68vh] grid-cols-1 min-[900px]:grid-cols-[1.05fr_0.95fr]">
        <div className="flex flex-col justify-center px-8 py-16 lg:px-[4.5rem] lg:py-20">
          <p className="m-0 flex items-center gap-3 text-[0.78rem] font-semibold uppercase tracking-[0.3em] text-[var(--color-primary)]">
            <span className="tabular-nums opacity-[0.76]">{tier.eyebrowNum}</span>
            <span
              className="inline-block h-px w-7 bg-[var(--color-primary-border)]"
              aria-hidden="true"
            />
            <span>{tier.eyebrowLabel}</span>
          </p>
          <h1 className="mt-4 font-serif text-[clamp(2.8rem,5.5vw,4.9rem)] font-light leading-[1.02] tracking-[-0.025em] text-[var(--color-text-strong)]">
            {tier.title}{" "}
            <span className="font-normal italic text-[var(--color-primary)]">
              {tier.highlight}
            </span>
          </h1>
          <p className="mt-5 max-w-[42rem] text-[1rem] leading-[1.65] text-[var(--color-text-muted)]">
            {tier.tagline}
          </p>

          <div className="mt-8 flex flex-wrap gap-[0.65rem]">
            <Link
              to="/franchise/premium-cafe"
              className={`inline-flex items-center gap-2 rounded-[var(--radius-pill)] border px-[0.95rem] py-[0.45rem] text-[0.72rem] font-semibold uppercase tracking-[0.14em] [transition:border-color_var(--transition-fast),color_var(--transition-fast),background-color_var(--transition-fast)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] ${
                tier.slug === "premium-cafe"
                  ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-[var(--color-primary-contrast)] hover:text-[var(--color-primary-contrast)]"
                  : "border-[var(--color-border)] bg-[var(--color-surface-elevated)] text-[var(--color-text-muted)]"
              }`}
            >
              <Store size={13} strokeWidth={1.7} aria-hidden="true" />
              <span>Premium Cafe</span>
            </Link>
            <Link
              to="/franchise/fine-dine"
              className={`inline-flex items-center gap-2 rounded-[var(--radius-pill)] border px-[0.95rem] py-[0.45rem] text-[0.72rem] font-semibold uppercase tracking-[0.14em] [transition:border-color_var(--transition-fast),color_var(--transition-fast),background-color_var(--transition-fast)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] ${
                tier.slug === "fine-dine"
                  ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-[var(--color-primary-contrast)] hover:text-[var(--color-primary-contrast)]"
                  : "border-[var(--color-border)] bg-[var(--color-surface-elevated)] text-[var(--color-text-muted)]"
              }`}
            >
              <Building2 size={13} strokeWidth={1.7} aria-hidden="true" />
              <span>Fine Dine</span>
            </Link>
          </div>
        </div>

        <div className="relative min-h-[46vh] overflow-hidden bg-[var(--color-media-fallback)]">
          <img
            src={heroImage}
            alt={`VEDACHAL ${tier.title} ${tier.highlight}`}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
      </section>

      {/* Metrics Strip */}
      <section
        className="grid grid-cols-2 border-y border-[var(--color-border)] bg-[var(--color-surface)] [transition:background-color_var(--transition-theme),border-color_var(--transition-theme)] min-[820px]:grid-cols-4"
        aria-label="Format specifications"
      >
        {tier.metrics.map((m) => (
          <div
            key={m.label}
            className="border-b border-r border-[var(--color-border)] px-8 py-7"
          >
            <span className="mb-[0.4rem] block text-[0.66rem] font-semibold uppercase tracking-[0.22em] text-[var(--color-primary)]">
              {m.label}
            </span>
            <strong className="font-serif text-[1.55rem] font-medium text-[var(--color-text-strong)]">
              {m.value}
            </strong>
          </div>
        ))}
      </section>

      {/* Highlights + Inquiry Form */}
      <section className="mx-auto grid max-w-[1320px] grid-cols-1 items-start gap-14 px-8 pb-28 pt-20 lg:grid-cols-2 lg:gap-[4.5rem] lg:px-16 lg:pb-[7.5rem] lg:pt-[5.5rem]">
        <div>
          <p className="m-0 flex items-center gap-3 text-[0.78rem] font-semibold uppercase tracking-[0.3em] text-[var(--color-primary)]">
            <span className="tabular-nums opacity-[0.76]">SCOPE</span>
            <span
              className="inline-block h-px w-7 bg-[var(--color-primary-border)]"
              aria-hidden="true"
            />
            <span>What’s Included</span>
          </p>
          <ol className="mb-0 mt-6 flex list-none flex-col border-t border-[var(--color-border)] p-0">
            {tier.highlights.map((item) => (
              <li
                key={item.code}
                className="flex gap-5 border-b border-[var(--color-border)] py-[1.1rem]"
              >
                <span className="pt-[0.15rem] text-[0.72rem] font-semibold tabular-nums tracking-[0.2em] text-[var(--color-primary)]">
                  {item.code}
                </span>
                <div>
                  <strong className="mb-[0.2rem] block text-[0.92rem] font-semibold text-[var(--color-text-strong)]">
                    {item.title}
                  </strong>
                  <p className="m-0 text-[0.88rem] text-[var(--color-text-muted)]">
                    {item.desc}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-[clamp(1.5rem,4vw,2.5rem)] [transition:background-color_var(--transition-theme),border-color_var(--transition-theme)]">
          <p className="m-0 flex items-center gap-3 text-[0.78rem] font-semibold uppercase tracking-[0.3em] text-[var(--color-primary)]">
            <span className="tabular-nums opacity-[0.76]">PARTNER</span>
            <span
              className="inline-block h-px w-7 bg-[var(--color-primary-border)]"
              aria-hidden="true"
            />
            <span>Request Dossier</span>
          </p>
          <h2 className="mb-6 mt-[0.85rem] font-serif text-[2.2rem] font-light leading-[1.1] text-[var(--color-text-strong)]">
            Bring{" "}
            <span className="font-normal italic text-[var(--color-primary)]">
              VEDACHAL
            </span>{" "}
            to your city.
          </h2>

          {receipt ? (
            <div
              role="status"
              className="mt-4 rounded-[0.65rem] border border-[var(--color-primary-border)] bg-[var(--color-primary-soft)] p-6 text-[0.84rem] leading-[1.5] text-[var(--color-text)]"
            >
              <p className="mb-1 mt-0 text-[var(--color-primary)]">
                <strong>Inquiry Received · {receipt.inquiryId}</strong>
              </p>
              <span>
                Our partnerships team will share the {tier.title} {tier.highlight} deck for{" "}
                <strong>{receipt.city}</strong>.
              </span>
            </div>
          ) : (
            <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
              <div className="flex flex-col gap-[0.4rem]">
                <label
                  htmlFor="fr-name"
                  className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-[var(--color-text-muted)]"
                >
                  Full Name
                </label>
                <input
                  id="fr-name"
                  type="text"
                  className={inputClass}
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                />
              </div>
              <div className="grid grid-cols-1 gap-[1.15rem] min-[600px]:grid-cols-2">
                <div className="flex flex-col gap-[0.4rem]">
                  <label
                    htmlFor="fr-email"
                    className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-[var(--color-text-muted)]"
                  >
                    Email
                  </label>
                  <input
                    id="fr-email"
                    type="email"
                    className={inputClass}
                    placeholder="you@company.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    required
                  />
                </div>
                <div className="flex flex-col gap-[0.4rem]">
                  <label
                    htmlFor="fr-phone"
                    className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-[var(--color-text-muted)]"
                  >
                    Phone
                  </label>
                  <input
                    id="fr-phone"
                    type="tel"
                    className={inputClass}
                    placeholder="+91 98765 43210"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 gap-[1.15rem] min-[600px]:grid-cols-2">
                <div className="flex flex-col gap-[0.4rem]">
                  <label
                    htmlFor="fr-city"
                    className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-[var(--color-text-muted)]"
                  >
                    Target City
                  </label>
                  <input
                    id="fr-city"
                    type="text"
                    className={inputClass}
                    placeholder="Mumbai, Bengaluru, Delhi..."
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    required
                  />
                </div>
                <div className="flex flex-col gap-[0.4rem]">
                  <label
                    htmlFor="fr-space"
                    className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-[var(--color-text-muted)]"
                  >
                    Space Status
                  </label>
                  <select
                    id="fr-space"
                    className={inputClass}
                    value={form.spaceStatus}
                    onChange={(e) => setForm({ ...form, spaceStatus: e.target.value })}
                  >
                    <option>Looking for property</option>
                    <option>Own commercial space</option>
                    <option>Leased / shortlisted</option>
                  </select>
                </div>
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="mt-[0.35rem] inline-flex w-full items-center justify-center border border-[var(--color-primary)] bg-[var(--color-btn-bg)] px-8 py-4 text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-[var(--color-primary)] backdrop-blur-[6px] [transition:background-color_0.3s_ease,color_0.3s_ease,border-color_0.3s_ease] hover:border-[var(--color-btn-hover-bg)] hover:bg-[var(--color-btn-hover-bg)] hover:text-[var(--color-btn-hover-text)]"
              >
                {submitting ? "Sending..." : "[ Request Franchise Deck ]"}
              </button>
            </form>
          )}
        </div>
      </section>
    </main>
  );
}
