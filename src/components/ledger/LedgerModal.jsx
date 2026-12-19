import { useEffect } from "react";

export default function LedgerModal({ entry, onClose }) {
  useEffect(() => {
    if (!entry) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [entry, onClose]);

  if (!entry) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="fd-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[var(--color-overlay)] p-5 backdrop-blur-[8px] animate-[fdModalFade_0.25s_ease]"
    >
      <div
        style={{ "--card-tone": entry.tone }}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full max-w-[600px] overflow-y-auto rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[color-mix(in_srgb,var(--card-tone,var(--color-primary))_var(--color-card-tint-mix),var(--color-surface-elevated))] p-[clamp(1.5rem,4vw,2.5rem)] text-[var(--color-text)] [box-shadow:0_32px_80px_-24px_var(--color-shadow-modal)]"
      >
        <div className="flex items-center justify-between border-b border-[var(--color-border)] pb-4">
          <span className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-[var(--color-primary)]">
            ENTRY {entry.id} · {entry.category}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close entry"
            className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-[var(--color-text-muted)] [transition:color_var(--transition-fast)] hover:text-[var(--color-primary)]"
          >
            [ Close ]
          </button>
        </div>

        <div className="mb-4 mt-7 flex items-center gap-5">
          <div
            className="h-14 w-14 shrink-0 rounded-full"
            style={{ background: entry.tone }}
          />
          <div>
            <p className="m-0 text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-[var(--color-text-muted)]">
              Archive Code
            </p>
            <p className="mb-0 mt-[0.2rem] font-serif text-[1.4rem] tracking-[0.1em] text-[var(--color-primary)]">
              {entry.code}
            </p>
          </div>
        </div>

        <h2
          id="fd-modal-title"
          className="mb-6 mt-0 font-serif text-[clamp(2rem,4.5vw,2.8rem)] font-normal leading-[1.05] text-[var(--color-text-strong)]"
        >
          {entry.name}
        </h2>

        <dl className="m-0 grid grid-cols-2 gap-5 border-t border-[var(--color-border)] pt-6">
          <div>
            <dt className="mb-[0.3rem] text-[0.64rem] font-semibold uppercase tracking-[0.22em] text-[var(--color-text-muted)]">
              Country of Origin
            </dt>
            <dd className="m-0 text-[0.94rem] leading-[1.6] text-[var(--color-text-secondary)]">
              {entry.origin}
            </dd>
          </div>
          <div>
            <dt className="mb-[0.3rem] text-[0.64rem] font-semibold uppercase tracking-[0.22em] text-[var(--color-text-muted)]">
              Category
            </dt>
            <dd className="m-0 text-[0.94rem] leading-[1.6] text-[var(--color-text-secondary)]">
              {entry.category}
            </dd>
          </div>
          <div className="col-span-full">
            <dt className="mb-[0.3rem] text-[0.64rem] font-semibold uppercase tracking-[0.22em] text-[var(--color-text-muted)]">
              Tasting Notes
            </dt>
            <dd className="m-0 text-[0.94rem] leading-[1.6] text-[var(--color-text-secondary)]">
              {entry.notes}
            </dd>
          </div>
          <div className="col-span-full">
            <dt className="mb-[0.3rem] text-[0.64rem] font-semibold uppercase tracking-[0.22em] text-[var(--color-text-muted)]">
              Sensory Profile
            </dt>
            <dd className="m-0 text-[0.94rem] leading-[1.6] text-[var(--color-text-secondary)]">
              {entry.profile}
            </dd>
          </div>
          <div className="col-span-full">
            <dt className="mb-[0.3rem] text-[0.64rem] font-semibold uppercase tracking-[0.22em] text-[var(--color-text-muted)]">
              Admissions Note
            </dt>
            <dd className="m-0 text-[0.94rem] leading-[1.6] text-[var(--color-text-secondary)]">
              {entry.admission}
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
