import { useEffect, useState } from "react";
import AmbientCanvas from "../components/AmbientCanvas.jsx";
import ClickSpark from "../components/ClickSpark.jsx";
import CustomCursor from "../components/CustomCursor.jsx";
import Navbar from "../components/Navbar.jsx";
import SiteFooter from "../components/SiteFooter.jsx";
import FranchiseTierView from "../components/franchise/FranchiseTierView.jsx";
import { getFranchiseTier } from "../services/franchiseService.js";
import islandImg from "../assets/experience-island.jpg";

export default function PremiumCafe() {
  const [tier, setTier] = useState(null);

  useEffect(() => {
    let active = true;
    getFranchiseTier("premium-cafe").then((data) => {
      if (active) setTier(data);
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="fd-page relative min-h-screen bg-transparent text-[var(--color-text)]">
      <ClickSpark sparkCount={10} sparkRadius={18} />
      <CustomCursor />
      <AmbientCanvas />
      <Navbar />
      {tier ? (
        <FranchiseTierView tier={tier} heroImage={islandImg} />
      ) : (
        <main className="relative z-[2] mx-auto max-w-[1320px] px-8 pb-[6.5rem] pt-[8.5rem] md:px-16 md:pb-[7.5rem] md:pt-36">
          <p className="m-0 text-[0.74rem] font-semibold uppercase tabular-nums tracking-[0.2em] text-[var(--color-text-muted)]">
            Loading format details...
          </p>
        </main>
      )}
      <SiteFooter />
    </div>
  );
}
