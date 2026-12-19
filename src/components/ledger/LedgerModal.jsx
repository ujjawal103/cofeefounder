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
      className="fd-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="fd-modal-title"
      onClick={onClose}
    >
      <div
        className="fd-modal-sheet"
        style={{ background: entry.surface, "--card-tone": entry.tone }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="fd-modal-head">
          <span className="fd-modal-kicker">
            ENTRY {entry.id} · {entry.category}
          </span>
          <button
            type="button"
            className="fd-modal-close"
            onClick={onClose}
            aria-label="Close entry"
          >
            [ Close ]
          </button>
        </div>

        <div className="fd-modal-hero">
          <div className="fd-modal-swatch" style={{ background: entry.tone }} />
          <div>
            <p className="fd-modal-code-label">Archive Code</p>
            <p className="fd-modal-code">{entry.code}</p>
          </div>
        </div>

        <h2 id="fd-modal-title" className="fd-modal-title">
          {entry.name}
        </h2>

        <dl className="fd-modal-grid">
          <div>
            <dt>Country of Origin</dt>
            <dd>{entry.origin}</dd>
          </div>
          <div>
            <dt>Category</dt>
            <dd>{entry.category}</dd>
          </div>
          <div className="fd-modal-span">
            <dt>Tasting Notes</dt>
            <dd>{entry.notes}</dd>
          </div>
          <div className="fd-modal-span">
            <dt>Sensory Profile</dt>
            <dd>{entry.profile}</dd>
          </div>
          <div className="fd-modal-span">
            <dt>Admissions Note</dt>
            <dd>{entry.admission}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
