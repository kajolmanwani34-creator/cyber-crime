import type { Metadata } from 'next';
import { ColourScales, SemanticTokens, TypeScale, Geometry } from './Swatches';
import { Buttons, Badges, Alerts, Surfaces, Navigation, Forms } from './Gallery';

export const metadata: Metadata = {
  title: 'Design System',
  description:
    'The tokens and components the National Cyber Crime Reporting Portal is built from.',
};

const SECTIONS = [
  { id: 'colour', label: 'Colour' },
  { id: 'typography', label: 'Typography' },
  { id: 'geometry', label: 'Geometry' },
  { id: 'actions', label: 'Actions' },
  { id: 'status', label: 'Status' },
  { id: 'feedback', label: 'Feedback' },
  { id: 'surfaces', label: 'Surfaces' },
  { id: 'navigation', label: 'Navigation' },
  { id: 'forms', label: 'Forms' },
];

function Section({
  id,
  eyebrow,
  title,
  blurb,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  blurb: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="flex scroll-mt-24 flex-col gap-5">
      <header className="flex flex-col gap-1.5">
        <span className="text-subheading-2xs uppercase text-text-sub-600">{eyebrow}</span>
        <h2 className="text-title-h5 text-text-heading-900">{title}</h2>
        <p className="max-w-[68ch] text-paragraph-sm text-text-sub-600">{blurb}</p>
      </header>
      {children}
    </section>
  );
}

export default function DesignSystemPage() {
  return (
    <div className="mx-auto flex w-full max-w-shell flex-col gap-12 px-6 pt-11 pb-16">
      <header className="flex flex-col gap-3 border-b border-stroke-soft-200 pb-8">
        <span className="text-subheading-2xs uppercase text-text-sub-600">
          Ministry of Home Affairs · Cybercrime portal
        </span>
        <h1 className="text-title-h3 text-text-heading-900">Design system</h1>
        <p className="max-w-[68ch] text-paragraph-md text-text-sub-600">
          The colour, type, stroke and component rules behind the portal. Everything here is a hard
          constraint — new screens compose from these values rather than inventing near-misses.
          Tokens are declared once in <code className="font-mono text-label-sm">app/styles/tokens.css</code>{' '}
          and consumed as Tailwind utilities; components live in{' '}
          <code className="font-mono text-label-sm">components/ui/</code>.
        </p>
        <nav className="mt-2 flex flex-wrap gap-2">
          {SECTIONS.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="rounded-8 bg-bg-white-0 px-3 py-1.5 text-label-xs text-text-sub-600 no-underline ring-1 ring-inset ring-stroke-soft-200 transition duration-200 ease-out hover:bg-bg-weak-50 hover:text-text-strong-950"
            >
              {s.label}
            </a>
          ))}
        </nav>
      </header>

      <Section
        id="colour"
        eyebrow="01 — Colour"
        title="One blue per screen for action"
        blurb="The portal's Ashoka blue and MHA alert red, expanded into full 0–950 scales. Red appears only where a citizen must act now — reporting, deadlines, required fields. No gradients, no second accent hue; tints carry emphasis instead."
      >
        <ColourScales />
        <SemanticTokens />
      </Section>

      <Section
        id="typography"
        eyebrow="02 — Type"
        title="Four families, one scale"
        blurb="Titles for page and hero copy, labels for anything that names a control, paragraphs for reading, subheadings for uppercase eyebrows. Noto Sans throughout, Noto Sans Devanagari for the bilingual lockup, IBM Plex Mono for reference numbers and dates. This scale replaced 23 loose font sizes."
      >
        <TypeScale />
      </Section>

      <Section
        id="geometry"
        eyebrow="03 — Geometry"
        title="Structure from strokes, not shadows"
        blurb="Stroke strength encodes interactivity: the darker the line, the more clickable the thing. Borders are drawn as inset rings so a control never changes size when it gains an outline."
      >
        <Geometry />
      </Section>

      <Section
        id="actions"
        eyebrow="04 — Actions"
        title="One button, three variants, four modes"
        blurb="Every button is a stroked rectangle with a 500-weight label. One primary per view; alert red only for urgent citizen action. Hover shifts the fill one step darker — nothing scales or moves."
      >
        <Buttons />
      </Section>

      <Section
        id="status"
        eyebrow="05 — Status"
        title="Badges and tags"
        blurb="Complaint states, categories and counts. Filled for emphasis, light and lighter for quiet status, stroke where a badge sits on a tinted surface."
      >
        <Badges />
      </Section>

      <Section
        id="feedback"
        eyebrow="06 — Feedback"
        title="Alerts"
        blurb="The inline notice, with an optional trailing action that drops below the text when space runs out. One geometry replaced nine hand-rolled banners."
      >
        <Alerts />
      </Section>

      <Section
        id="surfaces"
        eyebrow="07 — Surfaces"
        title="Cards, rows and tiles"
        blurb="Resting cards take a hairline ring and the smallest shadow. Interactive cards lift on hover and take a focus ring. Icon tiles, list rows, stat tiles and empty states all draw from the same tone set."
      >
        <Surfaces />
      </Section>

      <Section
        id="navigation"
        eyebrow="08 — Navigation"
        title="Moving through the portal"
        blurb="Tabs, segmented controls, accordions, pagination and steppers — each with full keyboard support and a visible focus state, which the hand-rolled versions lacked."
      >
        <Navigation />
      </Section>

      <Section
        id="forms"
        eyebrow="09 — Forms"
        title="Filing a complaint"
        blurb="Inputs, selects, digit entry, captcha and file upload. Every control has hover, focus, error and disabled states — five competing field styles collapsed into one."
      >
        <Forms />
      </Section>
    </div>
  );
}
