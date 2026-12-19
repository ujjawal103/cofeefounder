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
      onClick={() => onOpen(entry)}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      style={{ "--tile-tone": entry.tone, "--card-tone": entry.tone }}
      className="fd-bento-tile relative flex min-h-[228px] flex-col justify-between overflow-hidden rounded-[0.9rem] border border-[var(--color-border)] bg-[color-mix(in_srgb,var(--card-tone,var(--color-primary))_var(--color-card-tint-mix),var(--color-surface-elevated))] p-6 text-left [--glow-intensity:0] [--glow-radius:260px] [--glow-x:50%] [--glow-y:50%] [transition:transform_0.3s_cubic-bezier(0.2,0.8,0.1,1),box-shadow_0.3s_ease,background-color_var(--transition-theme),border-color_var(--transition-theme)] hover:-translate-y-1 hover:[box-shadow:0_22px_44px_-26px_var(--color-shadow-strong)]"
    >
      <div className="flex items-center justify-between gap-2 text-[0.66rem] font-semibold uppercase tracking-[0.2em]">
        <span className="text-[var(--color-primary)]">{entry.category}</span>
        <span className="tabular-nums text-[var(--color-text-subtle)]">{entry.code}</span>
      </div>

      <div className="my-6">
        <h3 className="mb-[0.55rem] mt-0 font-serif text-[1.75rem] font-normal leading-[1.1] text-[var(--color-text-strong)]">
          <span>{entry.first}</span>{" "}
          <span className="font-light italic">{entry.second}</span>
        </h3>
        <p className="m-0 text-[0.85rem] leading-[1.5] text-[var(--color-text-muted)]">
          {entry.notes}
        </p>
      </div>

      <div className="flex items-center justify-between border-t border-[var(--color-border-subtle)] pt-[0.9rem]">
        <span className="text-[0.72rem] font-medium uppercase tracking-[0.14em] text-[var(--color-text-muted)]">
          {entry.origin}
        </span>
        <span
          className="h-2.5 w-2.5 rounded-full"
          style={{ background: entry.tone }}
        />
      </div>
    </button>
  );
}
