import { useEffect, useState } from "react";
import { Utensils } from "lucide-react";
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
      <ClickSpark sparkCount={10} sparkRadius={18} />
      <CustomCursor />
      <AmbientCanvas />
      <Navbar />

      <main className="fd-ledger">
        <section className="vc-res-grid">
          <div className="vc-res-info">
            <p className="fd-eyebrow">
              <Utensils size={14} strokeWidth={1.7} aria-hidden="true" />
              <span className="fd-eyebrow-rule" aria-hidden="true" />
              <span>Table Reservation</span>
            </p>
            <h1 className="fd-ledger-title">
              Table <span className="fd-keyword">Booking</span>.
            </h1>
            <p className="fd-ledger-sub">
              Reserve a seat across our dining room, central counter, or quiet gallery tables for curated meals, conversations, or evening desserts.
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
