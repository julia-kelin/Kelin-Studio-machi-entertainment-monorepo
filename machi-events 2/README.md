# Machi — Events Platform (Next.js, front-end only)

A production-structured Next.js rebuild of the **Astra design-system prototype**
(`Machi Platform.dc.html` + `MachiEventCard.dc.html`). The original was a
single-file, 2,700-line prototype driven by a bespoke `<x-dc>` template runtime
with one big `screen` state machine. This project re-expresses all **31 screens**
as real routes and reusable React components, and adds proper tablet and mobile
behaviour — the prototype only ever targeted desktop.

No backend. No API routes. No database. All data lives in `src/lib/data/`.

---

## Getting started

```bash
npm install
npm run dev
```

Open **http://localhost:3000**.

```bash
npm run build && npm start   # production build
npm run typecheck            # tsc --noEmit
```

Node 20+ (minimum 18.18). **Works fully offline** — every font is bundled in
`public/fonts/` and loaded through `next/font/local`, so nothing is fetched from
`fonts.googleapis.com` at install, build or run time. Verified in a clean-room
test with both Google font domains blackholed via `/etc/hosts`.

---

## Navigating the build

A **presenter bar** sits at the top of every page (ported from the prototype):

- **Jump to** — a dropdown listing all 31 screens in the original order.
- **Fan / Partner organiser / Machi admin** — the role switch. `Machi admin`
  reveals the two admin-only console sections (Network, Partners).
- The **×** hides the bar; the preference persists.

---

## Route map

The prototype's `screen` values map onto routes one-to-one.

### Consumer (`src/app/(site)/` — sticky header + editorial footer)

| # | Prototype screen | Route |
|---|---|---|
| 01 | `home` | `/` |
| 02 | `search` | `/search?q=…` |
| 03 | `faceted` | `/events` |
| 04 | `event` | `/events/[id]` |
| 08 | `browse` | `/browse` |
| 09 | `cat` | `/category/[slug]` |
| 10 | `organiser` | `/organiser/[id]` |
| 27 | `sell` | `/sell` |
| 28 | `pricing` | `/pricing` |
| 29 | `apply` | `/apply` |
| 30 | `help` | `/help` |
| 31 | `helpArticle` | `/help/[slug]` |

### Focused flows (`src/app/(bare)/` — no site nav, by design)

| # | Prototype screen | Route |
|---|---|---|
| 05 | `checkout` | `/checkout` |
| 06 | `confirm` | `/checkout/confirmation` |
| 07 | `signin` | `/signin` |

### Organiser / admin console (`src/app/console/` — own shell)

| # | Prototype screen | Route |
|---|---|---|
| 17 | `cDashboard` | `/console` |
| 11 | `cEvents` | `/console/events` |
| 12 | `cCreate` | `/console/events/new` |
| 13 | `cGenerate` | `/console/events/draft` |
| 14 | `cBuilder` | `/console/events/builder` |
| 15 | `cTickets` | `/console/events/tickets` |
| 16 | `cPublish` | `/console/events/publish` |
| 18 | `cAgent` | `/console/agent` |
| 19 | `cOrders` | `/console/orders` |
| 20 | `cFinance` | `/console/finance` |
| 21 | `cMarketing` | `/console/marketing` |
| 22 | `cReporting` | `/console/reporting` |
| 23 | `cSettings` | `/console/settings` |
| 24 | `cPreview` | `/console/preview` |
| 25 | `aOverview` | `/console/network` |
| 26 | `aPartners` | `/console/partners` |

> The prototype's nav had a `cDash` item that matched no screen (clicking
> **Home** rendered blank). Here it points at the event dashboard.

---

## Project structure

```
src/
├── app/
│   ├── layout.tsx              fonts, metadata, AppProvider, presenter bar
│   ├── globals.css             design tokens + type ramp + utilities
│   ├── (site)/                 consumer routes (header + footer)
│   ├── (bare)/                 checkout, confirmation, sign-in
│   └── console/                organiser + admin routes (console shell)
├── components/
│   ├── layout/    SiteHeader · SiteFooter · DemoBar
│   ├── ui/        Overlay (modal / sheet / drawer) · Icons
│   ├── events/    EventCard · EventRail · CategoryStrip · DestinationRail
│   │              TicketPicker · AgentChat
│   └── console/   ConsoleShell · DataTable · Pieces · ScenarioChart
└── lib/
    ├── data/      events · partners · details · search · console
    ├── state/     AppProvider (currency, city, saved, role, order)
    ├── format.ts  FX conversion, Stripe fee maths
    └── hooks.ts   useMediaQuery, useBodyLock, useEscape
```

### Reusable components worth knowing about

**`ui/Overlay`** — one primitive behind every modal in the app. On desktop it is
a centred dialog or a right-edge drawer; below 768px the same instance becomes a
bottom sheet with a grab handle. Handles body-scroll lock, Escape, scrim
dismissal and focus move. Callers pass `variant`/`size`, not breakpoints.

**`events/EventCard`** — `grid` | `list` | `compact`, ported from
`MachiEventCard.dc.html` including all four geometric poster motifs and the
three badge tones. Save state is global, so hearting a card on the home page
shows up in the header count and on `/browse`.

**`console/DataTable`** — column config in, responsive table out. Above 1024px it
renders a CSS-grid table; below that every row becomes a labelled card. Columns
declare `primary` (card headline), `trailing` (shown beside the headline) and
`hideOnCard`. This is why the 8-column Orders table and the 8-column Partners
table are usable on a phone instead of being horizontal-scroll traps.

---

## Design-system fidelity

