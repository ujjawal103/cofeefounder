import { Link, useLocation } from "react-router-dom";
import AmbientCanvas from "./AmbientCanvas.jsx";
import ClickSpark from "./ClickSpark.jsx";
import CustomCursor from "./CustomCursor.jsx";
import Navbar from "./Navbar.jsx";
import SiteFooter from "./SiteFooter.jsx";

const LEGAL_LINKS = [
  { to: "/terms-and-services", label: "Terms of Service" },
  { to: "/refund-and-return", label: "Refund & Cancellation" },
  { to: "/privacy-policy", label: "Privacy Policy" },
];

export default function LegalLayout({
  eyebrowNum,
  eyebrowLabel,
  title,
  highlight,
  updated = "Updated 2026",
  intro,
  sections,
}) {
  const { pathname } = useLocation();

  return (
    <div className="fd-page">
      <ClickSpark sparkColor="#6e4a29" sparkCount={10} sparkRadius={18} />
      <CustomCursor />
      <AmbientCanvas />
      <Navbar />

      <main className="fd-legal">
        <header className="fd-legal-head">
          <p className="fd-eyebrow">
            <span className="fd-eyebrow-num">{eyebrowNum}</span>
            <span className="fd-eyebrow-rule" aria-hidden="true" />
            <span>{eyebrowLabel}</span>
          </p>
          <h1 className="fd-legal-title">
            {title} {highlight && <span className="fd-keyword">{highlight}</span>}
          </h1>
          <p className="fd-legal-updated">{updated}</p>
          {intro && <p className="fd-legal-intro">{intro}</p>}
        </header>

        <div className="fd-legal-grid">
          <aside className="fd-legal-aside" aria-label="Document sections">
            <p className="fd-legal-aside-title">Contents</p>
            <ol className="fd-legal-toc">
              {sections.map((section, idx) => (
                <li key={section.id}>
                  <a href={`#${section.id}`}>
                    <span>{String(idx + 1).padStart(2, "0")}</span>
                    <span>{section.title}</span>
                  </a>
                </li>
              ))}
            </ol>

            <div className="fd-legal-switch">
              <p className="fd-legal-aside-title">Other Policies</p>
              <ul>
                {LEGAL_LINKS.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className={pathname === item.to ? "is-active" : ""}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          <article className="fd-legal-body">
            {sections.map((section, idx) => (
              <section key={section.id} id={section.id} className="fd-legal-section">
                <span className="fd-legal-sec-num">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h2>{section.title}</h2>
                {section.paragraphs?.map((para, pIdx) => (
                  <p key={pIdx}>{para}</p>
                ))}
                {section.bullets && (
                  <ul>
                    {section.bullets.map((item, bIdx) => (
                      <li key={bIdx}>{item}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            <div className="fd-legal-back">
              <Link to="/" className="fd-bracket-btn">
                [ Back to Home ]
              </Link>
            </div>
          </article>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
