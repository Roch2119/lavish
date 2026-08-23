# Lavish x Beauty Co — UI/UX & front-end audit (v2)

**Scope:** read-only review of the App Router rebuild (`app/`, `components/`, `lib/`, `public/`). Measured from production HTML at `localhost` after `next build`, plus WCAG 2.x relative-luminance for every shipped text/background pair. Viewport intent is 375 / 390 / 430. No v1 HTML/CSS/JS was ported. No code was changed by this document.

## Summary

This is no longer a beauty template with a photograph dropped on it. The page is a request flow for a lash studio: prices first, fills as a quiet table, work as a feature grid, pickup as retail, policies as house rules, and a form that says it will confirm on Instagram. Gold is a ladder and a selected state, not a fill. Type steps. Sections paint without JavaScript. The remaining gaps are photographs, the real script lockup, confirmed hours/policies, and a booking destination — client content, not chrome.

## What’s working

- One `<h1>` (“LAVISH” / Lavish x Beauty Co). Section titles are `<h2>`. Service and product names are `<p>`. Zero `<h3>`s. No heading soup.
- Type scale is the token list only: 12 / 14 / 16 / 20 / 28 / 40 / 64. Wordmark 64px, section titles 40px, 1.1–1.2 heading leading.
- Buttons are ink on cream, 2px radius, never gold, never pills. Secondary is an ink hairline.
- Full sets are a graduated ladder (width, photo aspect, gold rule weight). Fills are a plain list. Products are not a third service tab.
- Policies are numbered `<details name="studio-policies">` — exclusive in supporting browsers, operable with JavaScript disabled. Open state is gold-ink + gold rule (selected state). `aria-controls` on each summary; expanded/collapsed is the native details mapping.
- Booking is a real `<form>` with visible labels, `autocomplete`, `inputmode="tel"`, native date + morning/afternoon windows, four states, on-page success copy, POST to `/api/booking`. No `alert()`, no fake calendar, no struck-through slots.
- Gallery captions are always visible. Tiles are links, keyboard-operable. No lightbox, no hover-only meaning.
- Skip link to `#main`. `:focus-visible` is a 2px ink ring. `prefers-reduced-motion: reduce` kills animation, transition, and smooth scroll. Sections are visible in the no-JS HTML, including `#booking`.
- Fonts are `next/font` (Bodoni Moda 400/600, Jost 400/500, Latin, `display: swap`). No Google Fonts `<link>`. Production CSS ~24KB. Seven subset woff2 files ~129KB total, vs v1’s 12-weight render-blocking request.
- Lip *services* are absent. Lip *products* (liner, butter balm, oil) remain as retail.

Do not spend hours polishing the above. The table below is the work — and it is almost empty.

---

## Findings

| # | Area | Severity | Finding | File:line | Why it matters | Suggested fix |
|---|------|----------|---------|-----------|----------------|---------------|
| — | — | — | No Critical or High findings in the shipped chrome. Remaining work is client content (see below). | — | — | — |

v1’s 55 findings were re-checked against this build. Mapping:

| v1 # | v2 status |
|------|-----------|
| 1–3 Forms / `alert()` / dead contact | Gone. One request form, `/api/booking`, on-page states. |
| 4–6 Lip services / lip hero alt / lip gallery tile | Gone from UI. Hero slot is a labelled placeholder pending a lashes-only portrait. |
| 7 White on gold 2.25:1 | Gone. Buttons are cream on ink **16.29:1**. |
| 8 Sections `opacity: 0` | Gone. Production HTML paints every section. Header fade is opt-in via JS + `prefers-reduced-motion: no-preference`, and only for headers below the fold. |
| 9 `outline: none` / unfocusable calendar | Gone. Global `:focus-visible`. No calendar widget. |
| 10–12 Type scale / 12 families / heading leading 1.6 | Gone. Seven sizes, two families, heading line-height 1.1–1.2. |
| 13–15 Template hero / fake Calendly / five kicker recipes | Gone. Type in the top negative space, CTA in the thumb zone, no scrim, no chevron, no kickers. |
| 16 Soft shadows on chrome | Unused. `--shadow-*` reset in `@theme`. Cards are hairline + paper. |
| 17 Icon pack | None introduced. |
| 18–21 Gold as type / 37 gold refs / muted grey 4.02:1 | Gold is decorative (`border-gold` on the ladder and open policy). The only gold-as-text token is `--color-gold-ink` on the open policy number (**6.21:1**). Body/meta is `--color-ink-soft` (**8.29:1** on cream). |
| 22 Blush tokens | Not in the theme. |
| 23–24 Ad-hoc spacing | Section padding is 64px / 96px only. Component spacing uses the token list. |
| 25–28 Hierarchy / gallery hover captions / 11 equal rows | Ladder + table + feature tile. Captions always on. |
| 29 Products as a tab | `/products` + homepage teaser. Professional SKUs homepage-excluded. |
| 30 62 tap targets under 44px | Interactive chrome uses `--spacing-tap` (2.75rem / 44px) as `min-height` and, where the control is not full-width, `min-width`. Native OS date-picker internals are not styled. |
| 31–33 Overflow / sticky / hover meaning | One sticky header. No hover-only content. |
| 34–36 Placeholder-as-label / theatre calendar / no form states | Labels, native date, four states, retry. |
| 37–41 Heading soup / accordion AT / lightbox / skip / alts | Addressed as above. Hero alt (when the image arrives) describes a lash artist, not lip work. |
| 42–45 Unsized JPEGs / Google Fonts / ~500–600KB | `next/image` with dimensions/`fill` + `sizes`. Placeholders until assets exist, so first load is HTML+CSS+fonts only. |
| 46–48 Demo copy / invented quote / generic subtitle | Request copy is honest. No pull-quote. No “select your preferred date and time” availability claim. |
| 49 Missing meta / OG | Title, description, `theme-color`, `icon.svg`, per-route OG images (home vs products). |
| 50–55 Code health / IG name / “message me to book” | Handle names the new tab. Form is a request, not a cloned scheduler. Destination is an env var. |

