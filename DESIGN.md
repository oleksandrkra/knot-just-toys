---
version: alpha
name: "Knot Just Toys"
colors:
  paper: "#FBF7F0"
  paper-warm: "#F3EADD"
  ink: "#2B2B2B"
  ink-soft: "#514E49"
  mute: "#6F6A60"
  rule: "#E7DECF"
  accent: "#F5765B"
  cream: "#FFFDF8"
  error: "#C4452F"
typography:
  display: { fontFamily: "Fraunces" }
  body: { fontFamily: "DM Sans" }
rounded:
  sm: "0.5rem"
  md: "1rem"
  lg: "1.5rem"
  xl: "2rem"
containers:
  prose: "42rem"
  md: "28rem"
  3xl: "48rem"
  6xl: "72rem"
googleFontsHref: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;0,9..144,600;1,9..144,400&family=DM+Sans:wght@400;500;600;700&display=swap"
---
# Knot Just Toys — design tokens

The YAML frontmatter above is the canonical, machine-read design spec
(format: `references/shared/DESIGN_MD.md`). This body is documentation only
and is never parsed.

## Brand feel

Playful minimalism: a clean, whitespace-forward cream canvas that lets the
handmade knitted pieces be the stars, with a cheerful coral accent and soft,
rounded forms that nod to loops of yarn. Calm and uncluttered, but warm and
characterful — never sterile, never busy.

## Color roles

Page color strategy is **Uniform Light** — a light `paper` with dark `ink`
throughout. Every role is a tonal member of the three approved hues (soft
cream, warm charcoal, playful coral); no new hue families are introduced.

- `paper` `#FBF7F0` — the primary soft-cream background (approved bg).
- `paper-warm` `#F3EADD` — a slightly deeper warm-sand surface for alternating
  sections and cards, still in the cream family (the one restrained supporting
  tint the direction allows).
- `ink` `#2B2B2B` — primary warm-charcoal text and dark fills (approved text).
- `ink-soft` `#514E49` — softened charcoal for secondary text and subheads.
- `mute` `#6F6A60` — warm muted gray for captions and metadata (AA on paper).
- `rule` `#E7DECF` — soft warm dividers and borders, a lightened cream tone.
- `accent` `#F5765B` — the playful coral for emphasis, links, and calls to
  action (approved accent).
- `cream` `#FFFDF8` — the lightest near-white cream surface for lifted cards.
- `error` `#C4452F` — a deep, saturated coral-red kept within the accent hue
  family so validation states still feel on-brand.

## Typography

- `display` — **Fraunces**, a soft, characterful display serif for headings.
- `body` — **DM Sans**, a clean humanist sans for body copy.

## Shape

Generously rounded corners echo loops of yarn: `sm` `0.5rem` for small chips,
`md` `1rem` for cards and inputs, scaling to `lg` `1.5rem` and `xl` `2rem` for
hero panels and imagery.

## Content widths

`prose` `42rem` for readable text columns; `md` `28rem`, `3xl` `48rem`, and
`6xl` `72rem` as progressively wider page max-widths, keeping the layout airy
and whitespace-forward.
