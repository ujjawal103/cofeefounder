import { Link } from "react-router-dom";
import AmbientCanvas from "../components/AmbientCanvas.jsx";
import ClickSpark from "../components/ClickSpark.jsx";
import CustomCursor from "../components/CustomCursor.jsx";
import Navbar from "../components/Navbar.jsx";
import OrnamentRule from "../components/OrnamentRule.jsx";
import SiteFooter from "../components/SiteFooter.jsx";

export default function NotFound() {
  return (
    <div className="fd-page">
      <ClickSpark sparkColor="#6e4a29" sparkCount={10} sparkRadius={18} />
      <CustomCursor />
      <AmbientCanvas />
      <Navbar />

      <main className="fd-notfound">
        <OrnamentRule />
        <p className="fd-notfound-code">404</p>
        <h1 className="fd-notfound-title">
          This page could not be <span className="fd-keyword">found</span>.
        </h1>
        <p className="fd-notfound-sub">
          The entry you requested isn’t indexed in the VEDACHAL archive.
        </p>
        <div className="fd-notfound-actions">
          <Link to="/" className="fd-bracket-btn">
            [ Return Home ]
          </Link>
          <Link to="/menu" className="fd-bracket-btn fd-bracket-btn--ghost">
            [ Explore Menu ]
          </Link>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
