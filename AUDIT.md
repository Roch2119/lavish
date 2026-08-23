# Lavish x Beauty Co — UI/UX & front-end audit

**Scope:** read-only review of `index.html`, `style.css`, `script.js`, and `images/`. Measured at 375×812, 390×844, and 430×932. Contrast ratios are WCAG 2.x relative-luminance, not approximations. No code was changed.

## Summary

This currently looks like a **$500 beauty template with a $5,000 photograph dropped on it**, not a $5,000 site. The single biggest reason is that the page is still performing a demo: Playfair-on-cream, pill-shaped gold CTAs, a centred stack, and a fake Calendly clone whose submit button `alert()`s “this is a demo mockup.” Skye’s real portrait and real lash menu are doing all the credibility work; the chrome around them is generic Canva-to-web. Instagram clients will open this on a phone, tap Book Now, and be told the studio is not real yet — that is the opposite of premium. Until lips are gone, the booking request actually reaches her, and gold stops being used as both a metallic accent *and* body chrome, this will not survive a 15-second Instagram-in-app glance from a paying client.

## What’s working

- The lash rate-card (name / dotted-rule energy / price) is the right object. It is not the usual six rounded icon cards. Keep this.
- Studio policies as a numbered accordion matches her Instagram graphic and reads like house rules, not a FAQ template.
- Tokens exist (`:root` in `style.css`) even though the rest of the file ignores them.
- Gallery tiles have `aspect-ratio`, so those images should not CLS once they arrive.
- At 375px there is no horizontal overflow (`document.scrollWidth === 375`). `overflow-x: hidden` on `body` is hiding the problem rather than proving there isn’t one, but the live layout did not spill.
- Mobile section headers are left-aligned. That is the one composition choice that does not look like a ThemeForest demo.
- Hero `Book Now` is a real tap target (~46px tall). The rest of the chrome is not.

Do not spend hours polishing the above. The table below is the work.

---

## Findings

