import { useState } from "react";
import { CalendarDays, Clock, Users } from "lucide-react";
import { submitReservation } from "../../services/reservationService.js";

const getToday = () => new Date().toISOString().split("T")[0];

export default function BookingForm({
  type = "table",
  timeSlots = [],
  minGuests = 1,
  maxGuests = 10,
}) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    date: getToday(),
    time: timeSlots[0] || "06:00 PM",
    guests: type === "vip" ? 4 : 2,
    notes: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState(null);
  const [error, setError] = useState("");

  const update = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.phone.trim()) {
      setError("Please fill in your name, email, and phone number.");
      return;
    }

    setSubmitting(true);
    setError("");
    try {
      const result = await submitReservation({ type, ...form });
      setConfirmation(result);
    } catch (err) {
      setError(err.message || "Unable to submit reservation.");
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmation) {
    return (
      <div className="vc-booking-confirmed" role="status">
        <p className="fd-eyebrow">
          <span className="fd-eyebrow-num">OK</span>
          <span className="fd-eyebrow-rule" aria-hidden="true" />
          <span>{type === "vip" ? "VIP Request Logged" : "Table Reserved"}</span>
        </p>
        <h2 className="vc-confirm-title">
          Reference <span className="fd-keyword">{confirmation.referenceId}</span>
        </h2>
        <p className="vc-confirm-copy">
          Thank you, <strong>{confirmation.name}</strong>. We have reserved{" "}
          <strong>
            {confirmation.guests} {confirmation.guests === 1 ? "guest" : "guests"}
          </strong>{" "}
          on <strong>{confirmation.date}</strong> at <strong>{confirmation.time}</strong>.
        </p>
        <p className="vc-confirm-note">
          Demo mode: connected to mock service (`src/services/reservationService.js`).
        </p>
        <button
          type="button"
          className="fd-bracket-btn"
          onClick={() => setConfirmation(null)}
        >
          [ Make Another Booking ]
        </button>
      </div>
    );
  }

  return (
    <form className="vc-booking-form" onSubmit={handleSubmit} noValidate>
      <div className="vc-form-row">
        <div className="vc-field">
          <label htmlFor={`${type}-name`} className="vc-field-label">
            Full Name
          </label>
          <input
            id={`${type}-name`}
            type="text"
            className="vc-input"
            placeholder="Your full name"
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            required
          />
        </div>
        <div className="vc-field">
          <label htmlFor={`${type}-phone`} className="vc-field-label">
            Phone
          </label>
          <input
            id={`${type}-phone`}
            type="tel"
            className="vc-input"
            placeholder="+91 98765 43210"
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
            required
          />
        </div>
      </div>

      <div className="vc-field">
        <label htmlFor={`${type}-email`} className="vc-field-label">
          Email Address
        </label>
        <input
          id={`${type}-email`}
          type="email"
          className="vc-input"
          placeholder="you@example.com"
          value={form.email}
          onChange={(e) => update("email", e.target.value)}
          required
        />
      </div>

      <div className="vc-form-row">
        <div className="vc-field">
          <label htmlFor={`${type}-date`} className="vc-field-label vc-label-icon">
            <CalendarDays size={13} strokeWidth={1.7} aria-hidden="true" />
            <span>Preferred Date</span>
          </label>
          <input
            id={`${type}-date`}
            type="date"
            className="vc-input"
            min={getToday()}
            value={form.date}
            onChange={(e) => update("date", e.target.value)}
          />
        </div>
        <div className="vc-field">
          <label htmlFor={`${type}-guests`} className="vc-field-label vc-label-icon">
            <Users size={13} strokeWidth={1.7} aria-hidden="true" />
            <span>Guests</span>
          </label>
          <select
            id={`${type}-guests`}
            className="vc-input"
            value={form.guests}
            onChange={(e) => update("guests", Number(e.target.value))}
          >
            {Array.from(
              { length: maxGuests - minGuests + 1 },
              (_, i) => minGuests + i
            ).map((n) => (
              <option key={n} value={n}>
                {n} {n === 1 ? "Guest" : "Guests"}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="vc-field">
        <span className="vc-field-label vc-label-icon">
          <Clock size={13} strokeWidth={1.7} aria-hidden="true" />
          <span>Preferred Time</span>
        </span>
        <div className="vc-slot-grid" role="radiogroup" aria-label="Time slots">
          {timeSlots.map((slot) => (
            <button
              key={slot}
              type="button"
              role="radio"
              aria-checked={form.time === slot}
              className={`vc-slot-btn ${form.time === slot ? "is-active" : ""}`}
              onClick={() => update("time", slot)}
            >
              {slot}
            </button>
          ))}
        </div>
      </div>

      <div className="vc-field">
        <label htmlFor={`${type}-notes`} className="vc-field-label">
          {type === "vip" ? "Tasting Preferences / Occasion" : "Seating Notes (Optional)"}
        </label>
        <textarea
          id={`${type}-notes`}
          rows={3}
          className="vc-input vc-textarea"
          placeholder={
            type === "vip"
              ? "Dietary notes, preferred cuisine style, or celebration details..."
              : "Window seat, dining counter, allergies..."
          }
          value={form.notes}
          onChange={(e) => update("notes", e.target.value)}
        />
      </div>

      {error && <p className="vc-form-error">{error}</p>}

      <button
        type="submit"
        className="fd-bracket-btn vc-submit-btn"
        disabled={submitting}
      >
        {submitting
          ? "Submitting..."
          : type === "vip"
          ? "[ Request VIP Salon ]"
          : "[ Confirm Table Booking ]"}
      </button>
    </form>
  );
}
