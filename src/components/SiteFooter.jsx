import { Link } from "react-router-dom";

export default function SiteFooter() {
  return (
    <footer className="relative z-[2] overflow-hidden border-t border-[var(--color-footer-border)] bg-[var(--color-footer-bg)] text-[var(--color-footer-text)]">
      <div
        className="select-none px-4 pb-12 pt-16 text-center font-serif text-[clamp(3.5rem,15.5vw,15rem)] font-light leading-[0.9] tracking-[0.08em] [opacity:var(--color-footer-mark-opacity)] md:pt-20"
        aria-hidden="true"
      >
        VEDACHAL
      </div>
      <div className="flex flex-col items-center gap-5 border-t border-[var(--color-footer-border)] p-8 text-center text-[0.75rem] text-[var(--color-footer-muted)] md:px-16 lg:flex-row lg:justify-between">
        <p className="m-0">© 2026 VEDACHAL. All rights reserved.</p>
        <nav aria-label="Policies">
          <ul className="m-0 flex list-none flex-wrap justify-center gap-2 p-0">
            <li>
              <Link
                to="/ledger"
                className="inline-block rounded-[var(--radius-pill)] border border-[var(--color-footer-pill-border)] px-[0.9rem] py-[0.375rem] [transition:border-color_var(--transition-fast),color_var(--transition-fast)] hover:border-[var(--color-primary)] hover:text-[var(--color-secondary)]"
              >
                The Ledger
              </Link>
            </li>
            <li>
              <Link
                to="/terms-and-services"
                className="inline-block rounded-[var(--radius-pill)] border border-[var(--color-footer-pill-border)] px-[0.9rem] py-[0.375rem] [transition:border-color_var(--transition-fast),color_var(--transition-fast)] hover:border-[var(--color-primary)] hover:text-[var(--color-secondary)]"
              >
                Terms and Services
              </Link>
            </li>
            <li>
              <Link
                to="/refund-and-return"
                className="inline-block rounded-[var(--radius-pill)] border border-[var(--color-footer-pill-border)] px-[0.9rem] py-[0.375rem] [transition:border-color_var(--transition-fast),color_var(--transition-fast)] hover:border-[var(--color-primary)] hover:text-[var(--color-secondary)]"
              >
                Refund and Return
              </Link>
            </li>
            <li>
              <Link
                to="/privacy-policy"
                className="inline-block rounded-[var(--radius-pill)] border border-[var(--color-footer-pill-border)] px-[0.9rem] py-[0.375rem] [transition:border-color_var(--transition-fast),color_var(--transition-fast)] hover:border-[var(--color-primary)] hover:text-[var(--color-secondary)]"
              >
                Privacy Policy
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
