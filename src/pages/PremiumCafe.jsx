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
    <div className="fd-page">
      <ClickSpark sparkColor="#6e4a29" sparkCount={10} sparkRadius={18} />
      <CustomCursor />
      <AmbientCanvas />
      <Navbar />
      {tier ? (
        <FranchiseTierView tier={tier} heroImage={islandImg} />
      ) : (
        <main className="fd-ledger">
          <p className="fd-ledger-record-count">Loading format details...</p>
        </main>
      )}
      <SiteFooter />
    </div>
  );
}
