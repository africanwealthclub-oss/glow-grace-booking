"use client";

import { useEffect, useMemo, useState } from "react";
import {
  CalendarCheck,
  CheckCircle2,
  UserX,
  Users,
  XCircle,
} from "lucide-react";
import { SALON_PHONE_DISPLAY, TIME_SLOTS, formatPrice, serviceById, staffById, STAFF } from "../../lib/data";
import {
  loadBookings,
  prettyDate,
  takenSlots,
  todayKey,
  updateBooking,
  type Booking,
} from "../../lib/bookings";

const DEMO_EMAIL = "demo@glowgrace.com";
const DEMO_PASSWORD = "demo123";

export default function AdminPage() {
  const [mounted, setMounted] = useState(false);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);
  const [error, setError] = useState("");
  const [calDay, setCalDay] = useState(todayKey());

  useEffect(() => {
    setBookings(loadBookings());
    setMounted(true);
  }, []);

  const today = todayKey();
  const todaysBookings = useMemo(
    () =>
      bookings
        .filter((b) => b.date === today && b.status !== "cancelled")
        .sort((a, b) => a.time.localeCompare(b.time)),
    [bookings, today]
  );
  const upcoming = useMemo(
    () =>
      bookings
        .filter((b) => b.date >= today && b.status !== "cancelled")
        .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time)),
    [bookings, today]
  );
  const customers = useMemo(() => {
    const map = new Map<string, { name: string; phone: string; visits: number }>();
    for (const b of bookings) {
      if (b.status === "cancelled") continue;
      const key = b.customerPhone;
      const existing = map.get(key);
      if (existing) existing.visits += 1;
      else map.set(key, { name: b.customerName, phone: b.customerPhone, visits: 1 });
    }
    return Array.from(map.values()).sort((a, b) => b.visits - a.visits);
  }, [bookings]);
  const noShows = bookings.filter((b) => b.status === "no-show").length;

  const login = () => {
    if (email.trim().toLowerCase() === DEMO_EMAIL && password === DEMO_PASSWORD) {
      setLoggedIn(true);
      setError("");
    } else {
      setError("Wrong demo login. Use the demo details shown on this page.");
    }
  };

  const refresh = () => setBookings(loadBookings());

  const toggleNoShow = (b: Booking) => {
    updateBooking(b.id, { status: b.status === "no-show" ? "confirmed" : "no-show" });
    refresh();
  };

  const markDeposit = (b: Booking) => {
    updateBooking(b.id, { depositPaid: true });
    refresh();
  };

  const shiftCalDay = (delta: number) => {
    const [y, m, d] = calDay.split("-").map(Number);
    const dt = new Date(y, m - 1, d + delta);
    const key = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(dt.getDate()).padStart(2, "0")}`;
    setCalDay(key);
  };

  return (
    <main>
      <header className="site-header">
        <div className="container">
          <div className="brand">
            Glow <span>&amp;</span> Grace
            <small>Owner demo · Admin</small>
          </div>
          <span className="sample-badge">Sample demo</span>
        </div>
      </header>

      <section className="section">
        <div className="container">
          {!mounted ? (
            <p>Loading…</p>
          ) : !loggedIn ? (
            <div className="login-card">
              <p className="eyebrow">Owner demo</p>
              <h2 className="section-title">Sign in to the demo admin</h2>
              <p style={{ color: "var(--ink-soft)" }}>
                This is a demo login for the sample salon. In the real system the
                owner signs in with their own account.
              </p>
              <div className="demo-creds">
                <strong>Demo login (shown on purpose):</strong>
                <br />
                Email: <code>{DEMO_EMAIL}</code>
                <br />
                Password: <code>{DEMO_PASSWORD}</code>
              </div>
              <div className="field">
                <label htmlFor="admin-email">Email</label>
                <input id="admin-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder={DEMO_EMAIL} />
              </div>
              <div className="field">
                <label htmlFor="admin-password">Password</label>
                <input id="admin-password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="demo123" />
              </div>
              {error && <p className="error-text">{error}</p>}
              <button className="btn btn-gold" onClick={login}>Sign in</button>
              <div className="sample-note" style={{ marginTop: 16 }}>
                SAMPLE demo — no real accounts, no real customer data. The login
                check happens in the browser only.
              </div>
            </div>
          ) : (
            <>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
                <div>
                  <p className="eyebrow">Owner demo · Today, {prettyDate(today)}</p>
                  <h2 className="section-title">Today at a glance</h2>
                </div>
                <button className="btn btn-ghost btn-small" onClick={() => setLoggedIn(false)}>Sign out</button>
              </div>

              <div className="stat-row">
                <div className="stat-card"><span className="stat-icon"><CalendarCheck size={20} /></span><div className="num">{todaysBookings.length}</div><div className="lbl">Bookings today</div></div>
                <div className="stat-card"><span className="stat-icon"><Users size={20} /></span><div className="num">{customers.length}</div><div className="lbl">Customers on file</div></div>
                <div className="stat-card"><span className="stat-icon"><UserX size={20} /></span><div className="num">{noShows}</div><div className="lbl">No-shows flagged</div></div>
              </div>

              <h3>Today&apos;s bookings</h3>
              {todaysBookings.length === 0 ? (
                <p style={{ color: "var(--ink-soft)" }}>No bookings today yet. New bookings from the public page appear here instantly.</p>
              ) : (
                todaysBookings.map((b) => (
                  <div key={b.id} className={`booking-row ${b.status === "no-show" ? "noshow" : ""}`}>
                    <div className="row-top">
                      <h4>{b.time} — {serviceById(b.serviceId)?.name}</h4>
                      <span className={`tag ${b.status === "no-show" ? "tag-noshow" : "tag-confirmed"}`}>
                        {b.status === "no-show" ? <><XCircle size={12} /> No-show</> : <><CheckCircle2 size={12} /> Confirmed</>}
                      </span>
                    </div>
                    <p className="meta">
                      {b.customerName} · {b.customerPhone} · with {staffById(b.staffId)?.name} · {formatPrice(serviceById(b.serviceId)?.priceGhs ?? 0)}
                      {" · "}Deposit: {b.depositPaid ? "paid" : "not paid"}
                      {b.sample ? " · " : ""}{b.sample && <span className="tag tag-sample">Sample</span>}
                    </p>
                    <div className="row-actions">
                      <button className="btn btn-outline btn-small" onClick={() => toggleNoShow(b)}>
                        {b.status === "no-show" ? "Undo no-show" : "Flag no-show"}
                      </button>
                      {!b.depositPaid && (
                        <button className="btn btn-ghost btn-small" onClick={() => markDeposit(b)}>Mark deposit paid</button>
                      )}
                      <a className="btn btn-green btn-small" href={`https://wa.me/${b.customerPhone.replace(/\D/g, "")}`} target="_blank" rel="noreferrer">
                        WhatsApp {b.customerName.split(" ")[0]}
                      </a>
                    </div>
                  </div>
                ))
              )}

              <h3 style={{ marginTop: 32 }}>Diary — double bookings blocked</h3>
              <p style={{ color: "var(--ink-soft)", fontSize: 14 }}>
                Pick a day to see every stylist&apos;s diary. Taken slots are already
                booked — the public page can&apos;t offer them again.
              </p>
              <div className="cal-head">
                <button className="cal-nav" onClick={() => shiftCalDay(-1)} aria-label="Previous day">‹</button>
                <h3 style={{ fontSize: 18 }}>{prettyDate(calDay)}</h3>
                <button className="cal-nav" onClick={() => shiftCalDay(1)} aria-label="Next day">›</button>
              </div>
              {STAFF.map((st) => {
                const taken = takenSlots(bookings, st.id, calDay);
                const dayBookings = bookings.filter((b) => b.staffId === st.id && b.date === calDay && b.status !== "cancelled");
                return (
                  <div key={st.id} style={{ marginBottom: 16 }}>
                    <h4 style={{ margin: "8px 0" }}>{st.name} — {st.role}</h4>
                    <div className="slot-list">
                      {TIME_SLOTS.map((slot) => {
                        const b = dayBookings.find((x) => x.time === slot);
                        const isTaken = taken.has(slot);
                        return (
                          <div key={slot} className={`slot-btn ${isTaken ? "taken" : ""}`} style={{ cursor: "default" }}>
                            <span>{slot}</span>
                            <span className="slot-tag">
                              {b ? `${serviceById(b.serviceId)?.name} — ${b.customerName}` : isTaken ? "Busy (part of a longer booking)" : "Free"}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}

              <h3 style={{ marginTop: 32 }}>Customer list — the salon owns it</h3>
              <p style={{ color: "var(--ink-soft)", fontSize: 14 }}>
                Every booking adds the customer to the salon&apos;s own list — no
                marketplace in the middle, no commission.
              </p>
              <table className="table">
                <thead>
                  <tr><th>Customer</th><th>Phone / WhatsApp</th><th>Bookings</th></tr>
                </thead>
                <tbody>
                  {customers.map((c) => (
                    <tr key={c.phone}>
                      <td>{c.name}</td>
                      <td>{c.phone}</td>
                      <td>{c.visits}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <h3 style={{ marginTop: 32 }}>All upcoming bookings</h3>
              {upcoming.map((b) => (
                <div key={b.id} className={`booking-row ${b.status === "no-show" ? "noshow" : ""}`}>
                  <div className="row-top">
                    <h4>{prettyDate(b.date)} · {b.time} — {serviceById(b.serviceId)?.name}</h4>
                    <span className={`tag ${b.status === "no-show" ? "tag-noshow" : "tag-confirmed"}`}>{b.status}</span>
                  </div>
                  <p className="meta">{b.customerName} · {b.customerPhone} · with {staffById(b.staffId)?.name} · Ref {b.ref}</p>
                </div>
              ))}

              <div className="sample-note" style={{ marginTop: 24 }}>
                SAMPLE demo — all names, numbers and bookings are fictional sample
                data stored only in this browser. Salon phone on this page: {SALON_PHONE_DISPLAY} (sample).
              </div>
            </>
          )}
        </div>
      </section>
    </main>
  );
}
