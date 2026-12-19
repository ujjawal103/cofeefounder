import { useState } from "react";
import { Link } from "react-router-dom";
import { Building2, Store } from "lucide-react";
import { submitFranchiseInquiry } from "../../services/franchiseService.js";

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
    <main className="vc-franchise">
      {/* Split Hero */}
      <section className="vc-fr-hero">
        <div className="vc-fr-hero-copy">
          <p className="fd-eyebrow">
            <span className="fd-eyebrow-num">{tier.eyebrowNum}</span>
            <span className="fd-eyebrow-rule" aria-hidden="true" />
            <span>{tier.eyebrowLabel}</span>
          </p>
          <h1 className="fd-ledger-title">
            {tier.title} <span className="fd-keyword">{tier.highlight}</span>
          </h1>
          <p className="fd-ledger-sub">{tier.tagline}</p>

          <div className="vc-fr-switcher">
            <Link
              to="/franchise/premium-cafe"
              className={`fd-ledger-tab ${tier.slug === "premium-cafe" ? "is-active" : ""}`}
            >
              <Store size={13} strokeWidth={1.7} aria-hidden="true" />
              <span>Premium Cafe</span>
            </Link>
            <Link
              to="/franchise/fine-dine"
              className={`fd-ledger-tab ${tier.slug === "fine-dine" ? "is-active" : ""}`}
            >
              <Building2 size={13} strokeWidth={1.7} aria-hidden="true" />
              <span>Fine Dine</span>
            </Link>
          </div>
        </div>

        <div className="vc-fr-hero-media">
          <img src={heroImage} alt={`VEDACHAL ${tier.title} ${tier.highlight}`} />
        </div>
      </section>

      {/* Metrics Strip */}
      <section className="vc-fr-metrics" aria-label="Format specifications">
        {tier.metrics.map((m) => (
          <div key={m.label} className="vc-fr-metric">
            <span>{m.label}</span>
            <strong>{m.value}</strong>
          </div>
        ))}
      </section>

      {/* Highlights + Inquiry Form */}
      <section className="vc-fr-body">
        <div className="vc-fr-highlights">
          <p className="fd-eyebrow">
            <span className="fd-eyebrow-num">SCOPE</span>
            <span className="fd-eyebrow-rule" aria-hidden="true" />
            <span>What’s Included</span>
          </p>
          <ol className="fd-study-list vc-fr-list">
            {tier.highlights.map((item) => (
              <li key={item.code}>
                <span className="fd-study-idx">{item.code}</span>
                <div>
                  <strong>{item.title}</strong>
                  <p>{item.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="vc-fr-inquiry">
          <p className="fd-eyebrow">
            <span className="fd-eyebrow-num">PARTNER</span>
            <span className="fd-eyebrow-rule" aria-hidden="true" />
            <span>Request Dossier</span>
          </p>
          <h2 className="vc-fr-inquiry-title">
            Bring <span className="fd-keyword">VEDACHAL</span> to your city.
          </h2>

          {receipt ? (
            <div className="vc-confirm-box vc-confirm-box--lg" role="status">
              <p>
                <strong>Inquiry Received · {receipt.inquiryId}</strong>
              </p>
              <span>
                Our partnerships team will share the {tier.title} {tier.highlight} deck for{" "}
                <strong>{receipt.city}</strong>.
              </span>
            </div>
          ) : (
            <form className="vc-booking-form" onSubmit={handleSubmit}>
              <div className="vc-field">
                <label className="vc-field-label" htmlFor="fr-name">
                  Full Name
                </label>
                <input
                  id="fr-name"
                  type="text"
                  className="vc-input"
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                />
              </div>
              <div className="vc-form-row">
                <div className="vc-field">
                  <label className="vc-field-label" htmlFor="fr-email">
                    Email
                  </label>
                  <input
                    id="fr-email"
                    type="email"
                    className="vc-input"
                    placeholder="you@company.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    required
                  />
                </div>
                <div className="vc-field">
                  <label className="vc-field-label" htmlFor="fr-phone">
                    Phone
                  </label>
                  <input
                    id="fr-phone"
                    type="tel"
                    className="vc-input"
                    placeholder="+91 98765 43210"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  />
                </div>
              </div>
              <div className="vc-form-row">
                <div className="vc-field">
                  <label className="vc-field-label" htmlFor="fr-city">
                    Target City
                  </label>
                  <input
                    id="fr-city"
                    type="text"
                    className="vc-input"
                    placeholder="Mumbai, Bengaluru, Delhi..."
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    required
                  />
                </div>
                <div className="vc-field">
                  <label className="vc-field-label" htmlFor="fr-space">
                    Space Status
                  </label>
                  <select
                    id="fr-space"
                    className="vc-input"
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
                className="fd-bracket-btn vc-submit-btn"
                disabled={submitting}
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
