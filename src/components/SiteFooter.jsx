import { Link } from "react-router-dom";

export default function SiteFooter() {
  return (
    <footer className="fd-footer">
      <div className="fd-footer-mark" aria-hidden="true">
        VEDACHAL
      </div>
      <div className="fd-footer-bar">
        <p>© 2026 VEDACHAL. All rights reserved.</p>
        <nav aria-label="Policies">
          <ul className="fd-footer-pills">
            <li>
              <Link to="/ledger">The Ledger</Link>
            </li>
            <li>
              <Link to="/terms-and-services">Terms and Services</Link>
            </li>
            <li>
              <Link to="/refund-and-return">Refund and Return</Link>
            </li>
            <li>
              <Link to="/privacy-policy">Privacy Policy</Link>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
