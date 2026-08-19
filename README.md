# Solufilm Inc — Website

Next.js 16 + TypeScript + Tailwind v4 scaffold for the Solufilm Inc marketing
site, matching the brand brief (anthracite/silver/off-white/navy palette,
Space Grotesk + Inter type).

## What's built
- Home, About, Services, Gallery, FAQ, Blog (stub), Contact, Quote pages
- Sticky header with Call / Text / Get a Quote CTAs + mobile menu
- Multi-window quote form (add/remove windows, per-window dimensions,
  address/city, contact info, preferred contact method) with a
  "just request a callback" alternate mode
- `/api/quote` route stub — currently logs submissions; needs a real
  email provider (e.g. Resend) wired in before launch to (a) email the
  request to the business inbox and (b) send the customer's automatic
  confirmation email, per the brief
- Before/after + reviews sections built as placeholders, ready to swap
  in real photos and Google reviews once available

## Not yet done (see brief's "Open Items")
- Sanity (or other headless CMS) integration for self-serve editing
- Logo design (a simple placeholder mark is used in the header/footer)
- Domain registration, hosting, and business email setup
- Local SEO structured data / per-region landing content
- Real photography and Google reviews once the client's profile is live

## Local development
```bash
npm install
npm run dev
```

Note: this container's network access doesn't include
`fonts.googleapis.com`, so `next/font/google` (Inter, Space Grotesk) will
fail to build here — it works normally on Vercel or any machine with
regular internet access.
