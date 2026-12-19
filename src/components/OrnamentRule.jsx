export default function OrnamentRule() {
  return (
    <div className="flex items-center justify-center gap-3" aria-hidden="true">
      <span className="h-px w-12 [background:var(--gradient-ornament-left)] sm:w-20" />
      <span className="h-1.5 w-1.5 rotate-45 border border-[var(--color-primary)]" />
      <span className="h-px w-12 [background:var(--gradient-ornament-right)] sm:w-20" />
    </div>
  );
}
