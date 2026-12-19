import { useState } from "react";
import { CalendarDays, Clock, Users } from "lucide-react";
import { submitReservation } from "../../services/reservationService.js";

const getToday = () => new Date().toISOString().split("T")[0];

const inputClass =
  "w-full rounded-[var(--radius-sm)] border border-[var(--color-input-border)] bg-[var(--color-input-bg)] px-[0.9rem] py-[0.72rem] text-[0.92rem] text-[var(--color-text)] outline-none placeholder:text-[var(--color-text-muted)] [transition:border-color_var(--transition-fast),box-shadow_var(--transition-fast),background-color_var(--transition-theme)] focus:border-[var(--color-primary)] focus:[box-shadow:0_0_0_3px_var(--color-focus-ring)]";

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
      <div className="flex flex-col gap-4 py-4" role="status">
        <p className="m-0 flex items-center gap-3 text-[0.78rem] font-semibold uppercase tracking-[0.3em] text-[var(--color-primary)]">
          <span className="tabular-nums opacity-[0.76]">OK</span>
          <span
            className="inline-block h-px w-7 bg-[var(--color-primary-border)]"
            aria-hidden="true"
          />
          <span>{type === "vip" ? "VIP Request Logged" : "Table Reserved"}</span>
        </p>
        <h2 className="m-0 font-serif text-[2.3rem] font-light text-[var(--color-text-strong)]">
          Reference{" "}
          <span className="font-normal italic text-[var(--color-primary)]">
            {confirmation.referenceId}
          </span>
        </h2>
        <p className="m-0 text-[0.96rem] leading-[1.65] text-[var(--color-text-secondary)]">
          Thank you, <strong>{confirmation.name}</strong>. We have reserved{" "}
          <strong>
            {confirmation.guests} {confirmation.guests === 1 ? "guest" : "guests"}
          </strong>{" "}
          on <strong>{confirmation.date}</strong> at <strong>{confirmation.time}</strong>.
        </p>
        <p className="mb-3 mt-0 text-[0.78rem] text-[var(--color-text-muted)]">
          Demo mode: connected to mock service (`src/services/reservationService.js`).
        </p>
        <button
          type="button"
          onClick={() => setConfirmation(null)}
          className="inline-flex items-center justify-center self-start border border-[var(--color-primary)] bg-[var(--color-btn-bg)] px-8 py-4 text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-[var(--color-primary)] backdrop-blur-[6px] [transition:background-color_0.3s_ease,color_0.3s_ease,border-color_0.3s_ease] hover:border-[var(--color-btn-hover-bg)] hover:bg-[var(--color-btn-hover-bg)] hover:text-[var(--color-btn-hover-text)]"
        >
          [ Make Another Booking ]
        </button>
      </div>
    );
  }

  return (
    <form className="flex flex-col gap-5" onSubmit={handleSubmit} noValidate>
      <div className="grid grid-cols-1 gap-[1.15rem] min-[600px]:grid-cols-2">
        <div className="flex flex-col gap-[0.4rem]">
          <label
            htmlFor={`${type}-name`}
            className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-[var(--color-text-muted)]"
          >
            Full Name
          </label>
          <input
            id={`${type}-name`}
            type="text"
            className={inputClass}
            placeholder="Your full name"
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            required
          />
        </div>
        <div className="flex flex-col gap-[0.4rem]">
          <label
            htmlFor={`${type}-phone`}
            className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-[var(--color-text-muted)]"
          >
            Phone
          </label>
          <input
            id={`${type}-phone`}
            type="tel"
            className={inputClass}
            placeholder="+91 98765 43210"
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
            required
          />
        </div>
      </div>

      <div className="flex flex-col gap-[0.4rem]">
        <label
          htmlFor={`${type}-email`}
          className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-[var(--color-text-muted)]"
        >
          Email Address
        </label>
        <input
          id={`${type}-email`}
          type="email"
          className={inputClass}
          placeholder="you@example.com"
          value={form.email}
          onChange={(e) => update("email", e.target.value)}
          required
        />
      </div>

      <div className="grid grid-cols-1 gap-[1.15rem] min-[600px]:grid-cols-2">
        <div className="flex flex-col gap-[0.4rem]">
          <label
            htmlFor={`${type}-date`}
            className="inline-flex items-center gap-[0.4rem] text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-[var(--color-text-muted)]"
          >
            <CalendarDays size={13} strokeWidth={1.7} className="text-[var(--color-primary)]" aria-hidden="true" />
            <span>Preferred Date</span>
          </label>
          <input
            id={`${type}-date`}
            type="date"
            className={inputClass}
            min={getToday()}
            value={form.date}
            onChange={(e) => update("date", e.target.value)}
          />
        </div>
        <div className="flex flex-col gap-[0.4rem]">
          <label
            htmlFor={`${type}-guests`}
            className="inline-flex items-center gap-[0.4rem] text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-[var(--color-text-muted)]"
          >
            <Users size={13} strokeWidth={1.7} className="text-[var(--color-primary)]" aria-hidden="true" />
            <span>Guests</span>
          </label>
          <select
            id={`${type}-guests`}
            className={inputClass}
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

      <div className="flex flex-col gap-[0.4rem]">
        <span className="inline-flex items-center gap-[0.4rem] text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-[var(--color-text-muted)]">
          <Clock size={13} strokeWidth={1.7} className="text-[var(--color-primary)]" aria-hidden="true" />
          <span>Preferred Time</span>
        </span>
        <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Time slots">
          {timeSlots.map((slot) => {
            const active = form.time === slot;
            return (
              <button
                key={slot}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => update("time", slot)}
                className={`rounded-[var(--radius-pill)] border px-[0.9rem] py-2 text-[0.74rem] font-semibold tracking-[0.08em] [transition:border-color_var(--transition-fast),color_var(--transition-fast),background-color_var(--transition-fast)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] ${
                  active
                    ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-[var(--color-primary-contrast)] hover:text-[var(--color-primary-contrast)]"
                    : "border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-secondary)]"
                }`}
              >
                {slot}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-col gap-[0.4rem]">
        <label
          htmlFor={`${type}-notes`}
          className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-[var(--color-text-muted)]"
        >
          {type === "vip" ? "Tasting Preferences / Occasion" : "Seating Notes (Optional)"}
        </label>
        <textarea
          id={`${type}-notes`}
          rows={3}
          className={`${inputClass} resize-y`}
          placeholder={
            type === "vip"
              ? "Dietary notes, preferred cuisine style, or celebration details..."
              : "Window seat, dining counter, allergies..."
          }
          value={form.notes}
          onChange={(e) => update("notes", e.target.value)}
        />
      </div>

      {error && <p className="m-0 text-[0.84rem] text-[var(--color-error)]">{error}</p>}

      <button
        type="submit"
        disabled={submitting}
        className="mt-[0.35rem] inline-flex w-full items-center justify-center border border-[var(--color-primary)] bg-[var(--color-btn-bg)] px-8 py-4 text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-[var(--color-primary)] backdrop-blur-[6px] [transition:background-color_0.3s_ease,color_0.3s_ease,border-color_0.3s_ease] hover:border-[var(--color-btn-hover-bg)] hover:bg-[var(--color-btn-hover-bg)] hover:text-[var(--color-btn-hover-text)]"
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
