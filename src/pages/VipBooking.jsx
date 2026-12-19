import { useEffect, useState } from "react";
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
    <div className="fd-page">
      <ClickSpark sparkColor="#6e4a29" sparkCount={10} sparkRadius={18} />
      <CustomCursor />
      <AmbientCanvas />
      <Navbar />

      <main className="fd-ledger">
        <section className="vc-res-grid">
          <div className="vc-res-info">
            <p className="fd-eyebrow">
              <span className="fd-eyebrow-num">RSV-01</span>
              <span className="fd-eyebrow-rule" aria-hidden="true" />
              <span>Reservation</span>
            </p>
            <h1 className="fd-ledger-title">
              VIP <span className="fd-keyword">Booking</span>.
            </h1>
            <p className="fd-ledger-sub">
              Reserve VEDACHAL’s private tasting salon for guided flights, intimate gatherings, and bespoke botanical pairings hosted by our head barista.
            </p>

            {meta && (
              <ol className="fd-study-list vc-res-perks">
                {meta.perks.map((perk) => (
                  <li key={perk.code}>
                    <span className="fd-study-idx">{perk.code}</span>
                    <div>
                      <strong>{perk.title}</strong>
                      <p>{perk.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>
            )}
          </div>

          <div className="vc-res-panel">
            {meta ? (
              <BookingForm
                type="vip"
                timeSlots={meta.timeSlots}
                minGuests={2}
                maxGuests={10}
              />
            ) : (
              <p className="fd-ledger-record-count">Loading salon slots...</p>
            )}
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
