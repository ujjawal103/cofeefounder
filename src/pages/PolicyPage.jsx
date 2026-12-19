import { Link } from "react-router-dom";
import CustomCursor from "../components/CustomCursor.jsx";
import ClickSpark from "../components/ClickSpark.jsx";

export default function PolicyPage({ title, updated = "2026", summary }) {
  return (
    <div className="fd-page">
      <ClickSpark />
      <CustomCursor />

      <header className="fd-topbar">
        <Link to="/" className="fd-topbar-brand">
          Foundré
        </Link>
        <nav className="fd-topbar-nav">
          <Link to="/" className="fd-topbar-link">
            Home
          </Link>
          <Link to="/ledger" className="fd-topbar-link">
            Ledger
          </Link>
        </nav>
      </header>

      <main className="fd-policy">
        <p className="fd-eyebrow">
          <span className="fd-eyebrow-num">DOC</span>
          <span className="fd-eyebrow-rule" aria-hidden="true" />
          <span>Updated {updated}</span>
        </p>
        <h1 className="fd-ledger-title">{title}</h1>
        <p className="fd-policy-body">{summary}</p>
        <div className="fd-policy-actions">
          <Link to="/" className="fd-bracket-btn">
            [ Back Home ]
          </Link>
        </div>
      </main>
    </div>
  );
}
