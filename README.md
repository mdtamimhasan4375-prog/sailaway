# SailAway Rentals

Yacht & boat charter website for Bangladesh — motor yachts, sailing yachts, catamarans, speedboats, houseboats, fishing boats and traditional sampans from eight departure ports: Cox's Bazar, Saint Martin, Kuakata, Mongla (Sundarbans), Barisal, Rangamati (Kaptai Lake), Chattogram (Patenga) and Teknaf.

Static HTML/CSS/JS, GitHub Pages compatible. No build step — open `index.html` or serve the folder.

## Pages

- `index.html` — hero, featured fleet, trip planner, signature itineraries, ports, reviews
- `fleet.html` — 18 boats with search, type/port filters, capacity & sunset-budget sliders, 6 sorts, favourites, compare up to 3
- `boat.html?id=…` — gallery, specs, charter rates (hourly / half-day / sunset / full-day / multi-day), inclusions, policies, live quote calculator
- `itineraries.html` — 8 routes with stops, plus trip planner
- `ports.html` — 8 departure ports with jetty details and facilities
- `booking.html` — 3-step booking (boat/schedule → extras/details → payment), promo codes, bKash/Nagad/card/cash, `SA-` reference, 30% deposit vs balance
- `login.html`, `signup.html`, `forgot.html` — account system (salted SHA-256 hash in localStorage, never plain text)
- `dashboard.html` — bookings with cancel, favourites, SailPoints loyalty tiers, profile editing
- `about.html`, `contact.html`, `faq.html`

## Data & state

All data lives in `app.js` (boats, itineraries, ports, extras, promos). Accounts, session, bookings, favourites, compare list, newsletter, messages and theme persist in `localStorage`. Promo codes: `SAIL10`, `SUNSET15`, `FIRST500`, `FAMILY20`.

## Images

Real photography downloaded from Pexels under the Pexels License into `images/` (no hotlinking). Sources and licences: `images/SOURCES.md`.

Design: deep navy / teal / sand / coral nautical palette, Georgia serif display type, responsive layout, dark/light theme toggle.
