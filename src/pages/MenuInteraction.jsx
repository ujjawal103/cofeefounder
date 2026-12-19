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
    <div className="fd-page relative min-h-screen bg-transparent text-[var(--color-text)]">
      <ClickSpark sparkCount={10} sparkRadius={18} />
      <CustomCursor />
      <AmbientCanvas />
      <Navbar />

      <main className="relative z-[2] mx-auto max-w-[1320px] px-8 pb-[6.5rem] pt-[8.5rem] md:px-16 md:pb-[7.5rem] md:pt-36">
        <section>
          <p className="m-0 flex items-center gap-3 text-[0.78rem] font-semibold uppercase tracking-[0.3em] text-[var(--color-primary)]">
            <span className="tabular-nums opacity-[0.76]">LAB</span>
            <span
              className="inline-block h-px w-7 bg-[var(--color-primary-border)]"
              aria-hidden="true"
            />
            <span>Menu Interaction</span>
          </p>
          <h1 className="mt-4 font-serif text-[clamp(2.8rem,5.5vw,4.9rem)] font-light leading-[1.02] tracking-[-0.025em] text-[var(--color-text-strong)]">
            Compose your own{" "}
            <span className="font-normal italic text-[var(--color-primary)]">
              pour
            </span>
            .
          </h1>
          <p className="mt-5 max-w-[42rem] text-[1rem] leading-[1.65] text-[var(--color-text-muted)]">
            Select a culinary base, pair a hand-entered botanical infusion, and choose your finish. Save your formula for our hospitality team to prepare to order.
          </p>
        </section>

        <section className="mt-16">
          {options ? (
            <PairingBuilder
              bases={options.bases}
              infusions={options.infusions}
              finishes={options.finishes}
            />
          ) : (
            <p className="m-0 text-[0.74rem] font-semibold uppercase tabular-nums tracking-[0.2em] text-[var(--color-text-muted)]">
              Loading tasting lab...
            </p>
          )}
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
