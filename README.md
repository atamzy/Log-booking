# Logbook Filed — SIWES Logbook Service Landing Page

A single-page, conversion-focused landing page for a personal SIWES/IT logbook
filling & submission service, serving Nsukka and Enugu.

## Files

```
index.html   — page structure & content
style.css    — design system (tokens, layout, animations, responsive rules)
script.js    — interactivity (no dependencies, vanilla JS)
images/      — favicon.svg (stamp-mark icon)
README.md    — this file
```

Open `index.html` directly in a browser, or serve the folder with any static
file server (e.g. `python3 -m http.server`) — no build step is required.

## Design direction

The visual language is drawn from the subject itself: a physical logbook.
- **Ink & paper palette** — deep ink-navy sections paired with warm paper-cream
  cards; ruled "notebook line" textures in the backgrounds.
- **Stamp motif** — a rotating circular seal on the pricing card and an
  "ink stamp" animation on the availability section, echoing how a completed
  logbook gets signed off.
- **Type** — Fraunces (display) for headlines, Inter (body) for everything
  readable, IBM Plex Mono (utility) for numbers: the slot counter, price,
  and account number.

## Things you'll likely want to edit

| What | Where |
|---|---|
| Slots remaining | `index.html` → `id="slotsRemaining"` — edit `data-remaining="12"` and `data-total="20"` |
| Price | `index.html` → `.price-card__amount` and the payment section |
| PalmPay account number | `index.html` → `id="accountNumber"` and `data-account="..."` on the copy button, plus the footer |
| WhatsApp number | Every `wa.me/234...` link in `index.html` (hero, payment section, floating button, footer) |
| FAQ content | `.faq-list` in `index.html` |
| Copy / headlines | Anywhere in `<main>` — content is plain HTML, no templating |

## Notes

- Fully responsive from ~360px mobile up to large desktop.
- Respects `prefers-reduced-motion` (animations are disabled for users who
  request it).
- No frameworks, no build tools — plain HTML/CSS/JS only, per the brief.
- Fonts are loaded from Google Fonts via `<link>` tags in `<head>`; swap for
  self-hosted fonts if you need to work fully offline.