---

## Contrast (shipped pairs)

Normal text AA 4.5:1, UI 3:1. Measured, not approximated.

| Pair | Ratio | Result |
|------|------:|--------|
| `#1A1A1A` on `#FAF7F2` (body, titles, prices) | 16.29 | Pass |
| `#1A1A1A` on `#F5F0E8` (footer) | 15.34 | Pass |
| `#4A4A4A` on `#FAF7F2` (secondary) | 8.29 | Pass |
| `#4A4A4A` on `#F5F0E8` | 7.81 | Pass |
| `#4A4A4A` on `#FFFFFF` (field chrome) | 8.86 | Pass |
| `#FAF7F2` on `#1A1A1A` (primary button) | 16.29 | Pass |
| `#6F5A24` on `#FAF7F2` (open policy number only) | 6.21 | Pass |
| `#6F5A24` on `#F5F0E8` | 5.85 | Pass |
| `#C9A962` on `#FAF7F2` (not used as text) | 2.11 | Fail — not used as text |
| `#FFFFFF` on `#C9A962` (not used) | 2.25 | Fail — not used |

---

## Section composition (eye path)

| Section | 1st | 2nd | 3rd | Match intent? |
|---------|-----|-----|-----|----------------|
| Hero | Wordmark in the upper left | Tagline | Rectangular request CTA in the thumb zone + city | Yes — pending the real portrait |
| Full sets | Graduated photos / rules | Name | Price in ink | Yes — intensity is layout |
| Fills | Name | Price | — | Yes — quieter than the ladder |
| Work | Feature tile | Grid | Always-on captions | Yes |
| About | Copy | Portrait slot (1.2 / 0.8 at `md`) | — | Yes; no fake cite |
| Pickup | Three retail rows | View all | — | Yes |
| Policies | Numbered titles | Panel after open | Unconfirmed note | Yes |
| Request | Honest lead | Form | Success/error in place | Yes |
| Footer | Handle | Hours from `lib/hours.ts` | Contact via Instagram | Yes |

---

## Top 5 highest-leverage changes

None in chrome. The next work is all blocked on the client (below). When photographs arrive, drop them into the existing `src?` slots — aspect ratios are already locked.

---

## Blocked on client content

These are blockers. Do not invent replacements. They are **not** findings against this build.

- **Hero photograph** without lip cards (or a crop that excludes them). Slot is labelled `hero — 3:4`. Set `HERO_SRC` in `components/home/Hero.tsx`.
- **Lash gallery images** (four slots: volume feature, hybrid, wet, mega).
- **Product stills** for eight SKUs, plus which items are actually in stock.
- **Portrait of Skye** for About.
- **About copy** — two or three sentences in her voice. No invented quote.
- **Real script lockup SVG** for “x beauty co.” The file at `public/brand/x-beauty-co.svg` is a stand-in (Times italic in an SVG, not a webfont and not her mark). Swap the file; do not add a script family.
- **Pickup rules:** when she has product, how to reserve, whether a deposit applies, hours for collection.
- **Booking destination:** `BOOKING_DESTINATION_URL` (webhook / form backend). Until set, the API returns 503 and the form shows the error + retry state. If she uses GlossGenius / Vagaro / Square / Booksy, set `NEXT_PUBLIC_BOOKING_MODE=platform` and `NEXT_PUBLIC_BOOKING_PLATFORM_URL` — `BookingSection` collapses to a heading + outbound button; the form file is untouched.
- **Confirm hours** Tuesday–Saturday 9–6 / Sunday–Monday closed. Data is in `lib/hours.ts` with `confirmed: false`. The date field refuses closed days against this file.
- **Confirm prices** still match the published list in `lib/services.ts` and `lib/products.ts`.
- **Confirm policies** — deposit $25, 24h, 10-minute late, 50% no-show are in `lib/policies.ts` with `confirmed: false`. Aftercare and the fill explainer are explicit awaiting-copy placeholders.
- **Studio address** if she wants it public (city only today).
- **Public handle confirmation** that it is exactly `@lavishxbeautyco`.

Not lorem. Not dummy testimonials. Not fake $99 specials. Not a calendar.

---

*Audit date: 20 Aug 2026. Rebuild reviewed; this document only.*
