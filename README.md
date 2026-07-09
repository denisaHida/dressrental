# Atelier — Dress Rental Boutique (Demo)

A polished, mobile-first demo showing how a women's dress rental boutique could
digitize its booking process. **Not production** — no backend, no auth, no real
payments, no external APIs. Everything runs on mock JSON + local React state.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
```

`npm run build` produces a static bundle in `dist/`.

## Two experiences, one switch

A floating **Viewing as: Customer / Owner** control (bottom-right) toggles
between the two roles at any time.

### Customer
- **Landing** — elegant hero, branding, "Book Your Dress" CTA
- **Catalog** — filterable cards with image, name, sizes, price, availability
- **Dress detail** — colour gallery, size picker, calendar with booked dates
  blocked, pick pickup + return dates
- **Booking** — name / email / phone with validation
- **Checkout** — rental price, deposit, total due today, simulated card payment
- **Confirmation** — success screen with "confirmation email sent", 24-hour
  reminder, and return reminder messages

### Owner (mobile-first, bottom tab nav)
- **Dashboard** — today's pickups, today's returns, active rentals, bookings
  awaiting approval
- **Calendar** — monthly view with bookings shown by date; tap a day → tap a
  booking for full details
- **Booking management** — approve, cancel, mark picked up / returned / cleaned
  (status changes ripple into inventory + notifications)
- **Inventory** — every dress with status: available / booked / cleaning /
  maintenance, editable inline
- **Notifications** — simulated automated messages (confirmation, 24h reminder,
  return reminder, deposit received)

## Design

Premium boutique aesthetic — cream / white / beige with gold accents, serif
display type, generous whitespace, rounded cards, soft shadows. Fully responsive.

Dress imagery is rendered as self-contained parametric SVG illustrations
(`src/components/DressArt.tsx`), so the demo works completely offline.

## Tech

Vite · React · TypeScript · React Router. State lives in one context
(`src/store.tsx`); mock data in `src/data.ts`. Seed bookings are anchored to the
current date so the owner dashboard always has meaningful pickups and returns.
