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
    <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.9fr)] lg:gap-14">
      <div className="flex flex-col gap-10">
        <fieldset className="m-0 border-0 p-0">
          <legend className="mb-4 flex items-center gap-3 text-[0.78rem] font-semibold uppercase tracking-[0.24em] text-[var(--color-text-strong)]">
            <span className="text-[var(--color-primary)]">01</span> Base Extraction
          </legend>
          <div className="grid grid-cols-1 gap-[0.85rem] min-[600px]:grid-cols-2">
            {bases.map((item) => {
              const active = item.id === base.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setBaseId(item.id);
                    setSaved(null);
                  }}
                  className={`rounded-[var(--radius-md)] border px-5 py-[1.15rem] text-left [transition:border-color_var(--transition-fast),background-color_var(--transition-fast),box-shadow_var(--transition-fast)] hover:border-[var(--color-primary)] ${
                    active
                      ? "border-[var(--color-primary)] bg-[var(--color-primary-soft)] [box-shadow:0_12px_26px_-18px_var(--color-primary-glow-soft)]"
                      : "border-[var(--color-border)] bg-[var(--color-surface-elevated)]"
                  }`}
                >
                  <div className="mb-[0.35rem] flex items-center justify-between gap-3 text-[0.9rem] text-[var(--color-text-strong)]">
                    <strong>{item.label}</strong>
                    <span className="text-[0.74rem] font-semibold tabular-nums text-[var(--color-primary)]">
                      ₹ {item.price}
                    </span>
                  </div>
                  <p className="m-0 text-[0.8rem] text-[var(--color-text-muted)]">
                    {item.profile}
                  </p>
                </button>
              );
            })}
          </div>
        </fieldset>

        <fieldset className="m-0 border-0 p-0">
          <legend className="mb-4 flex items-center gap-3 text-[0.78rem] font-semibold uppercase tracking-[0.24em] text-[var(--color-text-strong)]">
            <span className="text-[var(--color-primary)]">02</span> Botanical Infusion
          </legend>
          <div className="grid grid-cols-1 gap-[0.85rem] min-[600px]:grid-cols-2">
            {infusions.map((item) => {
              const active = item.id === infusion.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setInfusionId(item.id);
                    setSaved(null);
                  }}
                  className={`rounded-[var(--radius-md)] border px-5 py-[1.15rem] text-left [transition:border-color_var(--transition-fast),background-color_var(--transition-fast),box-shadow_var(--transition-fast)] hover:border-[var(--color-primary)] ${
                    active
                      ? "border-[var(--color-primary)] bg-[var(--color-primary-soft)] [box-shadow:0_12px_26px_-18px_var(--color-primary-glow-soft)]"
                      : "border-[var(--color-border)] bg-[var(--color-surface-elevated)]"
                  }`}
                >
                  <div className="mb-[0.35rem] flex items-center justify-between gap-3 text-[0.9rem] text-[var(--color-text-strong)]">
                    <span className="inline-flex items-center gap-2">
                      <i
                        className="inline-block h-[9px] w-[9px] rounded-full"
                        style={{ background: item.tone }}
                      />
                      <strong>{item.label}</strong>
                    </span>
                    <span className="text-[0.74rem] font-semibold tabular-nums text-[var(--color-primary)]">
                      +₹ {item.price}
                    </span>
                  </div>
                  <p className="m-0 text-[0.8rem] text-[var(--color-text-muted)]">
                    {item.origin} · {item.note}
                  </p>
                </button>
              );
            })}
          </div>
        </fieldset>

        <fieldset className="m-0 border-0 p-0">
          <legend className="mb-4 flex items-center gap-3 text-[0.78rem] font-semibold uppercase tracking-[0.24em] text-[var(--color-text-strong)]">
            <span className="text-[var(--color-primary)]">03</span> Texture &amp; Finish
          </legend>
          <div className="grid grid-cols-1 gap-[0.85rem] min-[600px]:grid-cols-2">
            {finishes.map((item) => {
              const active = item.id === finish.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setFinishId(item.id);
                    setSaved(null);
                  }}
                  className={`rounded-[var(--radius-md)] border px-5 py-[1.15rem] text-left [transition:border-color_var(--transition-fast),background-color_var(--transition-fast),box-shadow_var(--transition-fast)] hover:border-[var(--color-primary)] ${
                    active
                      ? "border-[var(--color-primary)] bg-[var(--color-primary-soft)] [box-shadow:0_12px_26px_-18px_var(--color-primary-glow-soft)]"
                      : "border-[var(--color-border)] bg-[var(--color-surface-elevated)]"
                  }`}
                >
                  <div className="mb-[0.35rem] flex items-center justify-between gap-3 text-[0.9rem] text-[var(--color-text-strong)]">
                    <strong>{item.label}</strong>
                    <span className="text-[0.74rem] font-semibold tabular-nums text-[var(--color-primary)]">
                      {item.price ? `+₹ ${item.price}` : "Included"}
                    </span>
                  </div>
                  <p className="m-0 text-[0.8rem] text-[var(--color-text-muted)]">
                    {item.texture}
                  </p>
                </button>
              );
            })}
          </div>
        </fieldset>
      </div>

      <aside className="sticky top-[6.5rem]" aria-live="polite">
        <div
          style={{ "--card-tone": infusion.tone }}
          className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-8 [transition:background-color_var(--transition-theme),border-color_var(--transition-theme)]"
        >
          <div className="flex justify-between text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-[var(--color-primary)]">
            <span>VEDACHAL LAB</span>
            <span>CUSTOM POUR</span>
          </div>

          <div
            className="mb-5 mt-6 h-14 w-14 rounded-full opacity-[0.85]"
            style={{ background: infusion.tone }}
            aria-hidden="true"
          />

          <h2 className="m-0 font-serif text-[2rem] font-normal leading-[1.1] text-[var(--color-text-strong)]">
            {infusion.label}{" "}
            <span className="font-normal italic text-[var(--color-primary)]">
              {base.label}
            </span>
          </h2>
          <p className="mb-6 mt-[0.4rem] text-[0.88rem] text-[var(--color-text-muted)]">
            Finished with {finish.label}
          </p>

          <dl className="mb-6 mt-0 flex flex-col gap-3 border-y border-[var(--color-border)] py-5">
            <div className="flex justify-between gap-4 text-[0.86rem]">
              <dt className="text-[var(--color-text-muted)]">Base</dt>
              <dd className="m-0 text-right font-medium text-[var(--color-text-strong)]">
                {base.label}
              </dd>
            </div>
            <div className="flex justify-between gap-4 text-[0.86rem]">
              <dt className="text-[var(--color-text-muted)]">Botanical</dt>
              <dd className="m-0 text-right font-medium text-[var(--color-text-strong)]">
                {infusion.label} ({infusion.origin})
              </dd>
            </div>
            <div className="flex justify-between gap-4 text-[0.86rem]">
              <dt className="text-[var(--color-text-muted)]">Finish</dt>
              <dd className="m-0 text-right font-medium text-[var(--color-text-strong)]">
                {finish.label}
              </dd>
            </div>
            <div className="flex justify-between gap-4 text-[0.86rem]">
              <dt className="text-[var(--color-text-muted)]">Est. Total</dt>
              <dd className="m-0 text-right font-serif text-[1.35rem] font-medium text-[var(--color-primary)]">
                ₹ {totalPrice}
              </dd>
            </div>
          </dl>

          <form onSubmit={handleSave} className="flex flex-col gap-3">
            <label
              htmlFor="vc-creation-name"
              className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-[var(--color-text-muted)]"
            >
              Label Your Creation (Optional)
            </label>
            <input
              id="vc-creation-name"
              type="text"
              placeholder="e.g. Evening Saffron Pour"
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              className="w-full rounded-[var(--radius-sm)] border border-[var(--color-input-border)] bg-[var(--color-input-bg)] px-[0.9rem] py-[0.72rem] text-[0.92rem] text-[var(--color-text)] outline-none placeholder:text-[var(--color-text-muted)] [transition:border-color_var(--transition-fast),box-shadow_var(--transition-fast),background-color_var(--transition-theme)] focus:border-[var(--color-primary)] focus:[box-shadow:0_0_0_3px_var(--color-focus-ring)]"
            />
            <button
              type="submit"
              disabled={saving}
              className="mt-[0.35rem] inline-flex w-full items-center justify-center border border-[var(--color-primary)] bg-[var(--color-btn-bg)] px-8 py-4 text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-[var(--color-primary)] backdrop-blur-[6px] [transition:background-color_0.3s_ease,color_0.3s_ease,border-color_0.3s_ease] hover:border-[var(--color-btn-hover-bg)] hover:bg-[var(--color-btn-hover-bg)] hover:text-[var(--color-btn-hover-text)]"
            >
              {saving ? "Saving..." : "[ Save Formula ]"}
            </button>
          </form>

          {saved && (
            <div
              role="status"
              className="mt-4 rounded-[0.65rem] border border-[var(--color-primary-border)] bg-[var(--color-primary-soft)] px-[1.15rem] py-4 text-[0.84rem] leading-[1.5] text-[var(--color-text)]"
            >
              <p className="mb-1 mt-0 text-[var(--color-primary)]">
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
