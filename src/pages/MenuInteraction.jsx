import { useEffect, useState } from "react";
import AmbientCanvas from "../components/AmbientCanvas.jsx";
import ClickSpark from "../components/ClickSpark.jsx";
import CustomCursor from "../components/CustomCursor.jsx";
import Navbar from "../components/Navbar.jsx";
import SiteFooter from "../components/SiteFooter.jsx";
import PairingBuilder from "../components/menu-interaction/PairingBuilder.jsx";
import { getInteractionOptions } from "../services/menuService.js";

export default function MenuInteraction() {
  const [options, setOptions] = useState(null);

  useEffect(() => {
    let active = true;
    getInteractionOptions().then((data) => {
      if (active) setOptions(data);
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

      <main className="fd-ledger">
        <section className="fd-ledger-head">
          <p className="fd-eyebrow">
            <span className="fd-eyebrow-num">LAB</span>
            <span className="fd-eyebrow-rule" aria-hidden="true" />
            <span>Menu Interaction</span>
          </p>
          <h1 className="fd-ledger-title">
            Compose your own <span className="fd-keyword">pour</span>.
          </h1>
          <p className="fd-ledger-sub">
            Select an extraction base, pair a hand-entered botanical infusion, and choose your finish. Save your formula for our baristas to brew to order.
          </p>
        </section>

        <section className="fd-archive">
          {options ? (
            <PairingBuilder
              bases={options.bases}
              infusions={options.infusions}
              finishes={options.finishes}
            />
          ) : (
            <p className="fd-ledger-record-count">Loading tasting lab...</p>
          )}
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
