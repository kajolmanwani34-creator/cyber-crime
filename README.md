# National Cyber Crime Reporting Portal

A Next.js port of the Claude Design canvas in
`~/Downloads/Announcement Section Variations (1) 2` — the National Cyber Crime
Reporting Portal (Ministry of Home Affairs, I4C).

The canvas was a single 1280px artboard whose `nav` state switched between
screens. Here each screen is a real route, the shared chrome is a layout, and
the design tokens live in CSS variables.

```bash
npm run dev     # http://localhost:3000
npm run build   # every route prerenders as static content
```

## Structure

```
app/
  layout.tsx           top strip + brand bar + nav, footer, Ask AI — on every page
  page.tsx             home: poster carousel, ticker, quick actions, categories, learning corner
  report-crime/        four-step complaint flow (accept → category → details → acknowledgement)
  track-complaint/     acknowledgement + OTP + captcha dialog, and what happens next
  suspect/             repository search (identifier / website), report to I4C, report abuse
  ai-fraud/            NCTAU analysis — headline figures, trend, modus operandi
  resources/           FAQ, advisories, safety tips, awareness, daily digest, training,
                       citizen manual, media gallery (photos / videos / radio jingles)
  cyber-volunteer/     concept, terms, register, unlawful content, login
  contact-us/          nodal cyber cell and grievance officer directory (36 states/UTs)
components/            shell, shared primitives (Icon, Page, PageHeader, Select, ImageSlot)
data/portal.ts         all portal copy, extracted verbatim from the canvas script
data/nav.ts            navigation model, ticker, footer columns
data/slots.json        image-slot manifest (asset path + the pan/zoom saved in the canvas)
public/img/            assets exported from the canvas, including base64 image slots
```

## Design system

The portal is built on a local design system modelled on
[AlignUI](https://alignui.com)'s architecture, using the portal's own palette.

**Tokens** (`app/styles/tokens.css`) are declared once in a Tailwind v4 `@theme`
block and consumed as utilities:

- **Colour** — raw 0–950 scales (`neutral`, `primary`, `error`, `success`,
  `warning`, `information`, `feature`, `away`) generated in OKLCH from the
  portal's own anchors: Ashoka blue `#1c3f94` is `primary-500`, the MHA alert
  red `#C8102E` is `error-500`. On top sit semantic aliases — `bg-weak-50`,
  `text-sub-600`, `stroke-soft-200`, `primary-base`, `error-lighter` — and
  components may only use those, so a palette change never touches a component.
- **Typography** — `title-h1…h6`, `label-xl…2xs`, `paragraph-xl…xs`,
  `subheading-md…2xs`, each carrying its own line-height, tracking and weight.
  This scale replaced 23 loose font sizes (13 vs 13.5 vs 14 vs 14.5 …).
- **Geometry** — a radius ladder (`rounded-4…24`, `full`) where nested corners
  step down by 2, and three elevation steps plus overlay/dialog shadows. These
  replaced 22 radii and 17 hand-written shadow strings.
- **Motion** (`app/styles/motion.css`) — the ticker, the assistant launcher, the
  reveal, the step panel and the check-draw, with one reduced-motion escape.

**Components** (`components/ui/`) — 32 of them, each a `tailwind-variants`
recipe with slots, compound variants and a compound API:

```tsx
import * as Button from '@/components/ui/button';

<Button.Root variant="primary" mode="filled" size="medium" asChild>
  <Link href="/report-crime">
    Report <Button.Icon as={Icon} d={glyph.chevronRight} />
  </Link>
</Button.Root>
```

`Root` propagates its variants to named sub-components through
`recursiveCloneChildren` (`lib/utils/`), so `Button.Icon` sizes itself without a
context provider. `asChild` uses Radix's `Slot`, so any component can become a
`next/link`. `cn` extends `tailwind-merge` with our typography tokens so
`text-label-sm` and `text-text-sub-600` do not fight each other.

`/design-system` is the live reference: every token, every component, every
variant, in the states a reviewer needs to see.

## Notes on the port and the migration

- **Prop variants.** The canvas exposed alternative layouts per section
  (`cardPattern`, `stepperStyle`, `contactLayout`, …). Each page ships the
  variant that was set as the design's default — Apple-product category cards,
  progress-meter stepper, dialog-card tracking, grouped contact rows.
- **Section hubs.** `/suspect` and `/resources` were dropdown-only in the
  canvas. They get index pages so the URLs resolve.
- **Ask AI** is the canvas's keyword matcher (`lib/assistant.ts`), running
  entirely in the browser. No model call, no network request.
- **Forms are inert.** Search, login, OTP, captcha and complaint submission are
  presentational, exactly as in the design — wire them to real services before
  any release.
- `/policies`, `/privacy` and `/disclaimer` are placeholders: the footer linked
  them, the canvas never authored their copy.
- Figures on the AI fraud page are indicative in the source design and are
  marked as such on the page itself.
- **The migration removed 698 inline `style={{}}` objects**; the two that remain
  are genuinely dynamic (the AI-fraud bar heights, which come from the data, and
  `ImageSlot`'s recorded pan/zoom). Gone with them: five competing button
  implementations, five field styles, four copies of the captcha row, four
  floating-panel geometries, fifteen hand-built icon tiles and a whole
  untokenised grey ramp inside the volunteer login.
- Interactive states are now real. Before the migration nothing styled inline
  had a hover or focus state — 8 icon buttons, the pagination, unselected tabs,
  every input in the login form and the OTP boxes were all visually inert.
- **Not yet done:** the components are hand-rolled rather than built on Radix
  primitives. `select`, `accordion`, `tabs` and the popover panel implement
  their own keyboard and focus handling; moving them onto Radix would be the
  next step if this grows.