Tokens are ported verbatim from `_ds/…/colors_and_type.css` into
`globals.css`, including the prototype's brand override: `--primary` is
**Machi Teal `#289B9B`**, not Astra Yellow, with ink text on the CTA pill.
The original yellow is kept as `--astra-yellow` for reference.

Preserved from the spec: display type stays at **weight 400** at every size;
one shadow tier only (`0 4px 12px rgba(0,0,0,.04)`); the pill / 24px / full
radius trio; 150ms ease-out transitions with no scale transforms; semantic
green and red as text colour only; no emoji; interface icons sourced from the
Phosphor React library through the shared `components/ui/Icons` entry point.

Fonts are all local, in `public/fonts/`:

| File | Role | Notes |
|---|---|---|
| `Abacaxi_Latin_VF.otf` | AstraDisplay substitute | shipped by the design system |
| `Inter-latin.woff2` + `Inter-latin-ext.woff2` | AstraSans substitute | upstream **variable** build, 100–900 |
| `JetBrainsMono-latin.woff2` + `JetBrainsMono-latin-ext.woff2` | AstraMono substitute | upstream **variable** build, 100–800 |

Variable files mean one download per family covers every weight the system uses
(400/500/600/700), at ~130 KB for Inter and ~55 KB for JetBrains Mono.

---

## Responsive work

The prototype had exactly three media queries (`m-grid4`, `m-hide-sm`,
`m-menu`). Everything else was desktop-fixed: hard-coded grid columns, 1360/1560px
containers, 64–80px display type, 380px sidebars, a 1080px modal, a 400px drawer
and a 96px icon rail. The following was added.

**Breakpoints** — mobile `≤767`, tablet `768–1023`, desktop `≥1024`, with
`1280` for the three-column browse layout.

**Type & rhythm** — every display size is a `clamp()` ramp that resolves to the
prototype's exact desktop value at ≥1280px. The 96px section rhythm compresses
to 56px on a phone via `--rhythm`.

**Navigation** — desktop keeps the inline search pill and link row; tablet drops
the links into a slide-in drawer; phone replaces the search pill with an icon
that opens a full-screen search sheet carrying the popular-prompt list.

**Commerce patterns** — the event page's sticky purchase card becomes a fixed
bottom bar with price + *Get tickets* below 1024px, and the tier list folds into
the page body. Checkout does the same with a *Pay* bar, and moves the order
summary above the form. The ticket picker's 361px summary rail collapses into a
total strip above the sheet footer.

**Filters & map** — `/events` is filters · results · map at ≥1280; the map drops
out at 1280 and returns as a full-screen sheet; the filter rail becomes a bottom
sheet at 1024, both reached from a sticky toolbar that shows the active filter
count.

**Tables** — see `DataTable` above. The organiser events, orders, payouts and
partners tables all switch to card mode.

**Console shell** — the 96px icon rail becomes a horizontally scrolling tab strip
below 1024px. A 9-item bottom tab bar was rejected as unusable.

**Touch** — 44px targets (24px minimum for standalone links, per WCAG 2.5.8),
16px minimum font on inputs to stop iOS zoom-on-focus, `safe-area-inset-bottom`
padding on every fixed bar, momentum scrolling with snap points on rails,
transparent 28px hit areas behind the 8px gallery dots, and no hover-only
affordances — card save/share buttons are always visible.

**Motion** — `prefers-reduced-motion: reduce` disables animation and transitions
globally, and the search typewriter renders its answer instantly.

---

## Interaction parity

Everything interactive in the prototype was rebuilt as React state:

- **Scripted search** — keyword-matched script → constraint chips → filtered
  results, with the "thinking" delay and typewriter reveal. Removing a chip
  re-filters. Query lives in `?q=`, so results are linkable.
- **Filters + map** — facet filtering with removable chips; hovering a result
  highlights its map pin and vice versa.
- **Event page** — 3-image gallery, read-more overview, FAQ accordion, and the
  per-event question desk with seeded questions and a typing delay.
- **Ticket picker** — per-tier steppers clamped to remaining inventory, live
  subtotal / Stripe fee / total, sold-out tiers disabled.
- **Checkout** — 4 payment methods; WeChat Pay and Alipay run the QR
  waiting → confirmed → redirect sequence; the hold countdown ticks down.
- **Console** — the 12-second AI draft stepper, per-field accept/regenerate on
  the builder, the paid/free/donation ticket drawer with advanced settings, the
  sales-trend chart with a 30/60/90-day range, and partner approval that flips
  a pending row to Active.
- **Global** — currency conversion across 5 currencies recalculates every price
  on every screen; city selection drives the home grid and city hub; saved
  events persist.

---

## Verification

Automated audit (`/home/claude/data/audit.py`, headless Chromium) over
**32 routes × 8 viewports** — 360, 390, 414, 768, 1024, 1280, 1440, 1920:

- **0** horizontal-overflow failures
- **0** console errors / page errors
- **0** navigation failures
- **256** full-page screenshots (every route at every width)
- Every interactive control clears the WCAG 2.5.8 (AA) 24px floor. The only
  sub-24px elements are raw `<input type=checkbox>` boxes at their native 18px —
  each is wrapped in an `.astra-checkline` label that provides a 32px (44px on
  touch) clickable row, which is the actual target.

`npm run build` compiles all 32 routes with no type errors.

---

## Known deltas from the prototype

- The prototype's `cDash` nav item pointed at a non-existent screen; it now goes
  to the event dashboard.
- Poster photography is still loaded from Unsplash at its original URLs, so the
  images need network access. Layout, type and interaction are unaffected if
  they fail — the posters fall back to their dark gradient plate.
- Only `neon-circus` has a hand-authored detail record, exactly as in the
  original; every other event derives one from its list metadata.
- Forms are non-submitting, as in the prototype — there is no backend.
