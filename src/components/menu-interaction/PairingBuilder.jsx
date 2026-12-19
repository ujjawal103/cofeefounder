import { useState } from "react";
import { saveCustomCreation } from "../../services/menuService.js";

export default function PairingBuilder({ bases, infusions, finishes }) {
  const [baseId, setBaseId] = useState(bases[0]?.id || "");
  const [infusionId, setInfusionId] = useState(infusions[0]?.id || "");
  const [finishId, setFinishId] = useState(finishes[0]?.id || "");
  const [guestName, setGuestName] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(null);

  const base = bases.find((b) => b.id === baseId) || bases[0];
  const infusion = infusions.find((i) => i.id === infusionId) || infusions[0];
  const finish = finishes.find((f) => f.id === finishId) || finishes[0];

  const totalPrice = (base?.price || 0) + (infusion?.price || 0) + (finish?.price || 0);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const result = await saveCustomCreation({
        guestName: guestName.trim() || "Guest Blend",
        base: base.label,
        infusion: infusion.label,
        finish: finish.label,
        totalPrice,
      });
      setSaved(result);
    } finally {
      setSaving(false);
    }
  };

  if (!base || !infusion || !finish) return null;

  return (
    <div className="vc-builder-grid">
      <div className="vc-builder-steps">
        <fieldset className="vc-builder-group">
          <legend>
            <span>01</span> Base Extraction
          </legend>
          <div className="vc-builder-options">
            {bases.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`vc-option-card ${item.id === base.id ? "is-active" : ""}`}
                onClick={() => {
                  setBaseId(item.id);
                  setSaved(null);
                }}
              >
                <div className="vc-option-head">
                  <strong>{item.label}</strong>
                  <span>₹ {item.price}</span>
                </div>
                <p>{item.profile}</p>
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="vc-builder-group">
          <legend>
            <span>02</span> Botanical Infusion
          </legend>
          <div className="vc-builder-options">
            {infusions.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`vc-option-card ${item.id === infusion.id ? "is-active" : ""}`}
                onClick={() => {
                  setInfusionId(item.id);
                  setSaved(null);
                }}
              >
                <div className="vc-option-head">
                  <span className="vc-option-title">
                    <i style={{ background: item.tone }} />
                    <strong>{item.label}</strong>
                  </span>
                  <span>+₹ {item.price}</span>
                </div>
                <p>
                  {item.origin} · {item.note}
                </p>
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="vc-builder-group">
          <legend>
            <span>03</span> Texture &amp; Finish
          </legend>
          <div className="vc-builder-options">
            {finishes.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`vc-option-card ${item.id === finish.id ? "is-active" : ""}`}
                onClick={() => {
                  setFinishId(item.id);
                  setSaved(null);
                }}
              >
                <div className="vc-option-head">
                  <strong>{item.label}</strong>
                  <span>{item.price ? `+₹ ${item.price}` : "Included"}</span>
                </div>
                <p>{item.texture}</p>
              </button>
            ))}
          </div>
        </fieldset>
      </div>

      <aside className="vc-builder-summary" aria-live="polite">
        <div
          className="vc-summary-card"
          style={{ "--card-tone": infusion.tone }}
        >
          <div className="vc-summary-top">
            <span>VEDACHAL LAB</span>
            <span>CUSTOM POUR</span>
          </div>

          <div
            className="vc-summary-orb"
            style={{ background: infusion.tone }}
            aria-hidden="true"
          />

          <h2 className="vc-summary-title">
            {infusion.label} <span className="fd-keyword">{base.label}</span>
          </h2>
          <p className="vc-summary-sub">Finished with {finish.label}</p>

          <dl className="vc-summary-list">
            <div>
              <dt>Base</dt>
              <dd>{base.label}</dd>
            </div>
            <div>
              <dt>Botanical</dt>
              <dd>
                {infusion.label} ({infusion.origin})
              </dd>
            </div>
            <div>
              <dt>Finish</dt>
              <dd>{finish.label}</dd>
            </div>
            <div>
              <dt>Est. Total</dt>
              <dd className="vc-summary-price">₹ {totalPrice}</dd>
            </div>
          </dl>

          <form onSubmit={handleSave} className="vc-summary-form">
            <label htmlFor="vc-creation-name" className="vc-field-label">
              Label Your Creation (Optional)
            </label>
            <input
              id="vc-creation-name"
              type="text"
              className="vc-input"
              placeholder="e.g. Evening Saffron Pour"
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
            />
            <button
              type="submit"
              className="fd-bracket-btn vc-submit-btn"
              disabled={saving}
            >
              {saving ? "Saving..." : "[ Save Formula ]"}
            </button>
          </form>

          {saved && (
            <div className="vc-confirm-box" role="status">
              <p>
                <strong>Formula Saved · {saved.id}</strong>
              </p>
              <span>Share this reference at the VEDACHAL bar to have it poured live.</span>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
