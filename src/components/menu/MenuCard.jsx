import { CakeSlice, Coffee, Soup, Sparkles, Utensils } from "lucide-react";

function getCategoryIcon(category) {
  switch (category) {
    case "Signature Coffee":
    case "Pour Over":
      return Coffee;
    case "Artisan Bakery":
      return CakeSlice;
    case "Botanical Infusions":
      return Sparkles;
    case "Small Plates":
    case "Mains":
      return Soup;
    default:
      return Utensils;
  }
}

export default function MenuCard({ item, onSelect }) {
  const Icon = getCategoryIcon(item.category);

  return (
    <article
      style={{ "--card-tone": item.tone }}
      className="flex min-h-[290px] flex-col justify-between rounded-[0.9rem] border border-[var(--color-border)] bg-[color-mix(in_srgb,var(--card-tone,var(--color-primary))_var(--color-card-tint-mix),var(--color-surface-elevated))] p-[1.6rem] [transition:transform_0.28s_ease,box-shadow_0.28s_ease,border-color_0.28s_ease,background-color_var(--transition-theme)] hover:-translate-y-1 hover:border-[var(--color-primary-border)] hover:[box-shadow:0_22px_44px_-26px_var(--color-shadow-strong)]"
    >
      <div className="flex justify-between text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-[var(--color-text-muted)]">
        <span className="text-[var(--color-primary)]">{item.code}</span>
        <span>{item.temp}</span>
      </div>

      <div className="my-[1.4rem]">
        <span className="mb-2 inline-flex items-center gap-[0.4rem] text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-[var(--color-text-muted)]">
          <Icon size={12} strokeWidth={1.7} className="text-[var(--color-primary)]" aria-hidden="true" />
          <span>{item.category}</span>
        </span>
        <h3 className="mb-[0.6rem] mt-0 font-serif text-[1.85rem] font-normal leading-[1.1] text-[var(--color-text-strong)]">
          {item.name}
        </h3>
        <p className="mb-[0.65rem] mt-0 text-[0.88rem] leading-[1.55] text-[var(--color-text-secondary)]">
          {item.description}
        </p>
        <p className="m-0 text-[0.78rem] italic text-[var(--color-text-muted)]">
          {item.notes}
        </p>
      </div>

      <div className="flex items-end justify-between gap-4 border-t border-[var(--color-border-subtle)] pt-4">
        <div>
          <span className="mb-[0.4rem] block text-[0.68rem] font-medium uppercase tracking-[0.12em] text-[var(--color-text-muted)]">
            {item.origin}
          </span>
          <div className="flex gap-1" aria-label={`Intensity ${item.intensity} of 5`}>
            {[1, 2, 3, 4, 5].map((level) => (
              <span
                key={level}
                className={`h-1.5 w-1.5 rounded-full ${
                  level <= item.intensity
                    ? "bg-[var(--color-primary)]"
                    : "bg-[var(--color-border)]"
                }`}
              />
            ))}
          </div>
        </div>
        <div className="flex flex-col items-end gap-[0.35rem]">
          <span className="font-serif text-[1.45rem] font-medium text-[var(--color-text-strong)]">
            ₹ {item.price}
          </span>
          {onSelect && (
            <button
              type="button"
              onClick={() => onSelect(item)}
              className="border-b border-[var(--color-primary)] pb-[2px] text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-[var(--color-primary)]"
            >
              Details
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
