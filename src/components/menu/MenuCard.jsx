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
      className="vc-menu-card"
      style={{ "--card-tone": item.tone }}
    >
      <div className="vc-menu-card-top">
        <span className="vc-menu-code">{item.code}</span>
        <span className="vc-menu-temp">{item.temp}</span>
      </div>

      <div className="vc-menu-card-body">
        <span className="vc-menu-cat">
          <Icon size={12} strokeWidth={1.7} aria-hidden="true" />
          <span>{item.category}</span>
        </span>
        <h3 className="vc-menu-name">{item.name}</h3>
        <p className="vc-menu-desc">{item.description}</p>
        <p className="vc-menu-notes">{item.notes}</p>
      </div>

      <div className="vc-menu-card-foot">
        <div>
          <span className="vc-menu-origin">{item.origin}</span>
          <div className="vc-menu-dots" aria-label={`Intensity ${item.intensity} of 5`}>
            {[1, 2, 3, 4, 5].map((level) => (
              <span
                key={level}
                className={level <= item.intensity ? "is-on" : ""}
              />
            ))}
          </div>
        </div>
        <div className="vc-menu-price-wrap">
          <span className="vc-menu-price">₹ {item.price}</span>
          {onSelect && (
            <button
              type="button"
              className="vc-menu-add"
              onClick={() => onSelect(item)}
            >
              Details
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
