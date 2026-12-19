export default function EntryGate({ entered, onEnter }) {
  const onKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onEnter();
    }
  };

  return (
    <div
      role="button"
      tabIndex={entered ? -1 : 0}
      aria-label="Enter site"
      aria-hidden={entered}
      className={`fd-gate ${entered ? "is-gone" : ""}`}
      onClick={onEnter}
      onKeyDown={onKeyDown}
    >
      <div className="fd-gate-inner">
        <div className="fd-gate-mark">
          <span className="fd-gate-wordmark">VEDACHAL</span>
          <span className="fd-gate-submark" aria-hidden="true">
            <span className="fd-gate-rule" />
            <span className="fd-gate-dot" />
            <span className="fd-gate-rule" />
          </span>
        </div>
        <p className="fd-gate-cta">Tap to enter</p>
      </div>
    </div>
  );
}
