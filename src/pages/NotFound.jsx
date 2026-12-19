import { Link } from "react-router-dom";
import AmbientCanvas from "../components/AmbientCanvas.jsx";
import ClickSpark from "../components/ClickSpark.jsx";
import CustomCursor from "../components/CustomCursor.jsx";
import Navbar from "../components/Navbar.jsx";
import OrnamentRule from "../components/OrnamentRule.jsx";
import SiteFooter from "../components/SiteFooter.jsx";

export default function NotFound() {
  return (
    <div className="fd-page relative min-h-screen bg-transparent text-[var(--color-text)]">
      <ClickSpark sparkCount={10} sparkRadius={18} />
      <CustomCursor />
      <AmbientCanvas />
      <Navbar />

      <main className="relative z-[2] flex min-h-[calc(100vh-10rem)] flex-col items-center justify-center px-8 pb-20 pt-32 text-center">
        <OrnamentRule />
        <p className="mb-2 mt-8 font-serif text-[clamp(5rem,14vw,9.5rem)] font-light leading-[0.95] tracking-[-0.04em] text-[var(--color-primary)]">
          404
        </p>
        <h1 className="m-0 font-serif text-[clamp(1.9rem,4vw,3rem)] font-light text-[var(--color-text-strong)]">
          This page could not be{" "}
          <span className="font-normal italic text-[var(--color-primary)]">
            found
          </span>
          .
        </h1>
        <p className="mb-9 mt-4 text-[0.98rem] text-[var(--color-text-muted)]">
          The entry you requested isn’t indexed in the VEDACHAL archive.
        </p>
        <div className="flex flex-wrap justify-center gap-[0.85rem]">
          <Link
            to="/"
            className="inline-flex items-center justify-center border border-[var(--color-primary)] bg-[var(--color-btn-bg)] px-8 py-4 text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-[var(--color-primary)] backdrop-blur-[6px] [transition:background-color_0.3s_ease,color_0.3s_ease,border-color_0.3s_ease] hover:border-[var(--color-btn-hover-bg)] hover:bg-[var(--color-btn-hover-bg)] hover:text-[var(--color-btn-hover-text)]"
          >
            [ Return Home ]
          </Link>
          <Link
            to="/menu"
            className="inline-flex items-center justify-center border border-[var(--color-border-strong)] bg-[var(--color-btn-bg)] px-8 py-4 text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-[var(--color-text-secondary)] backdrop-blur-[6px] [transition:background-color_0.3s_ease,color_0.3s_ease,border-color_0.3s_ease] hover:border-[var(--color-primary)] hover:bg-[var(--color-btn-hover-bg)] hover:text-[var(--color-btn-hover-text)]"
          >
            [ Explore Menu ]
          </Link>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
