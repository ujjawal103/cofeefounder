import { useEffect, useState } from "react";
import AmbientCanvas from "../components/AmbientCanvas.jsx";
import ClickSpark from "../components/ClickSpark.jsx";
import CustomCursor from "../components/CustomCursor.jsx";
import Navbar from "../components/Navbar.jsx";
import SiteFooter from "../components/SiteFooter.jsx";
import BookingForm from "../components/reservation/BookingForm.jsx";
import { getReservationMeta } from "../services/reservationService.js";

export default function TableBooking() {
  const [meta, setMeta] = useState(null);

  useEffect(() => {
    let active = true;
    getReservationMeta("table").then((data) => {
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
              <span className="fd-eyebrow-num">RSV-02</span>
              <span className="fd-eyebrow-rule" aria-hidden="true" />
              <span>Reservation</span>
            </p>
            <h1 className="fd-ledger-title">
              Table <span className="fd-keyword">Booking</span>.
            </h1>
            <p className="fd-ledger-sub">
              Hold a seat around our central stainless-steel espresso island or quiet gallery tables for morning pour-overs, work sessions, or evening patisserie.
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
                type="table"
                timeSlots={meta.timeSlots}
                minGuests={1}
                maxGuests={8}
              />
            ) : (
              <p className="fd-ledger-record-count">Loading table slots...</p>
            )}
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
