# Glow & Grace Salon & Spa — Booking Demo (SAMPLE)

A sample booking demo for a fictional salon in Accra, built for a Loom
walkthrough. **Sample data only — not a real business. No real firm's name,
logo or photos are used.**

## Pages

- `/` — public booking page: service menu with sample GHS prices, 3-step
  booking flow (service → staff → date & time), instant confirmation,
  WhatsApp confirmation preview, sample GHS 100 deposit, day-before
  reminder preview.
- `/admin` — owner demo. Demo login shown on the page:
  `demo@glowgrace.com` / `demo123`. Today's bookings, customer list with
  phone numbers, no-show flagging, calendar that blocks double bookings.
- `/customer` — browser-local demo "My bookings": upcoming appointments,
  reschedule, cancel.

Bookings are stored in the browser (localStorage), so the public page,
admin and customer views all share the same diary. No backend, no email,
no Nosyra pricing anywhere in the demo.

## Run locally

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm start       # serve the production build
```

## Design

Mobile-first, light warm cream/white, serif display headlines, clean sans
body, warm gold accent. WhatsApp green is used only for the WhatsApp
confirmation button. No pink.
