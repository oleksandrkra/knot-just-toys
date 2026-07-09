# Knot Just Toys — Wix Headless site

Handmade knitted toys, amigurumi, and home pieces by a solo knitting artist who also
teaches master-class knitting workshops. Built with the wix-headless skill on Astro +
Wix SDK, connected to a live Wix Managed Headless backend.

- **Live URL:** https://www.knotjusttoys.com (custom domain; the original
  `wix-site-host.com` URL 301-redirects here)
- **Dashboard:** https://manage.wix.com/dashboard/71d8299f-f444-476c-8743-0cfad5523acc
- **siteId:** 71d8299f-f444-476c-8743-0cfad5523acc
- **appId:** eb71bc6a-71b7-4d61-a1a6-c9d0bfa4167c

## Business solutions connected

- **Wix Stores** (catalog V3) — product catalog, product detail, categories.
- **Wix eCommerce** — cart, hosted checkout, thank-you/order confirmation.
- **Wix Bookings** — services catalog, availability calendar, booking flow (CLASS workshops).
- **Wix CMS (Content Manager)** — About + FAQ content collections, editable from the dashboard.
- **Wix Gift Cards** — code ships but stays hidden until the Gift Card app is enabled in the dashboard (no rebuild needed).

## What's seeded

**Products (3 categories: Amigurumi Toys, Home & Decor, Tools & Materials)** — each
has an AI-generated image (Wix AI / Runware via `generate-images.mjs`):

*Amigurumi Toys*
- Ollie the Amigurumi Octopus — €34.99
- Benny the Knitted Teddy Bear — €48
- Freya the Amigurumi Fox — €36.50
- Pip the Knitted Bunny — €29.99
- Rex the Amigurumi Dinosaur — €42

*Home & Decor*
- Chunky Knit Throw Pillow — €62
- Cozy Cable-Knit Blanket — €129
- Chunky Knit Pouf Ottoman — €95
- Knitted Plant Hanger Duo — €27.50
- Waffle-Knit Table Runner — €44

*Tools & Materials* (category slug `tools-materials`)
- Bamboo Knitting Needle Set — €24.99
- Merino Wool Yarn Bundle — €38 (one skein of each of the 5 colors below)
- Merino Wool Skein — Cream / Oatmeal / Dusty Rose / Sage / Coral — €8.50 each
- Amigurumi Crochet Starter Kit — €32
- Handcrafted Wooden Yarn Bowl — €34.50

**Workshops (Wix Bookings, CLASS)** — all capped at 10 per group; session length is
set per calendar event (Learn 2 h, Amigurumi 2 h, Advanced 4 h). Site timezone is
Europe/Dublin — schedule sessions in local time via the Calendar V3 events API
(`POST /calendar/v3/bulk/events/create`, each event wrapped as `{"event": {...}}`
with the service `schedule.id` and a staff resource carrying `permissionRole: WRITER`):
- Learn to Knit: Beginner Workshop — €45
- Amigurumi Basics: Crochet Your First Toy — €60
- Advanced Cable Knitting Masterclass — €85

Sessions are scheduled manually (no recurring rule yet). Weekly pattern as of
2026-07-10: Amigurumi 3×/day Fri+Wed; Learn 1×/day Fri eve, Sat, Tue; Advanced
2×4 h/day Mon+Thu; Sundays off. Older seeded sessions remain Jul 20–29.

**CMS collections** — About (1 story row) and FAQ (5 Q&A rows).

Note: site payment currency is EUR.

## Pages

Home (`/`), About (`/about`), FAQ (`/faq`), Products (`/products`), Product detail
(`/products/[slug]`), Category (`/category/[slug]`), Services/Workshops (`/services`),
Service detail (`/services/[slug]`), Booking confirmation (`/booking-confirmation`),
Cart (`/cart`), Thank you (`/thank-you`), Gift cards (`/gift-cards`, dormant), plus
Wix-hosted checkout endpoints.

## Design system

Playful minimalism — soft cream (#FBF7F0), warm charcoal (#2B2B2B), playful coral
(#F5765B); Fraunces (headings) + DM Sans (body); Uniform Light, rounded corners.
Tokens live in `.wix/design-tokens.css` (projected from `DESIGN.md`); global styles in
`src/styles/global.css`; per-pack component styles in `src/styles/components-*.css`.
Design system container tokens: prose / md / 3xl / 6xl (no `--container-wide`).

## Local development

```bash
npm run dev       # local dev server (wix dev)
npm run build     # wix build
npm run release   # publish a new version live
```

Every Wix API call uses `Authorization: Bearer $(npx @wix/cli@latest token --site <siteId>)`
plus the `wix-site-id` header. Business-solution management recipes live under
`.agents/skills/wix-manage/`; the build/frontend playbook under `.agents/skills/wix-headless/`.
