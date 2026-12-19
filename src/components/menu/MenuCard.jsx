export default function MenuCard({ item, onSelect }) {
  return (
    <article
      className="vc-menu-card"
      style={{ "--card-tone": item.tone, "--card-surface": item.surface }}
    >
      <div className="vc-menu-card-top">
        <span className="vc-menu-code">{item.code}</span>
        <span className="vc-menu-temp">{item.temp}</span>
      </div>

      <div className="vc-menu-card-body">
        <span className="vc-menu-cat">{item.category}</span>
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
