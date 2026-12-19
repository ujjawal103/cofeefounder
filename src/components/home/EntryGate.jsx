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
      onClick={onEnter}
      onKeyDown={onKeyDown}
      className={`fixed inset-0 z-[60] flex items-center justify-center bg-[var(--color-gate-bg)] backdrop-blur-[10px] [transition:opacity_0.8s_ease,visibility_0s_linear_0.85s,background-color_var(--transition-theme)] ${
        entered ? "pointer-events-none invisible opacity-0" : "opacity-100"
      }`}
    >
      <div className="flex flex-col items-center gap-4 p-8 text-center">
        <div className="flex flex-col items-center gap-[0.85rem] animate-[fdGateIn_1s_cubic-bezier(0.2,0.8,0.1,1)_both]">
          <span className="font-serif text-[clamp(3rem,7.6vw,5.5rem)] font-light uppercase leading-none tracking-[0.14em] text-[var(--color-text-strong)]">
            VEDACHAL
          </span>
          <span className="flex items-center gap-[0.65rem]" aria-hidden="true">
            <span className="block h-px w-10 bg-[var(--color-primary-border)]" />
            <span className="h-1.5 w-1.5 rotate-45 border border-[var(--color-primary)]" />
            <span className="block h-px w-10 bg-[var(--color-primary-border)]" />
          </span>
        </div>
        <p className="mb-0 mt-7 text-[0.75rem] font-semibold uppercase tracking-[0.4em] text-[var(--color-primary)] animate-[fdPulse_2.4s_ease-in-out_infinite]">
          Tap to enter
        </p>
      </div>
    </div>
  );
}
