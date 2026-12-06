"use client";

import { useEffect, useMemo, useState } from "react";
import { TIME_SLOTS, formatPrice, serviceById, staffById } from "../../lib/data";
import {
  cancelBooking,
  isSlotFree,
  loadBookings,
  prettyDate,
  takenSlots,
  todayKey,
  updateBooking,
  type Booking,
} from "../../lib/bookings";

export default function CustomerPage() {
  const [mounted, setMounted] = useState(false);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [reschedulingId, setReschedulingId] = useState<string | null>(null);
  const [newDate, setNewDate] = useState("");
  const [newTime, setNewTime] = useState<string | null>(null);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    setBookings(loadBookings());
    setMounted(true);
  }, []);

  const refresh = () => setBookings(loadBookings());
  const today = todayKey();

  const upcoming = useMemo(
    () =>
      bookings
        .filter((b) => b.status === "confirmed" && b.date >= today)
        .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time)),
    [bookings, today]
  );
  const past = useMemo(
    () =>
      bookings
        .filter((b) => b.status !== "confirmed" || b.date < today)
        .sort((a, b) => (b.date + b.time).localeCompare(a.date + a.time)),
    [bookings, today]
  );

  const startReschedule = (b: Booking) => {
    setReschedulingId(b.id);
    setNewDate(b.date);
    setNewTime(null);
    setNotice("");
  };

  const saveReschedule = (b: Booking) => {
    if (!newDate || !newTime) return;
    if (newDate < today) {
      setNotice("Pick a date from today onwards.");
      return;
    }
    if (!isSlotFree(bookings, b.staffId, newDate, newTime, b.durationMin)) {
      setNotice("That slot is already taken — pick another time.");
      return;
    }
    updateBooking(b.id, { date: newDate, time: newTime });
    refresh();
    setReschedulingId(null);
    setNotice(`Moved to ${prettyDate(newDate)} at ${newTime}. A WhatsApp update would go out automatically in the real system.`);
  };

  const doCancel = (b: Booking) => {
    cancelBooking(b.id);
    refresh();
    setNotice(`Booking ${b.ref} cancelled. The slot is free again for other customers.`);
  };

  const rescheduleTaken = (b: Booking): Set<string> => {
    if (!newDate) return new Set<string>();
    // Exclude this booking itself from the taken set so its own slot shows free.
    const others = bookings.filter((x) => x.id !== b.id);
    return takenSlots(others, b.staffId, newDate);
  };

  return (
    <main>
      <header className="site-header">
        <div className="container">
          <div className="brand">
            Glow <span>&amp;</span> Grace
            <small>Salon &amp; Spa — Accra</small>
          </div>
          <span className="sample-badge">Sample demo</span>
        </div>
      </header>

      <section className="section">
        <div className="container narrow">
          <p className="eyebrow">Customer demo</p>
          <h2 className="section-title">My bookings</h2>
          <p style={{ color: "var(--ink-soft)" }}>
            Your upcoming appointments, in one place. Reschedule or cancel
            without calling the salon.
          </p>
          <div className="sample-note">
            Browser-local demo — these bookings live only in this browser
            (localStorage). In the real system you would sign in and see your
            real appointments.
          </div>

          {!mounted ? (
            <p>Loading…</p>
          ) : (
            <>
              {notice && <p style={{ background: "var(--gold-soft)", border: "1px solid var(--gold)", borderRadius: 10, padding: "10px 14px" }}>{notice}</p>}

              <h3>Upcoming</h3>
              {upcoming.length === 0 ? (
                <p style={{ color: "var(--ink-soft)" }}>
                  No upcoming appointments. Book one from the public booking page
                  and it will show up here.
                </p>
              ) : (
                upcoming.map((b) => (
                  <div key={b.id} className="booking-row">
                    <div className="row-top">
                      <h4>{serviceById(b.serviceId)?.name}</h4>
                      <span className="tag tag-confirmed">Confirmed</span>
                    </div>
                    <p className="meta">
                      {prettyDate(b.date)} at {b.time} · with {staffById(b.staffId)?.name} · {formatPrice(serviceById(b.serviceId)?.priceGhs ?? 0)}
                      {" · "}Deposit: {b.depositPaid ? "paid" : "not paid"} · Ref {b.ref}
                      {b.sample ? " · " : ""}{b.sample && <span className="tag tag-sample">Sample</span>}
                    </p>
                    <p className="meta">Booked for {b.customerName} · {b.customerPhone}</p>

                    {reschedulingId === b.id ? (
                      <div style={{ marginTop: 12 }}>
                        <div className="field">
                          <label htmlFor={`rs-date-${b.id}`}>New date</label>
                          <input
                            id={`rs-date-${b.id}`}
                            type="date"
                            value={newDate}
                            min={today}
                            onChange={(e) => { setNewDate(e.target.value); setNewTime(null); }}
                          />
                        </div>
                        {newDate && (
                          <div className="slot-list">
                            {TIME_SLOTS.map((slot) => {
                              const taken = rescheduleTaken(b).has(slot);
                              const fits = isSlotFree(
                                bookings.filter((x) => x.id !== b.id),
                                b.staffId,
                                newDate,
                                slot,
                                b.durationMin
                              );
                              const unavailable = taken || !fits;
                              return (
                                <button
                                  key={slot}
                                  className={`slot-btn ${unavailable ? "taken" : ""} ${newTime === slot ? "selected" : ""}`}
                                  disabled={unavailable}
                                  onClick={() => setNewTime(slot)}
                                >
                                  <span>{slot}</span>
                                  <span className="slot-tag">{unavailable ? "Booked" : newTime === slot ? "Selected" : "Available"}</span>
                                </button>
                              );
                            })}
                          </div>
                        )}
                        <div className="row-actions">
                          <button className="btn btn-gold btn-small" disabled={!newDate || !newTime} onClick={() => saveReschedule(b)}>
                            Save new time
                          </button>
                          <button className="btn btn-ghost btn-small" onClick={() => setReschedulingId(null)}>Keep as is</button>
                        </div>
                      </div>
                    ) : (
                      <div className="row-actions">
                        <button className="btn btn-outline btn-small" onClick={() => startReschedule(b)}>Reschedule</button>
                        <button className="btn btn-danger btn-small" onClick={() => doCancel(b)}>Cancel booking</button>
                      </div>
                    )}
                  </div>
                ))
              )}

              <h3 style={{ marginTop: 28 }}>Past &amp; cancelled</h3>
              {past.length === 0 ? (
                <p style={{ color: "var(--ink-soft)" }}>Nothing here yet.</p>
              ) : (
                past.map((b) => (
                  <div key={b.id} className={`booking-row ${b.status === "cancelled" ? "cancelled" : ""} ${b.status === "no-show" ? "noshow" : ""}`}>
                    <div className="row-top">
                      <h4>{serviceById(b.serviceId)?.name}</h4>
                      <span className={`tag ${b.status === "no-show" ? "tag-noshow" : b.status === "cancelled" ? "tag-cancelled" : "tag-confirmed"}`}>
                        {b.status === "cancelled" ? "Cancelled" : b.status === "no-show" ? "No-show" : "Done"}
                      </span>
                    </div>
                    <p className="meta">
                      {prettyDate(b.date)} at {b.time} · with {staffById(b.staffId)?.name} · Ref {b.ref}
                    </p>
                  </div>
                ))
              )}
            </>
          )}
        </div>
      </section>
    </main>
  );
}
