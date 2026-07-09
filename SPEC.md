# Knot Just Toys — Project Specification

> Stub spec created during initial version control setup. Fill in / refine as the project evolves.

## Overview

A Wix Managed Headless site for **Knot Just Toys**, a solo knitting artist who sells
handmade knitted toys, amigurumi, and home pieces, and teaches master-class knitting
workshops. Built on Astro + the Wix SDK.

## Goals

- Sell handmade knitted products online (catalog, cart, secure checkout).
- Let customers book master-class knitting workshops online.
- Tell the brand story and answer common questions via editable content pages.

## Business solutions

- **Wix Stores** — product catalog, product detail, categories.
- **Wix eCommerce** — cart, hosted checkout, order confirmation.
- **Wix Bookings** — workshop services, availability calendar, booking flow.
- **Wix CMS (Content Manager)** — About + FAQ collections.
- **Wix Gift Cards** — dormant until enabled in the dashboard.

## Pages

| Page | Route | Source |
|------|-------|--------|
| Home | `/` | CMS + Stores + Bookings teasers |
| About | `/about` | CMS |
| FAQ | `/faq` | CMS |
| Products | `/products` | Wix Stores |
| Product detail | `/products/[slug]` | Wix Stores |
| Category | `/category/[slug]` | Wix Stores |
| Workshops | `/services` | Wix Bookings |
| Workshop detail | `/services/[slug]` | Wix Bookings |
| Booking confirmation | `/booking-confirmation` | Wix Bookings |
| Cart | `/cart` | Wix eCommerce |
| Thank you | `/thank-you` | Wix eCommerce |
| Gift cards | `/gift-cards` | Wix Gift Cards (dormant) |
| Checkout | Hosted by Wix | Wix eCommerce / Bookings |

## Design

Playful minimalism — soft cream (#FBF7F0), warm charcoal (#2B2B2B), playful coral
(#F5765B); Fraunces (headings) + DM Sans (body); Uniform Light, rounded corners.

## Open items / future work

- Connect a payment provider to accept real payments.
- Review store currency (currently EUR).
- Optional: enable the Wix Gift Card app.
- Optional: connect a custom domain.

See `AGENTS.md` for the live URL, dashboard link, and local development commands.
