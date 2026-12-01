# CoreShield Solutions — Website (Next.js rebuild)

A pixel-close Next.js rebuild of https://coreshield-digital-foundation.vercel.app/ —
CoreShield Solutions, a Riyadh flooring & waterproofing contractor
(Facebook: "Saudi Waterproofing & Epoxy Works").

## Pages
- `/` Home — hero video, animated stat counters, about, services, why choose us,
  recent work with lightbox, client logo marquee, testimonial carousel, FAQ, contact form
- `/about` — banner, why choose us, stats, testimonials, CTA card
- `/services` — banner, all 8 systems with full descriptions & "where it's used", 3-step process
- `/gallery` — banner, category filter, all 14 project photos with lightbox, CTA card
- `/contact` — banner, sticky contact info, quote-request form

## Features
- Full **English / العربية** language toggle with RTL layout and Arabic numerals,
  exactly like the original (choice is remembered)
- Same text, phone (0593109677), email, address, hours, social links and map as the original
- All photos converted to **WebP** (public/images, ~1.7 MB total); hero video kept as MP4
- Animations: count-up stats, scroll reveal, logo marquee, auto-advancing testimonial
  carousel, FAQ accordions, header that turns solid on scroll, floating Call / WhatsApp pills
- Fully responsive (mobile hamburger menu, stacking grids)

## Run it
```bash
npm install
npm run dev    # http://localhost:3000
npm run build  # production build
```

## Tech
Next.js 16 (App Router) · React 19 · Tailwind CSS 4 · JavaScript (no TypeScript)
