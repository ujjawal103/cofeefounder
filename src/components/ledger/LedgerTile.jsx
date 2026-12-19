export default function LedgerTile({ entry, onOpen }) {
  const onPointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--glow-x", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--glow-y", `${e.clientY - rect.top}px`);
    e.currentTarget.style.setProperty("--glow-intensity", "1");
  };

  const onPointerLeave = (e) => {
    e.currentTarget.style.setProperty("--glow-intensity", "0");
  };

  return (
    <button
      type="button"
      className="fd-bento-tile"
      onClick={() => onOpen(entry)}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      style={{ "--tile-tone": entry.tone, "--tile-surface": entry.surface }}
    >
      <div className="fd-bento-top">
        <span className="fd-bento-cat">{entry.category}</span>
        <span className="fd-bento-code">{entry.code}</span>
      </div>

      <div className="fd-bento-body">
        <h3 className="fd-bento-name">
          <span>{entry.first}</span>{" "}
          <span className="fd-bento-name-em">{entry.second}</span>
        </h3>
        <p className="fd-bento-notes">{entry.notes}</p>
      </div>

      <div className="fd-bento-foot">
        <span className="fd-bento-origin">{entry.origin}</span>
        <span className="fd-bento-dot" style={{ background: entry.tone }} />
      </div>
    </button>
  );
}