| # | Area | Severity | Finding | File:line | Why it matters | Suggested fix |
|---|------|----------|---------|-----------|----------------|---------------|
| 1 | Forms / booking | Critical | Booking is not a form. There is no `<form>`, no service field, no name, no phone/email/Instagram, no notes. `handleBooking()` always `alert()`s that this is a demo. | `index.html:276–326`; `script.js:305–307` | A client from Instagram taps the thing the whole site points at and is told the studio is fake. Unshippable. | Replace the widget with a real `<form>`: service `<select>` (lashes only), preferred date, preferred time, name, mobile (`tel` + `inputmode="tel"`), optional note. POST to a form backend or `mailto:` she actually reads. Success state on the page, not `alert()`. |
| 2 | Forms / booking | Critical | Date and time are theatre. Calendar allows Sun/Mon though the footer says closed. Times are a hardcoded list with 12:00 PM and 5:00 PM struck through for no reason. Selecting a date does not change times. Submit does not read the selection. | `index.html:312–322`; `script.js:239–300`; hours at `index.html:348–351` | A “request” that ignores her hours and the user’s taps is lying. Thumb-pain plus distrust. | If keeping a calendar: disable closed days, generate slots from real hours, require date+time before submit. Better: native `<input type="date">` + `<input type="time">` or a short list of windows (“Tue–Sat, morning / afternoon”) — native pickers are built for thumbs. |
| 3 | Forms / contact | Critical | Contact form also `preventDefault()` + demo `alert()`, then `reset()`. No `action`, no `name` attributes, so even a no-JS POST would send nothing. | `index.html:368–373`; `script.js:309–313` | Second dead end on the same page. | Wire to the same backend as booking. Show an on-page confirmation she can screenshot (“Message sent — I’ll reply on Instagram or email”). Disable the button while submitting. |
| 4 | Content / scope | Critical | Lips are still a first-class category. Title, hero kicker, about headline, about body, services subtitle, Lips tab, full `lips[]` menu, gallery tile. | `index.html:6, 55, 59, 81, 85–86, 106, 111, 141–143`; `script.js:62–88` | The brief is lashes only. The page still sells filler. That is a brand-liability problem, not a copy nit. | Purge every lip string. Delete the Lips tab and `servicesData.lips`. Replace `gallery-03.jpg`. Recrop or reshoot `hero.jpg` so the fan of cards does not lead with lips. |
| 5 | Content / scope | Critical | Hero photograph itself still presents lip work. Cards in her hand include lip close-ups; alt text names “lash and lip work”. | `index.html:55`; `images/hero.jpg` | Copy can be fixed in an hour. The image is what Instagram traffic actually sees. | New crop or new hero that is lashes / studio / Skye, no lip cards. Alt: describe the lash artist, not a retired service. |
| 6 | Content / scope | Critical | Gallery is three tiles and one of them is lips (`Lip Enhancement`, `gallery-03.jpg`). | `index.html:141–144`; `images/gallery-03.jpg`; `images/README.md:7` | A 3-image portfolio where 33% is out of scope looks unfinished and off-brief. | Swap in a lash set. Do not ship a 2-tile gallery. |
| 7 | Colour | Critical | Primary CTA text is white (`#FFFFFF`) on gold (`#C9A962`): **2.25:1**. Fails AA for all text (needs 4.5:1) and for UI (3:1). Same pair on selected calendar days, selected time slots, `::selection`. | `style.css:6–7, 79–81, 234–235, 326–327, 455–456, 1072–1075, 1117–1120, 1131–1134` | The most important button on a phone is the least readable chrome on the page. Metallic gold is being asked to be a solid fill. It isn’t. | Keep gold as a hairline/rule. Make buttons near-black (`#1A1A1A`) with cream or gold-outline type, or use gold-dark `#A8893D` only if text is `#1A1A1A` (that pair is ~3.3:1 — still short; darken the fill to ~`#6F5A24` or similar until 4.5:1). |
| 8 | A11y / JS | Critical | Every `.section` starts at `opacity: 0` and only becomes `.visible` via IntersectionObserver. No-JS, slow JS, and hash landings (`#services`, `#booking`) paint a blank cream page. Headless captures of those hashes were ~2.5KB solid cream. | `style.css:114–124`; `script.js:318–333` | Instagram in-app browser + a mid-range Android is exactly the “JS late, user gone” case. Deep links to Book are a blank screen until the observer fires — if it fires. | Sections visible by default. Use `@media (prefers-reduced-motion: no-preference)` if you must fade. Never hide content behind animation. |
| 9 | Forms / a11y | Critical | Global `button { outline: none }`. Contact inputs also `outline: none` on focus; only the underline colour changes. No `:focus-visible` anywhere. Calendar days are `<div onclick>` — not in the tab order. | `style.css:96–102, 1255–1257`; `script.js:274` | Keyboard and switch users cannot see or reach the booking control. | Restore `:focus-visible` rings (2px gold-dark on cream is still weak; use `#1A1A1A`). Make days `<button type="button">`. |
| 10 | Typography | High | No type scale. **30+ distinct `font-size` values**, from `0.62rem` (9.9px) to `clamp(3.5rem, 16vw, 7rem)`. Kickers, nav, CTAs, and tabs all sit in a 0.62–0.78rem band that does not step. | `style.css` throughout; inventory below | Ad-hoc sizes read as “AI defaulted a beauty landing.” Headings do not step: at 375px `.wordmark-main` is 60px, `.section-title` is 30px, `.about-headline` is 29.6px — H1-adjacent and H2 are the same size. | Lock a scale (e.g. 12 / 14 / 16 / 20 / 28 / 40 / 64) and map every class to it. Kickers ≥12px. |
| 11 | Typography | High | Three Google families, **12 weights requested**, italics not requested. Tagline and quote are `font-style: italic` on Cormorant, so the browser synthesizes italic. Playfair 400, Cormorant 600, Montserrat 300 appear unused. | `index.html:9`; `style.css:21–23, 429–432, 592–596` | Render-blocking fonts + faux italic is the cheap tell. FOUT via `display=swap` on a wordmark this large will flash Montserrat fallback against Playfair 900. | Subset: Playfair 600/700/900, Cormorant 400 italic + 500, Montserrat 400/500. Self-host woff2 with `font-display: optional` or `swap` plus `size-adjust`. Preload the wordmark file. |
| 12 | Typography | High | Body measure is fine on desktop (`.about-body` `max-width: 42ch`, line-height 1.8) and a bit tight on mobile (~34 characters at 375px, 15.2px / 27.4px). `.section-title` on mobile is 30px with **48px line-height (1.6)** — heading leading copied from body. Kickers are 9.9–10.4px. | `style.css:71, 581–584, 1347–1350, 396–399, 1357–1359` | Small tracked-out gold sans is a template signature and fails contrast (see #20). Loose heading leading makes “Services” look like a subtitle, not a title. | Title line-height 1.1–1.2. Kickers 12px, letter-spacing ≤0.2em, colour `#4A4A4A` or gold-dark darkened to 4.5:1. |
| 13 | Templated | High | **Centred-everything hero + pill CTAs + cream/gold Playfair + gradient scrim.** This is the 2019–2024 beauty-template stack. Hero copy is a vertical flex column, `text-align: center`, `max-width: 36rem`. Buttons `border-radius: 50px` in five places. Overlay is a 5-stop cream gradient used to make type sit on a photo because the type was not designed into the photograph. | `index.html:53–72`; `style.css:345–383, 449–462, 231–241, 324–332, 1129–1138` | This is the section that decides $500 vs $5,000. The photo is specific; the UI is not. Pill gold “BOOK NOW” on a centred serif stack is the same as every booking-link-in-bio. | Unpin the type from the vertical centre. Put the wordmark in a corner or a short left column over the unoccupied wall in the photo. One rectangular CTA, not a pill. Drop the bounce chevron. Use the cream as a page colour, not as a fog machine on her face. |
| 14 | Templated | High | Booking widget is a **rounded cream card with a faux-Calendly calendar**. `border-radius: 12px`, gold selected-day circles, 3-up time chips. It was built to *look like* Square Appointments. | `index.html:276–326`; `style.css:956–963, 1055–1076, 1088–1127` | Decorative calendars are how demo sites die in production. Even after it submits, a fake availability grid (struck-through 12:00 / 5:00) will get her yelled at when that slot was never free. | Do not skin a scheduler she does not run. A request form with three fields looks more expensive than a broken calendar. If she later wants real booking, embed the real tool, don’t clone it. |
| 15 | Templated | High | Repeated section recipe: tiny tracked kicker → Playfair title → light Cormorant subtitle → centred block. Used for Services, Gallery, Policies, Booking, and the footer IG strip. | `index.html:103–107, 126–129, 165–168, 270–273, 337–339`; `style.css:126–165` | Predictable rhythm is fine once. Five times is a template loop. Nothing earns a grid break except About (2-col quote) and Gallery (collage). | Kill subtitles that repeat the title (“Please review before your appointment”). Let one section (Work) go full-bleed. Let Booking be a form, not a “Reservations / Book Your Experience” sermon. |
| 16 | Templated | Medium | Soft drop shadows exist as tokens and are used on the sticky nav and lightbox. Cards themselves are mostly hairlines, which is better — but `--shadow-md` is unused and `--shadow-lg` is a stock “premium” glow on the lightbox image. | `style.css:40–42, 193, 845` | Not the worst offender. Mentioned so it is not silently copied onto a products card later. | Do not put `--shadow-md` on product tiles. Hairline + paper colour is the more expensive move and you already have it. |
| 17 | Templated | Medium | Stock-looking UI icons: 18px stroke chevrons on policies, calendar chevrons, CSS-only hamburger, CSS-only scroll chevron. No icon set, but also no custom mark. | `index.html:176–178, 287–288`; `style.css:247–272, 485–502` | Harmless until you add a products section and someone drops in a shopping-bag SVG pack. | Keep line icons minimal. Do not introduce Phosphor/Feather/Font Awesome for pickup. |
| 18 | Colour | High | Gold-dark `#A8893D` on cream `#FAF7F2` is **3.11:1**. Used for kickers, prices, gallery CTA, nav hover, quote rules. Fails AA normal text (4.5:1) and is only a hair over AA large (3:1) — prices are 21.6px / weight 500, which is **not** large text. | `style.css:10, 142, 401, 678–682, 811, 904` | Gold-as-type is why the page feels fancy and why it fails. Her IG graphics make the same mistake; the site copied it. | Gold for rules, numbers, and selected states only. Prices in `#1A1A1A` or a green-black. Kickers in `#4A4A4A`. |
| 19 | Colour | High | Gold-dark on footer cream-dark `#F5F0E8`: **2.93:1**. Footer IG handle hover and `.social-link` live here. | `style.css:8, 1170–1171, 1220–1223` | Connect is the fallback when booking is broken. The handle is unreadable. | Same as #18: charcoal links, gold underline if needed. |
| 20 | Colour | High | Muted text `#7A7A7A` on cream: **4.02:1** (fail 4.5:1). On white: **4.29:1**. On cream-dark: **3.78:1**. Used for subtitles, wordmark-sub, placeholders, captions, closed days. | `style.css:16, 158, 424, 672, 1251–1252` | Secondary copy is most of the words on the page. | `#4A4A4A` on cream is 8.29:1 and already in the palette as `--color-text-light`. Use it. |
| 21 | Colour | High | Accent dilution: `--color-gold` / `--color-gold-dark` appear **37 times** in CSS. Hairlines, borders (`--color-border` is gold at 25% alpha), buttons, selected chips, kickers, prices, focus, scroll chevron, tabs. | `style.css` (token + 37 refs) | When everything is gold, nothing is. The metallic accent from her price-list graphic is spent on chrome. | One gold moment per viewport (wordmark rule, or the CTA, not both plus the calendar). Borders → warm grey. |
| 22 | Colour | Medium | Unused blush tokens `--color-blush`, `-light`, `-dark` and `--color-gold-light`. Dead palette leftover from a broader “beauty” brief. | `style.css:9, 11–13` | They will get used on a products section by accident and re-pastel the page. | Delete, or reserve blush for product photography mats only after contrast is checked. |
| 23 | Spacing | High | A spacing scale exists (`--space-xs` … `--space-3xl`) and is routinely ignored. Distinct values in use include **4px, 6px, 2px** and rem: **0.35, 0.4, 0.55, 0.62, 0.65, 0.75, 0.85, 0.9, 1.05, 1.1, 1.15, 1.25, 1.4, 1.75, 3.25, 3.5, 3.75, 4.5, 5**. Mobile overrides `--space-3xl` to 3.5rem then also hard-codes `.section { padding: 3.25rem 0 }`. | `style.css:25–32, 1320–1332, plus ad-hoc padding/margin` | Rhythm breaks between hero (100svh + 3.75rem bottom) and the 3.25rem sections. Booking card padding is 1.25rem on mobile vs `--space-lg` (2rem) desktop with no relationship. | Use the tokens or change the tokens. One vertical section padding on mobile (e.g. 64px) and one on desktop (96px). |
| 24 | Spacing | Medium | Service rows: `gap: 0.35rem; padding: 1.15rem 0`. Policy rows: `padding: var(--space-md)` (1.5rem) desktop, `1rem` mobile. Same “list of rows” idea, two rhythms. Gallery gap `0.65rem` vs `--space-md` at 768px. | `style.css:648–652, 888, 715–719, 1380–1382` | Repeated components that don’t share a beat look assembled. | One row padding for services, policies, and future product rows. |
| 25 | Hierarchy | High | **Hero (375 / 390 / 430):** eye hits (1) her face and the fan of cards, (2) the 60px LAVISH, (3) the gold pill. The kicker “LASH & LIP ARTISTRY” is 10.4px gold and loses to the photo. That matches “brand photo” more than “book a lash set.” On 430px the extra viewport height just shows more wall; copy still sits in a pile at the bottom (`align-items: flex-end` + `min-height: 100svh`). | `style.css:345–394`; measured wordmark 60px at 375 | Full-viewport heroes on tall phones push the CTA into the thumb zone *and* under a 60px sticky nav when they scroll. Fine. The composition problem is the centred stack on top of a photo that already has a focal point. | Place type in the negative space (upper wall), keep CTA in the thumb zone, stop fighting the portrait with a cream fog. |
| 26 | Hierarchy | Medium | **About:** (1) headline, (2) body, (3) quote. Correct, and the only section with a real grid break at 768px. Quote `cite` is “Fresno, California” — a location, not a person — so the pull-quote is decorative. | `index.html:78–95` | Hierarchy works; the cite is fake authority. | Cite Skye, or drop `<cite>`. |
| 27 | Hierarchy | High | **Services:** (1) tabs, (2) a long undifferentiated list of 11 H3s, (3) prices. Lashes / Lips / Products compete before a service is chosen. Full sets and fills are the same visual weight. Products as a third tab is the bolted-on retail section (see #29). | `index.html:109–117`; `script.js:5–60, 104–127` | 11 equal rows is a PDF, not a menu. The tab control is 39px tall; Lips is **33×39px**. | One lash list, grouped (Full sets / Fills / Removal) with a group label, not tabs. Products leave this section. |
| 28 | Hierarchy | Medium | **Gallery:** feature tile then two squares. On mobile, captions are always on (good). On desktop, captions are hover-only (`opacity: 0` until `:hover` / `:focus-within`) and the tiles are not focusable, so `:focus-within` never runs. | `style.css:770–790`; `script.js:203–207` | Work is the close. Hiding the name of the set on desktop is cute and useless. Click-only `<figure>` means keyboard users never open the lightbox. | Always-visible captions. `button` or `a` wrapping the image. |
| 29 | Layout system / products | High | **Can the layout absorb an in-person pickup section without looking bolted on?** Not as it stands. Products already exist as a third service tab: eight SKUs, **no descriptions**, no photos, no “reserve / pay at pickup” copy, no quantity, no CTA. They render through the same `service-row` as a $155 Mega Full Set. That is bolted on. | `index.html:112`; `script.js:89–98, 104–116` | Pickup retail is a different verb (reserve, not book). Putting it in The Menu teaches people to “book a bronzer.” A seventh copy of kicker+Playfair+subtitle would also look bolted on. | New section after Work, not a tab. Reuse the 2-column gallery grid for product stills, price in the rate-card type, one line: “Reserve for studio pickup — pay in person. No shipping.” Separate reserve form or a note field on the booking request. Do not add a cart. |
| 30 | Mobile | High | Tap targets under 44×44 at 375px (measured): hamburger **40×40**; Lips tab **33×39**; Lashes/Products tabs **39px** tall; calendar days **38×38**; month nav **36×36**; time slots **43px** tall; View Services **21px**; IG CTA **18px**; scroll chevron **18×18**; lightbox close **18×32**. 62 interactive nodes failed the 44px test. | measured live; CSS `style.css:247–249, 1014–1016, 1055–1056, 1100–1101, 1417–1420` | This audience is 100% phone, often in an Instagram webview, often with a case eating the edges. | 44px minimum. Calendar: 44px cells even if that means 6-row months with less gap. Tabs: full-width segmented control. |
| 31 | Mobile | Medium | No horizontal overflow at 375 / likely none at 390 / 430 given the same column. Wordmark `clamp(3.5rem, 16vw, 7rem)` is 60 / 62 / 69px and does not wrap. “Cancellations & No Shows” policy title is the wrap risk; at 375 it still fits with the 18px chevron. | `style.css:411`; `index.html:220` | Not broken. Watch the policy title if type sizes go up. | If titles grow, allow the chevron row to wrap, don’t shrink type below 16px. |
| 32 | Mobile | Medium | Sticky nav is 60px on small screens, 72px desktop. Transparent until `scrollY > 40`, then cream at 96% + blur. It does not eat the hero CTA (copy is bottom-aligned) but it does eat ~7% of a 812px viewport on every subsequent section. Hash-scroll subtracts nav height (good). | `style.css:177–194, 1323`; `script.js:338–348` | Acceptable. Don’t add a second sticky book bar. | Keep one sticky. Make the scrolled state opaque enough that gold-dark kickers passing under it still contrast — they currently don’t (#18). |
| 33 | Mobile | High | Hover-dependent: nav links, CTAs (`translateY(-2px)`), gallery zoom + caption, policy header opacity, calendar/time hover fills. Fine as extras except gallery captions (see #28). | `style.css:227–229, 465–467, 766–790, 897–898, 1068–1070, 1112–1115` | Phones have no hover. Don’t hide meaning behind it. | Captions and tab state must work on tap. Hover can be extra. |
| 34 | Forms | High | Contact inputs: placeholder-as-label (“Your Name / Email / Message”). No `<label>`, no `id`/`for`, no `autocomplete`, no `inputmode`, no `name`. Email `type="email"` is the only correct hint. `required` only — browser bubble, no custom error, no invalid border. | `index.html:369–371` | Placeholder-as-label disappears while typing. Autofill won’t help. Thumb users on iOS get a full keyboard for a name field. | Visible labels. `autocomplete="name"`, `email`, `tel`. `inputmode` where needed. Error text in a `<p role="alert">`. |
| 35 | Forms | High | Booking date UI is a 7-column grid of 38px circles. Painful with a thumb; no month readout bound to the grid (`#currentMonth` is a `<span>`, not a label). Static HTML says “January 2025” until JS runs. No `aria-pressed` on selected day or time. Unavailable times are still `<button>`s with `cursor: not-allowed` (they are in the a11y tree). | `index.html:291, 312–322`; `script.js:251, 295–299` | Decorative widget, hostile as a form. | Native date/time, or real buttons with `aria-pressed`. Disable unavailable slots with `disabled`. |
| 36 | Forms | High | No submitting / disabled / success / error states for either form. No timeout handling. Confirmation is a browser `alert`. | `script.js:305–313` | `alert()` in Instagram’s in-app browser is a crapshoot and looks like a blocked popup. | Inline “Request sent. I’ll confirm on Instagram.” Persist the message. |
| 37 | A11y | High | Heading order: H1 wordmark → H2s for sections → **eleven H3s** for each lash row → H3 “Request Appointment” → **H4** Location / Connect / Send a Message. Footer skips a level and treats three equal columns as H4s. Service names should not be headings. | `index.html:60, 81, 105, …`; `script.js:111` | Screen-reader users get a 20-item heading soup. | One H1. Section H2s. Service names as `<p>` or `<dt>`. Footer column titles H2 or `<p class="footer-label">`. |
| 38 | A11y | High | Policy accordion: `onclick="togglePolicy(this)"`, no `aria-expanded`, no `aria-controls`, no `id` on panels. Only one panel open at a time (good). Content stays in the DOM at `max-height: 0` (usually still announced). | `index.html:172–184`; `script.js:225–234`; `style.css:925–934` | Keyboard can toggle because they are `<button>`s — the one accordion win — but state is invisible to AT. | `aria-expanded`, `aria-controls`, `hidden` or `inert` on closed panels. |
| 39 | A11y | High | Lightbox: `role="dialog"` without `aria-modal`, no focus trap, no return focus, empty `alt` until JS copies the caption. Close control is a raw `×`. Background click closes; no instruction. Gallery items are not keyboard-operable. | `index.html:154–157`; `script.js:187–207` | Dialog pattern is incomplete. | Don’t ship a lightbox for three images. Link out to Instagram, or make a real modal. |
| 40 | A11y | Medium | `nav-toggle` `aria-label` stays “Open menu” when open. Mobile menu `aria-hidden` is toggled (good). No skip link. `html { scroll-behavior: smooth }` and bounce/fade animations ignore `prefers-reduced-motion`. | `index.html:31`; `style.css:61–62, 114–118, 491, 1306–1314`; `script.js:151–165` | Motion on a beauty site is optional; vestibular safety is not. | `aria-label` swap; `@media (prefers-reduced-motion: reduce) { * { animation: none; transition: none; } html { scroll-behavior: auto; } }`. Skip link to `#main`. |
| 41 | A11y | Medium | Images: hero alt mentions lips (out of scope). Gallery alts are specific enough. Lightbox starts `alt=""`. Product images don’t exist yet. Decorative overlay correctly `aria-hidden`. | `index.html:55, 134–142, 156` | Alt is content. | Rewrite hero; don’t use caption-as-alt only. |
| 42 | Performance | High | **No `width`/`height` on any `<img>`.** Gallery survives via CSS `aspect-ratio`. Hero is a `100svh` box so it doesn’t collapse, but LCP is an unsized JPEG with no `fetchpriority="high"` and no preload. | `index.html:55, 134–142`; `style.css:345–367, 732–738` | Instagram → 4G. LCP is this portrait. | Preload `hero.jpg` (or a 800w WebP). `fetchpriority="high"`. Width/height attributes matching intrinsic 1320×1760. |
| 43 | Performance | High | All live images are JPEG, no `srcset`/`sizes`, no WebP/AVIF. `hero.jpg` 1320×1760 / 111KB; `gallery-01.jpg` **1361×1435 / 115KB** displayed ~335px wide; `gallery-02` 640² / 45KB; `gallery-03` 480×853 / 29KB. Hero is not lazy (correct). Galleries are `loading="lazy"` (correct). Progressive JPEGs. | `images/`; `index.html:134–142` | gallery-01 is ~4× overserved on a 375px, 2x phone (need ~750px). Total image bytes on first gallery view ~300KB plus fonts. | Export 800w / 1400w WebP. `srcset`. Compress gallery-01; it is the heavy tile. |
| 44 | Performance | High | Render-blocking: Google Fonts CSS (3 families, 12 weights) + `style.css`. `preconnect` is present; no `media` trick, no subset, no self-host. JS is at end of body (good). | `index.html:7–10, 384` | Fonts are the main render-block and the FOUT source. Page CSS is 28KB — fine. | Self-host 3–4 woff2 files, preload the wordmark, subset Latin. |
| 45 | Performance | Medium | Approximate first-load weight: HTML 19KB + CSS 28KB + JS 11KB + hero 111KB + 3 gallery JPEGs 189KB + Google font files (easily 150–250KB for 12 weights). Call it **~500–600KB** before Vercel gzip, fonts dominant relative to a 4-image page. `brand-pricelist.jpg` and `brand-policies.jpg` are in `/images` but not referenced in HTML (not shipped to the client unless they guess the URL). | `images/`; `index.html` | Strict for US mobile, not catastrophic. Fonts are the waste. | Cut weights (see #11). Don’t add product PNGs at 2x Instagram export size. |
| 46 | Content | High | Demo residue in the UI copy path: booking subtitle “Select your preferred date and time”; widget pretends slots exist; contact “Send a Message” with no destination. | `index.html:273, 279, 367` | Copy promises a machine that does not exist. | “Request a time — I’ll confirm on Instagram.” Honest > concierge. |
| 47 | Content | High | Pull-quote is invented voice: “Beauty that feels intentional—never rushed.” cited to a city. | `index.html:90–92` | Dummy testimonial energy. | Real client line, or Skye, or delete. |
| 48 | Content | Medium | Generic marketing line: “Curated lash and lip artistry designed to elevate your natural beauty.” | `index.html:106` | Template sentence. | One concrete line: sets she actually does, city, private studio. |
| 49 | Content | Medium | No `<meta name="description">`, no Open Graph, no Twitter card, no favicon, no apple-touch-icon, no `theme-color`. Title still says “Lash & Lip Artistry”. | `index.html:3–10` | Instagram and iMessage unfurls will look untitled. Home-screen save looks like a white square. | OG image from a lash close-up; title “Lavish x Beauty Co — Lash Artist in Fresno”; favicon from the wordmark. |
| 50 | Content | Low | Instagram links omit that they open a new tab (`target="_blank"` + `rel="noopener"` present, accessible name is just the handle). | `index.html:148, 338, 360` | Minor. | “@lavishxbeautyco (Instagram, opens in a new tab)”. |
| 51 | Code health | Medium | Dead CSS: `.service-duration` (no duration in data), blush/gold-light tokens, `--shadow-md`, `--radius-md`. JS builds rows with inline `style="animation-delay: …"`. | `style.css:9–13, 41, 46, 687–692`; `script.js:109` | Duration class is a leftover from a richer card. Inline delay is the only inline style in the app. | Delete dead rules. Stagger with `nth-child` if you keep the animation. |
| 52 | Code health | Medium | Magic numbers vs tokens: nav 40px, calendar 36px, day grid `gap: 4px`, hamburger `gap: 6px`, chevron 18px, `translateY(24px)`, `max-height: 280px` on open policies (will clip if copy grows). | `style.css:117, 248, 932, 1014, 1035` | Policy copy from her IG is short today; a real “before your appointment” list will clip with no scroll. | `max-height: none` when open, or `grid-template-rows: 0fr / 1fr`. |
| 53 | Code health | Medium | `innerHTML` for services and calendar; `onclick` attributes mixed with `addEventListener`. `servicesData` is the CMS. | `script.js:108, 274–277`; `index.html:173` | Fine for a static page; XSS-low because data is yours. Inconsistent event binding is sloppy, not user-facing. | One binding style. Keep prices in one JSON when lips die. |
| 54 | Code health | Low | Footer `h4` + `.footer-hours { margin-top: var(--space-sm) !important; }` — the only `!important`. | `style.css:1216–1218` | Smell. | Fix the `p` margin instead. |
| 55 | Booking vs brand | High | Her own graphics (`images/brand-pricelist.jpg`, `brand-policies.jpg`) say **“MESSAGE ME TO BOOK.”** The site invented a calendar. Instagram is the actual channel; the widget fights it. | `images/brand-pricelist.jpg`; `index.html:268–326` | Premium here is “I answer you personally,” not “I have SaaS.” A fake scheduler is worse than a prominent IG CTA. | Form that emails/texts her, plus the IG handle. Don’t fake inventory. |

### Lips / out-of-scope inventory (complete)

Nails do not appear in markup, styles, or copy. Lips do, here:

| Location | File:line |
|----------|-----------|
| Document title “Lash & Lip Artistry” | `index.html:6` |
| Hero alt “lash and lip work” | `index.html:55` |
| Hero kicker “Lash & Lip Artistry · Fresno” | `index.html:59` |
| About H2 “lashes and lips” | `index.html:81` |
| About body “lash and lip artistry” | `index.html:85–86` |
| Services subtitle “lash and lip artistry” | `index.html:106` |
| Tab `data-category="lips"` | `index.html:111` |
| Gallery caption/alt/src Lip Enhancement | `index.html:141–143` |
| `servicesData.lips` (5 filler services) | `script.js:62–88` |
| Product names that are lip SKUs (these stay if makeup pickup is in scope) | `script.js:90–92` |
| Hero **photograph** fan includes lip cards | `images/hero.jpg` |
| Gallery asset | `images/gallery-03.jpg` |
| Source graphic still lists LIP ENHANCEMENTS | `images/brand-pricelist.jpg` (not rendered, still in repo) |

`--color-blush*` is a CSS token name, not a lip service. Product “Blush” at `script.js:93` is makeup and is in-scope for pickup.

### Type inventory (actually in use at 375px)

| Role | Family | Size | Weight | Line-height | Letter-spacing |
|------|--------|------|--------|-------------|----------------|
| Wordmark LAVISH | Playfair Display | 60px (`clamp` 3.5rem/16vw) | 900 | 55px (0.92) | 0.06em (mobile override) |
| x beauty co | Cormorant Garamond | 16.8px | 300 | ~1.6 (inherited) | 0.18em |
| Hero kicker | Montserrat | 10.4px | 500 | 16.6px | 0.28em |
| Tagline | Cormorant | 17.6px italic | 400 | 28px | 0.02em |
| BOOK NOW | Montserrat | 12.5px | 600 | ~20px | 0.16em |
| View Services | Montserrat | 11.5px | 500 | — | 0.14em |
| Nav wordmark | Playfair | 18.4px | 700 | — | 0.22em |
| Section kicker | Montserrat | 9.9px | 500 | 15.9px | 0.28em |
| Section title | Playfair | 30px | 700 | **48px** | -0.01em |
| Section subtitle | Cormorant | 16.8px | 300 | 23.5px (1.4) | 0.02em |
| About headline | Playfair | 29.6px | 600 | 34.9px (1.18) | -0.01em |
| About body | Montserrat | 15.2px | 400 | 27.4px (1.8) | normal · ~34cpl |
| Service name | Playfair | 18.4px | 600 | 29px | normal |
| Service price | Cormorant | 21.6px | 500 | 26px | normal |
| Service blurb | Montserrat | 13.1px | 400 | 19.7px (1.5) | normal · ~40cpl |
| Policy title | Playfair | 16.8px | 600 | normal | normal |
| Policy body | Montserrat | 14.1px | 400 | 24.6px (1.75) | normal |
| Body default | Montserrat | 16px | 400 | 25.6px (1.6) | normal |

Loaded but idle: Playfair 400, Cormorant 600, Montserrat 300. Cormorant italic files not in the Google URL.

Fallback stacks are `'Playfair Display', serif` / `'Montserrat', sans-serif` / `'Cormorant Garamond', serif` — not Inter/system-ui, but they are the **default “elegant beauty” Google trio**. Not generic Arial; still generic taste.

### Palette (actual)

| Token | Hex | Role |
|-------|-----|------|
| cream | `#FAF7F2` | Page |
| cream-dark | `#F5F0E8` | Footer, gallery placeholder |
| gold | `#C9A962` | Buttons, rules, selection |
| gold-light | `#D4B978` | Unused |
| gold-dark | `#A8893D` | Kickers, prices, links |
| blush* | `#D4A5A5` / `#E8C4C4` / `#B88888` | Unused |
| text | `#1A1A1A` | Primary |
| text-light | `#4A4A4A` | Body |
| text-muted | `#7A7A7A` | Meta |
| white | `#FFFFFF` | CTA type |
| border | `rgba(201, 169, 98, 0.25)` | Hairlines |

**Contrast failures (normal text AA 4.5:1, UI 3:1):**

| Pair | Ratio | Result |
|------|------:|--------|
| `#FFFFFF` on `#C9A962` (CTA, selected slot) | 2.25 | Fail all |
| `#C9A962` on `#FAF7F2` / `#FFFFFF` | 2.11 / 2.25 | Fail all |
| `#A8893D` on `#F5F0E8` (footer links) | 2.93 | Fail all |
| `#A8893D` on `#FAF7F2` (kickers, prices) | 3.11 | Fail normal; fail large unless ≥24px bold |
| `#FFFFFF` on `#A8893D` (CTA hover) | 3.33 | Fail normal; pass large only |
| `#7A7A7A` on `#F5F0E8` | 3.78 | Fail normal |
| `#7A7A7A` on `#FAF7F2` | 4.02 | Fail normal |
| `#7A7A7A` on `#FFFFFF` | 4.29 | Fail normal |
| `#4A4A4A` on cream | 8.29 | Pass |
| `#1A1A1A` on cream | 16.29 | Pass |

### Section composition (eye path)

| Section | 1st | 2nd | 3rd | Match intent? |
|---------|-----|-----|-----|----------------|
| Hero | Face + lip/lash cards | LAVISH | Gold pill | Partial — photo wins, service line loses |
| About | Headline | Body | Quote | Yes; cite is hollow |
| Services | Tabs (incl. Lips) | Long equal list | Prices | No — tabs compete with the menu |
| Gallery | Big lash close-up | Two small tiles (one lips) | IG link | Almost; lips tile poisons it |
| Policies | Numbered titles | Chevron | Body after tap | Yes |
| Booking | Fake calendar | Time chips | Request pill | No — looks like booking, is a demo |
| Footer / contact | IG handle | Hours | Placeholder form | IG first is correct for this client |

Asymmetry that already earns its place: About 1.2/0.8 grid; gallery feature tile. Everything else is a centred stack in a 1200px container. A products grid and a left-aligned booking form would be the next earned breaks. Another centred “The Menu”-style block would not.

---

## Top 5 highest-leverage changes

1. **Make booking a real request (and kill the Calendly costume).** Service + date + time + name + mobile, submit to Skye, on-page confirmation. Drop fake slots. ~5–8 hours including a form backend (Getform/Formspree/Netlify Forms is enough; no cart). This is the difference between demo and client site.

2. **Purge lips from copy, tabs, data, gallery, and hero.** ~2 hours for code/copy; **blocked on a replacement hero crop and at least one more lash photo.** Highest credibility fix per hour once assets exist.

3. **Stop looking like a beauty template.** One non-pill CTA, type off-centre on the hero, gold only as a rule, delete the bounce chevron and the cream fog, tighten the heading scale. ~4 hours. This is what makes it look like $5,000 instead of ThemeForest.

4. **Fix contrast and tap targets together.** Darken CTA and kicker colours to AA; 44px days/tabs/hamburger. ~1.5 hours. Instantly less “pretty but unreadable.”

5. **Products as a pickup section, not a tab.** 2-up photos, price, “reserve / pay in person.” Reuse gallery grid + rate-card type. ~3 hours plus her product shots. Do this after (1)–(3) or it will look like a third template module.

Honourable mention, 30 minutes: un-hide `.section` (finding 8) so deep links and no-JS don’t show a blank page.

---

## Blocked on client content

These are blockers. Do not invent replacements.

- **Hero image without lip cards** (or a crop that excludes them). Current `images/hero.jpg` is on-brand and off-scope at the same time.
- **Lash photos to replace `gallery-03.jpg`**, and ideally 3–6 more sets so “Work” is a gallery, not a triptych.
- **Product stills** for the pickup section (liner, balm, oil, blush, bronzer, concealer, trays, adhesive) plus which SKUs are actually in stock.
- **Pickup rules:** when she has product, how to reserve, whether a deposit applies, hours for collection.
- **Real booking path:** confirm she wants web requests at all vs Instagram DMs only (her graphics say message to book). Confirm email/SMS destination.
- **Confirm hours** Tue–Sat 9–6 / Sun–Mon closed — used in the footer, contradicted by the calendar.
- **Confirm prices** still match `script.js` / the IG price list (they look real, not lorem, but they can go stale).
- **A real sentence for About** in her voice, and either a real client quote or none.
- **Policy confirmation** — body text matches `images/brand-policies.jpg` ($25 deposit, 24h, 10-minute late, 50% no-show). Treat as hers unless she says otherwise; still confirm before legal-looking copy goes live.
- **OG/share image** and whether the public handle is exactly `@lavishxbeautyco`.
- **Studio address** if she wants it public (currently city only — correct for a private studio until she says otherwise).
- **Allergies / lash aftercare** if she wants that in “Before Your Appointment” rather than the current two sentences.

Not lorem, not dummy testimonials, not fake $99 specials. The remaining fiction is the quote, the calendar, the demo alerts, and the lip leftover. Pricing and policies look copied from her own IG, not generated.

---

*Audit date: 20 Aug 2026. No files other than this document were modified.*
