"use client";

import { useEffect, useMemo, useState } from "react";
import {
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  Users,
} from "lucide-react";
import {
  DEPOSIT_GHS,
  HERO_PHOTO,
  HERO_PHOTO_ALT,
  SALON_PHONE_DISPLAY,
  SALON_WHATSAPP,
  SERVICES,
  TIME_SLOTS,
  formatDuration,
  formatPrice,
  serviceById,
  staffById,
  staffForService,
  type Service,
  type Staff,
} from "../lib/data";
import {
  MONTH_NAMES,
  createBooking,
  isPastDay,
  isSlotFree,
  isToday,
  loadBookings,
  monthDays,
  prettyDate,
  takenSlots,
  todayKey,
  type Booking,
} from "../lib/bookings";

function toDateKey(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export default function HomePage() {
  const [mounted, setMounted] = useState(false);
  const [bookings, setBookings] = useState<Booking[]>([]);

  const [step, setStep] = useState(1);
  const [serviceId, setServiceId] = useState<string | null>(null);
  const [staffId, setStaffId] = useState<string | null>(null);
  const [calMonth, setCalMonth] = useState(() => {
    const n = new Date();
    return { year: n.getFullYear(), month: n.getMonth() };
  });
  const [dateKey, setDateKey] = useState<string | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [confirmed, setConfirmed] = useState<Booking | null>(null);
  const [depositPaid, setDepositPaid] = useState(false);
  const [payChoice, setPayChoice] = useState<"now" | "store">("now");

  useEffect(() => {
    setBookings(loadBookings());
    setMounted(true);
  }, []);

  const service: Service | undefined = serviceId ? serviceById(serviceId) : undefined;
  const staff: Staff | undefined = staffId ? staffById(staffId) : undefined;
  const staffOptions = useMemo(() => (service ? staffForService(service) : []), [service]);

  const taken = useMemo(() => {
    if (!staffId || !dateKey) return new Set<string>();
    return takenSlots(bookings, staffId, dateKey);
  }, [bookings, staffId, dateKey]);

  const days = useMemo(() => monthDays(calMonth.year, calMonth.month), [calMonth]);
  const firstDow = new Date(calMonth.year, calMonth.month, 1).getDay();

  const canPickSlot = (slot: string) => {
    if (!service || !staffId || !dateKey) return false;
    if (taken.has(slot)) return false;
    return isSlotFree(bookings, staffId, dateKey, slot, service.durationMin);
  };

  const pickService = (id: string) => {
    setServiceId(id);
    setStaffId(null);
    setDateKey(null);
    setTime(null);
    setStep(2);
  };

  const pickStaff = (id: string) => {
    setStaffId(id);
    setDateKey(null);
    setTime(null);
    setStep(3);
  };

  const pickDate = (d: Date) => {
    if (isPastDay(d)) return;
    setDateKey(toDateKey(d));
    setTime(null);
  };

  const confirmBooking = () => {
    if (!service || !staff || !dateKey || !time || !name.trim() || !phone.trim()) return;
    if (!isSlotFree(bookings, staff.id, dateKey, time, service.durationMin)) return;
    const b = createBooking({
      serviceId: service.id,
      staffId: staff.id,
      date: dateKey,
      time,
      durationMin: service.durationMin,
      customerName: name.trim(),
      customerPhone: phone.trim(),
      depositPaid: payChoice === "now" ? depositPaid : false,
    });
    setBookings(loadBookings());
    setConfirmed(b);
    setStep(5);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const startOver = () => {
    setStep(1);
    setServiceId(null);
    setStaffId(null);
    setDateKey(null);
    setTime(null);
    setName("");
    setPhone("");
    setConfirmed(null);
    setDepositPaid(false);
    setPayChoice("now");
  };

  const shiftMonth = (delta: number) => {
    setCalMonth((c) => {
      const d = new Date(c.year, c.month + delta, 1);
      return { year: d.getFullYear(), month: d.getMonth() };
    });
  };

  const waMessage = confirmed
    ? `Hello ${confirmed.customerName}! Your appointment at Glow & Grace Salon & Spa is confirmed.\n\n${serviceById(confirmed.serviceId)?.name} with ${staffById(confirmed.staffId)?.name}\n${prettyDate(confirmed.date)} at ${confirmed.time}\nDeposit: ${formatPrice(DEPOSIT_GHS)} (${confirmed.depositPaid ? "paid" : "to be paid"})\n\nWe can't wait to see you!`
    : "";

  const reminderMessage = confirmed
    ? `Reminder: Hi ${confirmed.customerName}, your ${serviceById(confirmed.serviceId)?.name} appointment is tomorrow, ${prettyDate(confirmed.date)} at ${confirmed.time}. Reply YES to confirm, or call us to reschedule.\n— Glow & Grace Salon & Spa`
    : "";

  return (
    <main id="top">
      <header className="site-header">
        <div className="container">
          <a className="brand" href="#top">
            Glow <span>&amp;</span> Grace
            <small>Salon &amp; Spa — Accra</small>
          </a>
          <nav className="nav-links" aria-label="Main">
            <a href="#services">Services</a>
            <a href="#book">Book</a>
            <a href="#visit">Visit us</a>
          </nav>
          <div className="header-actions">
            <span className="sample-badge">Sample demo</span>
            <a className="header-phone" href="tel:+233240000000">
              <Phone size={16} />{SALON_PHONE_DISPLAY}
            </a>
            <a className="btn btn-gold btn-small header-cta" href="#book">Book now</a>
          </div>
        </div>
      </header>

      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy hero-anim">
            <p className="eyebrow">Hair, nails, facials, massage and barber — Accra</p>
            <h1>
              Look good, feel good, booked in minutes.
            </h1>
            <p className="lead">
              Pick your service, pick your time — and get confirmed instantly.
              No DMs, no waiting for a call back, no guessing the price.
            </p>
            <div className="hero-actions">
              <a className="btn btn-gold" href="#book">Book now</a>
              <a className="btn btn-ghost" href="#services">See services &amp; prices</a>
            </div>
            <ul className="hero-trust">
              <li><Clock size={16} /> Open Mon–Sat, 9:00–18:00</li>
              <li><MapPin size={16} /> Accra</li>
              <li>Walk-ins welcome, subject to availability</li>
            </ul>
          </div>
          <div className="hero-photo-wrap hero-anim">
            <img className="hero-photo" src={HERO_PHOTO} alt={HERO_PHOTO_ALT} width={1000} height={1250} />
            <p className="hero-photo-chip">
              Knotless braids · from <strong>{formatPrice(serviceById("knotless-braids")?.priceGhs ?? 350)}</strong>
            </p>
          </div>
        </div>
      </section>

      <section className="section" id="services">
        <div className="container">
          <p className="eyebrow">Services &amp; prices</p>
          <h2 className="section-title">What we do — and what it costs</h2>
          <p className="section-sub">
            Every price is shown before you book. No surprises at the till.
          </p>
          <div className="sample-note">
            <strong>SAMPLE prices.</strong> These are demo prices for a fictional
            salon, shown so customers can see the cost before they ask. Not real
            prices for any real business.
          </div>
          <div className="service-grid">
            {SERVICES.map((s) => (
              <article key={s.id} className={`service-card ${serviceId === s.id ? "selected" : ""}`}>
                <img className="service-photo" src={s.photo} alt={s.photoAlt} width={1200} height={900} loading="lazy" />
                <div className="service-body">
                  <span className="cat">{s.category}</span>
                  <div className="service-top">
                    <h3>{s.name}</h3>
                    <span className="service-price">{formatPrice(s.priceGhs)}</span>
                  </div>
                  <p className="service-desc">{s.description}</p>
                  <div className="service-meta">
                    <span>{formatDuration(s.durationMin)}</span>
                    <button className="btn btn-outline btn-small" onClick={() => pickService(s.id)}>
                      Book this
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="book">
        <div className="container narrow">
          <p className="eyebrow">Book an appointment</p>
          <h2 className="section-title">Three steps, no waiting</h2>

          {mounted ? (
            <div className="booking-box">
              {step < 5 && (
                <div className="steps">
                  <span className={`step-pill ${step === 1 ? "active" : "done"}`}>1 · Service</span>
                  <span className={`step-pill ${step === 2 ? "active" : step > 2 ? "done" : ""}`}>2 · Stylist</span>
                  <span className={`step-pill ${step === 3 ? "active" : step > 3 ? "done" : ""}`}>3 · Date &amp; time</span>
                  <span className={`step-pill ${step === 4 ? "active" : ""}`}>4 · Review</span>
                </div>
              )}

              {step === 1 && (
                <>
                  <h3>Choose a service</h3>
                  <div className="pick-grid">
                    {SERVICES.map((s) => (
                      <button key={s.id} className="pick-card" onClick={() => pickService(s.id)}>
                        <img className="pick-thumb" src={s.photo} alt="" width={112} height={112} loading="lazy" />
                        <span className="pick-text">
                          <h4>{s.name}</h4>
                          <p>{s.category} · {formatDuration(s.durationMin)}</p>
                          <span className="price">{formatPrice(s.priceGhs)}</span>
                        </span>
                      </button>
                    ))}
                  </div>
                </>
              )}

              {step === 2 && service && (
                <>
                  <h3>Who would you like?</h3>
                  <p style={{ color: "var(--ink-soft)", fontSize: 14 }}>
                    {service.name} · {formatPrice(service.priceGhs)} · {formatDuration(service.durationMin)}
                  </p>
                  <div className="pick-grid">
                    <button
                      className="pick-card"
                      onClick={() => pickStaff(staffOptions[0]?.id ?? "")}
                    >
                      <span className="pick-thumb pick-thumb-icon"><Users size={24} /></span>
                      <span className="pick-text">
                        <h4>Any stylist</h4>
                        <p>Whoever is free soonest for this service</p>
                      </span>
                    </button>
                    {staffOptions.map((st) => (
                      <button key={st.id} className="pick-card" onClick={() => pickStaff(st.id)}>
                        <img className="pick-thumb" src={st.photo} alt={st.photoAlt} width={112} height={112} loading="lazy" />
                        <span className="pick-text">
                          <h4>{st.name}</h4>
                          <p>{st.role}</p>
                        </span>
                      </button>
                    ))}
                  </div>
                  <div className="row-actions">
                    <button className="btn btn-ghost btn-small" onClick={() => setStep(1)}>← Back to services</button>
                  </div>
                </>
              )}

              {step === 3 && service && staff && (
                <>
                  <h3>Pick a date &amp; time</h3>
                  <p style={{ color: "var(--ink-soft)", fontSize: 14 }}>
                    {service.name} with {staff.name} · {formatDuration(service.durationMin)} · Booked times stay visible, dashed and struck through — they can&apos;t be picked twice.
                  </p>
                  <div className="cal-wrap">
                    <div>
                      <div className="cal-head">
                        <button className="cal-nav" onClick={() => shiftMonth(-1)} aria-label="Previous month">‹</button>
                        <h3>{MONTH_NAMES[calMonth.month]} {calMonth.year}</h3>
                        <button className="cal-nav" onClick={() => shiftMonth(1)} aria-label="Next month">›</button>
                      </div>
                      <div className="cal-grid">
                        {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
                          <div key={i} className="cal-dow">{d}</div>
                        ))}
                        {Array.from({ length: firstDow }).map((_, i) => (
                          <div key={`blank-${i}`} />
                        ))}
                        {days.map((d) => {
                          const key = toDateKey(d);
                          const past = isPastDay(d);
                          const hasBookings = bookings.some(
                            (b) => b.date === key && b.staffId === staff.id && b.status !== "cancelled"
                          );
                          const full = !past && !TIME_SLOTS.some((slot) =>
                            isSlotFree(bookings, staff.id, key, slot, service.durationMin)
                          );
                          return (
                            <button
                              key={key}
                              className={`cal-day ${past ? "past" : ""} ${full ? "full" : ""} ${isToday(d) ? "today" : ""} ${dateKey === key ? "selected" : ""} ${hasBookings ? "has-bookings" : ""}`}
                              disabled={past || full}
                              onClick={() => pickDate(d)}
                              title={isToday(d) ? "Today" : undefined}
                            >
                              {d.getDate()}
                            </button>
                          );
                        })}
                      </div>
                      <p style={{ fontSize: 13, color: "var(--ink-soft)", marginTop: 10 }}>
                        ● Today &nbsp;·&nbsp; Gold outline = {staff.name} already has bookings that day &nbsp;·&nbsp; Dashed + struck through = fully booked
                      </p>
                    </div>
                    <div>
                      <h3 style={{ fontSize: 18 }}>
                        {dateKey ? prettyDate(dateKey) : "Pick a date first"}
                      </h3>
                      {dateKey && (
                        <div className="slot-list">
                          {TIME_SLOTS.map((slot) => {
                            const isTaken = taken.has(slot);
                            const fits = service ? isSlotFree(bookings, staff.id, dateKey, slot, service.durationMin) : false;
                            const unavailable = isTaken || !fits;
                            return (
                              <button
                                key={slot}
                                className={`slot-btn ${unavailable ? "taken" : ""} ${time === slot ? "selected" : ""}`}
                                disabled={unavailable}
                                onClick={() => setTime(slot)}
                              >
                                <span>{slot}</span>
                                <span className="slot-tag">
                                  {time === slot ? "Selected" : unavailable ? "Booked" : "Available"}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="row-actions">
                    <button className="btn btn-ghost btn-small" onClick={() => setStep(2)}>← Back to stylist</button>
                    <button className="btn btn-gold btn-small" disabled={!dateKey || !time} onClick={() => setStep(4)}>
                      Continue →
                    </button>
                  </div>
                </>
              )}

              {step === 4 && service && staff && dateKey && time && (
                <>
                  <h3>Review your booking</h3>
                  <table className="summary-table">
                    <tbody>
                      <tr><td>Service</td><td>{service.name}</td></tr>
                      <tr><td>Stylist</td><td>{staff.name}</td></tr>
                      <tr><td>Date</td><td>{prettyDate(dateKey)}</td></tr>
                      <tr><td>Time</td><td>{time} · {formatDuration(service.durationMin)}</td></tr>
                      <tr><td>Price</td><td>{formatPrice(service.priceGhs)}</td></tr>
                      <tr><td>Deposit to hold your slot</td><td>{formatPrice(DEPOSIT_GHS)}{payChoice === "store" ? " — pay in store" : " — pay now"}</td></tr>
                    </tbody>
                  </table>
                  <div className="form-row">
                    <div className="field">
                      <label htmlFor="cust-name">Your name</label>
                      <input id="cust-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Akosua Mensah" />
                    </div>
                    <div className="field">
                      <label htmlFor="cust-phone">WhatsApp number</label>
                      <input id="cust-phone" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="e.g. +233 24 000 0000" inputMode="tel" />
                    </div>
                  </div>
                  <div className="terms-box">
                    <h4>Before you confirm — deposit &amp; terms</h4>
                    <p>
                      A {formatPrice(DEPOSIT_GHS)} deposit holds your slot. You can
                      pay it now by MoMo, or pay it in store when you arrive.
                    </p>
                    <div className="pay-choice">
                      <label>
                        <input
                          type="radio"
                          name="pay-choice"
                          checked={payChoice === "now"}
                          onChange={() => setPayChoice("now")}
                        />
                        Pay {formatPrice(DEPOSIT_GHS)} deposit now (MoMo demo — no real money moves in this demo)
                      </label>
                      <label>
                        <input
                          type="radio"
                          name="pay-choice"
                          checked={payChoice === "store"}
                          onChange={() => setPayChoice("store")}
                        />
                        Pay in store — deposit due when I arrive
                      </label>
                    </div>
                    {payChoice === "now" && (
                      <div className="field" style={{ marginBottom: 0 }}>
                        <label>
                          <input
                            type="checkbox"
                            checked={depositPaid}
                            onChange={(e) => setDepositPaid(e.target.checked)}
                            style={{ width: "auto", marginRight: 8 }}
                          />
                          I have paid the {formatPrice(DEPOSIT_GHS)} deposit
                        </label>
                      </div>
                    )}
                    <p style={{ marginTop: 10, marginBottom: 0 }}>
                      You can cancel or reschedule free of charge up to 24 hours
                      before your appointment. If you don&apos;t show up without
                      telling us, the {formatPrice(DEPOSIT_GHS)} deposit is kept to
                      cover the empty chair.
                    </p>
                  </div>
                  <div className="row-actions">
                    <button className="btn btn-ghost btn-small" onClick={() => setStep(3)}>← Back to date &amp; time</button>
                    <button className="btn btn-gold" disabled={!name.trim() || !phone.trim()} onClick={confirmBooking}>
                      Confirm booking
                    </button>
                  </div>
                </>
              )}

              {step === 5 && confirmed && (
                <>
                  <div className="confirm-card">
                    <h3><CheckCircle2 size={22} /> You&apos;re booked!</h3>
                    <p>
                      Your appointment is confirmed instantly — no waiting for a call
                      back. Your reference is <strong>{confirmed.ref}</strong>.
                    </p>
                    <table className="summary-table">
                      <tbody>
                        <tr><td>Service</td><td>{serviceById(confirmed.serviceId)?.name}</td></tr>
                        <tr><td>Stylist</td><td>{staffById(confirmed.staffId)?.name}</td></tr>
                        <tr><td>Date</td><td>{prettyDate(confirmed.date)}</td></tr>
                        <tr><td>Time</td><td>{confirmed.time}</td></tr>
                        <tr><td>Price</td><td>{formatPrice(serviceById(confirmed.serviceId)?.priceGhs ?? 0)}</td></tr>
                        <tr><td>Deposit</td><td>{formatPrice(DEPOSIT_GHS)} — {confirmed.depositPaid ? "paid" : "to be paid"}</td></tr>
                      </tbody>
                    </table>
                  </div>

                  <div className="whatsapp-box">
                    <h4>WhatsApp confirmation — what the customer receives</h4>
                    <div className="wa-bubble">
                      {waMessage}
                      <span className="wa-time">now ✓✓</span>
                    </div>
                    <div className="row-actions">
                      <a
                        className="btn btn-green btn-small"
                        href={`https://wa.me/${confirmed.customerPhone.replace(/\D/g, "")}?text=${encodeURIComponent(waMessage)}`}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Open in WhatsApp
                      </a>
                    </div>
                  </div>

                  <div className={`deposit-box ${confirmed.depositPaid ? "paid" : ""}`}>
                    <h4 style={{ marginTop: 0 }}>Deposit — {formatPrice(DEPOSIT_GHS)} to hold your slot</h4>
                    {confirmed.depositPaid ? (
                      <p>Deposit marked as paid (demo). Your slot is held — nobody else can book it.</p>
                    ) : (
                      <>
                        <p>
                          In the real salon, the customer pays {formatPrice(DEPOSIT_GHS)} by
                          MoMo to hold the slot. No deposit, no hold — so empty chairs cost
                          the salon nothing.
                        </p>
                        <button
                          className="btn btn-gold btn-small"
                          onClick={() => {
                            const all = loadBookings().map((b) =>
                              b.id === confirmed.id ? { ...b, depositPaid: true } : b
                            );
                            setBookings(all);
                            setConfirmed({ ...confirmed, depositPaid: true });
                            if (typeof window !== "undefined") {
                              window.localStorage.setItem("glowgrace_bookings_v1", JSON.stringify(all));
                            }
                          }}
                        >
                          Simulate MoMo payment — {formatPrice(DEPOSIT_GHS)}
                        </button>
                      </>
                    )}
                  </div>

                  <div className="reminder-box">
                    <h4 style={{ marginTop: 0 }}>Day-before reminder — sent automatically</h4>
                    <p style={{ fontSize: 14, color: "var(--ink-soft)" }}>
                      The day before the appointment, the customer gets this WhatsApp
                      automatically, so the chair is never empty without warning:
                    </p>
                    <div className="wa-bubble">{reminderMessage}</div>
                  </div>

                  <div className="row-actions">
                    <button className="btn btn-gold" onClick={startOver}>Book another appointment</button>
                  </div>
                </>
              )}
            </div>
          ) : (
            <div className="booking-box"><p>Loading the booking diary…</p></div>
          )}
        </div>
      </section>

      <section className="section why-band">
        <div className="container">
          <p className="eyebrow">Why booking online works</p>
          <h2 className="section-title">No DMs. No waiting. No double bookings.</h2>
          <div className="service-grid">
            <article className="service-card">
              <h3>See the price first</h3>
              <p className="service-desc">Every service shows its price and how long it takes — before the customer ever messages you.</p>
            </article>
            <article className="service-card">
              <h3>Booked times stay visible</h3>
              <p className="service-desc">Taken slots stay on screen, dashed and struck through, and can&apos;t be picked twice, so two customers never get promised the same chair.</p>
            </article>
            <article className="service-card">
              <h3>Confirmed instantly</h3>
              <p className="service-desc">The customer gets a WhatsApp confirmation the second they book — no waiting a day for a call back.</p>
            </article>
            <article className="service-card">
              <h3>Reminders do the chasing</h3>
              <p className="service-desc">A day-before WhatsApp reminder and a small deposit to hold the slot — the chair stays full.</p>
            </article>
          </div>
        </div>
      </section>

      {mounted && (step === 3 || step === 4) && service && staff && dateKey && time && (
        <>
          <div className="sticky-bar">
            <div className="sticky-bar-inner">
              <div className="sticky-bar-summary">
                <strong>{prettyDate(dateKey)} · {time}</strong>
                <span>{service.name} with {staff.name} · {formatDuration(service.durationMin)}</span>
              </div>
              <span className="sticky-bar-price">{formatPrice(service.priceGhs)}</span>
              {step === 3 ? (
                <button className="btn btn-gold btn-small" onClick={() => setStep(4)}>Confirm →</button>
              ) : (
                <button className="btn btn-gold btn-small" disabled={!name.trim() || !phone.trim()} onClick={confirmBooking}>Confirm booking</button>
              )}
            </div>
          </div>
          <div style={{ height: 76 }} aria-hidden="true" />
        </>
      )}

      <footer className="site-footer" id="visit">
        <div className="container footer-grid">
          <div>
            <p className="footer-brand">Glow <span>&amp;</span> Grace</p>
            <p>Salon &amp; Spa — Accra</p>
            <p className="footer-note">
              This is a <strong>SAMPLE demo</strong> built to show how online booking
              works for a salon. Glow &amp; Grace is a fictional salon; all services,
              prices, staff, phone numbers and bookings are sample data. No real
              business is represented here.
            </p>
          </div>
          <div>
            <h3>Visit us</h3>
            <p>Accra, Ghana</p>
            <p>Open Mon–Sat, 9:00–18:00 · Closed Sundays</p>
            <p><a href="tel:+233240000000">{SALON_PHONE_DISPLAY}</a></p>
            <p>
              <a href={`https://wa.me/${SALON_WHATSAPP}?text=${encodeURIComponent("Hello Glow & Grace, I'd like to book an appointment.")}`} target="_blank" rel="noreferrer">
                Chat on WhatsApp
              </a>
            </p>
          </div>
          <div>
            <h3>Book</h3>
            <p><a href="#services">Services &amp; prices</a></p>
            <p><a href="#book">Book an appointment</a></p>
            <p>Deposit {formatPrice(DEPOSIT_GHS)} to hold your slot · MoMo or in store</p>
          </div>
        </div>
      </footer>

      {!(mounted && (step === 3 || step === 4) && service && staff && dateKey && time) && (
        <a
          className="wa-float"
          href={`https://wa.me/${SALON_WHATSAPP}?text=${encodeURIComponent("Hello Glow & Grace, I'd like to book an appointment.")}`}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat with Glow & Grace on WhatsApp"
        >
          <MessageCircle size={26} />
        </a>
      )}
    </main>
  );
}
