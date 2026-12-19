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
    <div className="fd-page relative min-h-screen bg-transparent text-[var(--color-text)]">
      <ClickSpark sparkCount={10} sparkRadius={18} />
      <CustomCursor />
      <AmbientCanvas />
      <Navbar />

      <main className="relative z-[2] mx-auto max-w-[1220px] px-8 pb-28 pt-[8.5rem] md:px-16 md:pb-32 md:pt-36">
        <header className="border-b border-[var(--color-border)] pb-10">
          <p className="m-0 flex items-center gap-3 text-[0.78rem] font-semibold uppercase tracking-[0.3em] text-[var(--color-primary)]">
            <span className="tabular-nums opacity-[0.76]">{eyebrowNum}</span>
            <span
              className="inline-block h-px w-7 bg-[var(--color-primary-border)]"
              aria-hidden="true"
            />
            <span>{eyebrowLabel}</span>
          </p>
          <h1 className="mt-4 font-serif text-[clamp(2.6rem,5.2vw,4.6rem)] font-light leading-[1.03] tracking-[-0.025em] text-[var(--color-text-strong)]">
            {title}{" "}
            {highlight && (
              <span className="font-normal italic text-[var(--color-primary)]">
                {highlight}
              </span>
            )}
          </h1>
          <p className="mt-4 text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-[var(--color-primary)]">
            {updated}
          </p>
          {intro && (
            <p className="mt-5 max-w-[44rem] text-[1.02rem] leading-[1.7] text-[var(--color-text-muted)]">
              {intro}
            </p>
          )}
        </header>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-[4.5rem]">
          <aside className="self-start lg:sticky lg:top-[6.5rem]" aria-label="Document sections">
            <p className="mb-[0.85rem] mt-0 text-[0.68rem] font-semibold uppercase tracking-[0.26em] text-[var(--color-primary)]">
              Contents
            </p>
            <ol className="m-0 flex max-h-[52vh] list-none flex-col gap-[0.45rem] overflow-y-auto p-0">
              {sections.map((section, idx) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="flex gap-[0.65rem] py-[0.2rem] text-[0.8rem] leading-[1.4] text-[var(--color-text-muted)] [transition:color_var(--transition-fast)] hover:text-[var(--color-primary)]"
                  >
                    <span className="tabular-nums text-[var(--color-primary)] opacity-[0.72]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span>{section.title}</span>
                  </a>
                </li>
              ))}
            </ol>

            <div className="mt-8 border-t border-[var(--color-border)] pt-6">
              <p className="mb-[0.85rem] mt-0 text-[0.68rem] font-semibold uppercase tracking-[0.26em] text-[var(--color-primary)]">
                Other Policies
              </p>
              <ul className="m-0 flex list-none flex-col gap-[0.45rem] p-0">
                {LEGAL_LINKS.map((item) => {
                  const isActive = pathname === item.to;
                  return (
                    <li key={item.to}>
                      <Link
                        to={item.to}
                        className={`text-[0.82rem] [transition:color_var(--transition-fast)] hover:text-[var(--color-primary)] ${
                          isActive
                            ? "font-semibold text-[var(--color-primary)]"
                            : "text-[var(--color-text-muted)]"
                        }`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </aside>

          <article className="flex flex-col gap-11">
            {sections.map((section, idx) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-[6.5rem] border-b border-[var(--color-border-subtle)] pb-9"
              >
                <span className="mb-2 inline-block text-[0.7rem] font-semibold tabular-nums tracking-[0.22em] text-[var(--color-primary)]">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h2 className="mb-[0.85rem] mt-0 font-serif text-[clamp(1.65rem,2.6vw,2.2rem)] font-normal leading-[1.15] text-[var(--color-text-strong)]">
                  {section.title}
                </h2>
                {section.paragraphs?.map((para, pIdx) => (
                  <p
                    key={pIdx}
                    className="mb-[0.85rem] mt-0 text-[0.96rem] leading-[1.75] text-[var(--color-text-secondary)] last:mb-0"
                  >
                    {para}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="mb-0 mt-3 flex flex-col gap-[0.45rem] pl-5">
                    {section.bullets.map((item, bIdx) => (
                      <li
                        key={bIdx}
                        className="text-[0.94rem] leading-[1.65] text-[var(--color-text-secondary)]"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            <div className="pt-2">
              <Link
                to="/"
                className="inline-flex items-center justify-center border border-[var(--color-primary)] bg-[var(--color-btn-bg)] px-8 py-4 text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-[var(--color-primary)] backdrop-blur-[6px] [transition:background-color_0.3s_ease,color_0.3s_ease,border-color_0.3s_ease] hover:border-[var(--color-btn-hover-bg)] hover:bg-[var(--color-btn-hover-bg)] hover:text-[var(--color-btn-hover-text)]"
              >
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
