import { useEffect, useState } from "react";
import { Crown } from "lucide-react";
import AmbientCanvas from "../components/AmbientCanvas.jsx";
import ClickSpark from "../components/ClickSpark.jsx";
import CustomCursor from "../components/CustomCursor.jsx";
import Navbar from "../components/Navbar.jsx";
import SiteFooter from "../components/SiteFooter.jsx";
import BookingForm from "../components/reservation/BookingForm.jsx";
import { getReservationMeta } from "../services/reservationService.js";

export default function VipBooking() {
  const [meta, setMeta] = useState(null);

  useEffect(() => {
    let active = true;
    getReservationMeta("vip").then((data) => {
      if (active) setMeta(data);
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
        <section className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-[4.5rem]">
          <div>
            <p className="m-0 flex items-center gap-3 text-[0.78rem] font-semibold uppercase tracking-[0.3em] text-[var(--color-primary)]">
              <Crown size={14} strokeWidth={1.7} aria-hidden="true" />
              <span
                className="inline-block h-px w-7 bg-[var(--color-primary-border)]"
                aria-hidden="true"
              />
              <span>VIP Reservation</span>
            </p>
            <h1 className="mt-4 font-serif text-[clamp(2.8rem,5.5vw,4.9rem)] font-light leading-[1.02] tracking-[-0.025em] text-[var(--color-text-strong)]">
              VIP{" "}
              <span className="font-normal italic text-[var(--color-primary)]">
                Booking
              </span>
              .
            </h1>
            <p className="mt-5 max-w-[42rem] text-[1rem] leading-[1.65] text-[var(--color-text-muted)]">
              Reserve VEDACHAL’s private dining salon for curated tasting flights, intimate celebrations, and bespoke botanical pairings hosted by our hospitality team.
            </p>

            {meta && (
              <ol className="mb-0 mt-8 flex list-none flex-col border-t border-[var(--color-border)] p-0">
                {meta.perks.map((perk) => (
                  <li
                    key={perk.code}
                    className="flex gap-5 border-b border-[var(--color-border)] py-[1.1rem]"
                  >
                    <span className="pt-[0.15rem] text-[0.72rem] font-semibold tabular-nums tracking-[0.2em] text-[var(--color-primary)]">
                      {perk.code}
                    </span>
                    <div>
                      <strong className="mb-[0.2rem] block text-[0.92rem] font-semibold text-[var(--color-text-strong)]">
                        {perk.title}
                      </strong>
                      <p className="m-0 text-[0.88rem] text-[var(--color-text-muted)]">
                        {perk.desc}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            )}
          </div>

          <div className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-[clamp(1.5rem,4vw,2.5rem)] [box-shadow:0_24px_60px_-36px_var(--color-shadow-strong)] [transition:background-color_var(--transition-theme),border-color_var(--transition-theme)]">
            {meta ? (
              <BookingForm
                type="vip"
                timeSlots={meta.timeSlots}
                minGuests={2}
                maxGuests={10}
              />
            ) : (
              <p className="m-0 text-[0.74rem] font-semibold uppercase tabular-nums tracking-[0.2em] text-[var(--color-text-muted)]">
                Loading salon slots...
              </p>
            )}
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
