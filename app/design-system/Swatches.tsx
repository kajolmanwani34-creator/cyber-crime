// Colour, type, radius and elevation reference. Class names are written out in
// full because Tailwind only sees literal strings.

import { cn } from '@/lib/utils';

const SCALES: { name: string; steps: { step: string; className: string }[] }[] = [
  {
    name: 'neutral',
    steps: [
      { step: '0', className: 'bg-neutral-0' },
      { step: '50', className: 'bg-neutral-50' },
      { step: '100', className: 'bg-neutral-100' },
      { step: '200', className: 'bg-neutral-200' },
      { step: '300', className: 'bg-neutral-300' },
      { step: '400', className: 'bg-neutral-400' },
      { step: '500', className: 'bg-neutral-500' },
      { step: '600', className: 'bg-neutral-600' },
      { step: '700', className: 'bg-neutral-700' },
      { step: '800', className: 'bg-neutral-800' },
      { step: '900', className: 'bg-neutral-900' },
      { step: '950', className: 'bg-neutral-950' },
    ],
  },
  {
    name: 'primary',
    steps: [
      { step: '0', className: 'bg-primary-0' },
      { step: '50', className: 'bg-primary-50' },
      { step: '100', className: 'bg-primary-100' },
      { step: '200', className: 'bg-primary-200' },
      { step: '300', className: 'bg-primary-300' },
      { step: '400', className: 'bg-primary-400' },
      { step: '500', className: 'bg-primary-500' },
      { step: '600', className: 'bg-primary-600' },
      { step: '700', className: 'bg-primary-700' },
      { step: '800', className: 'bg-primary-800' },
      { step: '900', className: 'bg-primary-900' },
      { step: '950', className: 'bg-primary-950' },
    ],
  },
  {
    name: 'error',
    steps: [
      { step: '0', className: 'bg-error-0' },
      { step: '50', className: 'bg-error-50' },
      { step: '100', className: 'bg-error-100' },
      { step: '200', className: 'bg-error-200' },
      { step: '300', className: 'bg-error-300' },
      { step: '400', className: 'bg-error-400' },
      { step: '500', className: 'bg-error-500' },
      { step: '600', className: 'bg-error-600' },
      { step: '700', className: 'bg-error-700' },
      { step: '800', className: 'bg-error-800' },
      { step: '900', className: 'bg-error-900' },
      { step: '950', className: 'bg-error-950' },
    ],
  },
  {
    name: 'success',
    steps: [
      { step: '50', className: 'bg-success-50' },
      { step: '100', className: 'bg-success-100' },
      { step: '200', className: 'bg-success-200' },
      { step: '300', className: 'bg-success-300' },
      { step: '400', className: 'bg-success-400' },
      { step: '500', className: 'bg-success-500' },
      { step: '600', className: 'bg-success-600' },
      { step: '700', className: 'bg-success-700' },
      { step: '800', className: 'bg-success-800' },
      { step: '900', className: 'bg-success-900' },
    ],
  },
  {
    name: 'warning',
    steps: [
      { step: '50', className: 'bg-warning-50' },
      { step: '100', className: 'bg-warning-100' },
      { step: '200', className: 'bg-warning-200' },
      { step: '300', className: 'bg-warning-300' },
      { step: '400', className: 'bg-warning-400' },
      { step: '500', className: 'bg-warning-500' },
      { step: '600', className: 'bg-warning-600' },
      { step: '700', className: 'bg-warning-700' },
      { step: '800', className: 'bg-warning-800' },
      { step: '900', className: 'bg-warning-900' },
    ],
  },
  {
    name: 'feature',
    steps: [
      { step: '50', className: 'bg-feature-50' },
      { step: '100', className: 'bg-feature-100' },
      { step: '200', className: 'bg-feature-200' },
      { step: '300', className: 'bg-feature-300' },
      { step: '400', className: 'bg-feature-400' },
      { step: '500', className: 'bg-feature-500' },
      { step: '600', className: 'bg-feature-600' },
      { step: '700', className: 'bg-feature-700' },
      { step: '800', className: 'bg-feature-800' },
      { step: '900', className: 'bg-feature-900' },
    ],
  },
];

export function ColourScales() {
  return (
    <div className="flex flex-col gap-6">
      {SCALES.map((scale) => (
        <div key={scale.name} className="flex flex-col gap-2">
          <span className="text-subheading-xs uppercase text-text-sub-600">{scale.name}</span>
          <div className="grid grid-cols-6 gap-1.5 sm:grid-cols-12">
            {scale.steps.map((s) => (
              <div key={s.step} className="flex flex-col gap-1">
                <div
                  className={cn(
                    'h-12 rounded-8 ring-1 ring-inset ring-stroke-soft-200',
                    s.className,
                  )}
                />
                <span className="text-label-2xs text-text-soft-400 tabular-nums">{s.step}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

const SEMANTIC: { group: string; rows: { token: string; className: string; use: string }[] }[] = [
  {
    group: 'Surface',
    rows: [
      { token: 'bg-white-0', className: 'bg-bg-white-0', use: 'Cards, panels, menus' },
      { token: 'bg-weak-25', className: 'bg-bg-weak-25', use: 'Toolbars, footers inside a card' },
      { token: 'bg-weak-50', className: 'bg-bg-weak-50', use: 'The page behind white cards' },
      { token: 'bg-soft-100', className: 'bg-bg-soft-100', use: 'Ticker strip, quiet fills' },
      { token: 'bg-soft-200', className: 'bg-bg-soft-200', use: 'Disabled fills, meter tracks' },
      { token: 'bg-surface-800', className: 'bg-bg-surface-800', use: 'Inverted surfaces' },
      { token: 'bg-strong-950', className: 'bg-bg-strong-950', use: 'Neutral filled buttons' },
    ],
  },
  {
    group: 'Text',
    rows: [
      { token: 'text-strong-950', className: 'bg-text-strong-950', use: 'Input values, strongest contrast' },
      { token: 'text-heading-900', className: 'bg-text-heading-900', use: 'Page and section titles' },
      { token: 'text-label-800', className: 'bg-text-label-800', use: 'Form labels, body copy' },
      { token: 'text-sub-600', className: 'bg-text-sub-600', use: 'Descriptions, eyebrows' },
      { token: 'text-soft-400', className: 'bg-text-soft-400', use: 'Placeholders, metadata' },
      { token: 'text-disabled-300', className: 'bg-text-disabled-300', use: 'Disabled labels' },
    ],
  },
  {
    group: 'Stroke',
    rows: [
      { token: 'stroke-soft-100', className: 'bg-stroke-soft-100', use: 'Dividers inside a card' },
      { token: 'stroke-soft-200', className: 'bg-stroke-soft-200', use: 'Card and container edges' },
      { token: 'stroke-sub-300', className: 'bg-stroke-sub-300', use: 'Interactive edges — inputs, buttons' },
      { token: 'stroke-strong-950', className: 'bg-stroke-strong-950', use: 'Focused or selected edge' },
    ],
  },
];

export function SemanticTokens() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {SEMANTIC.map((group) => (
        <div key={group.group} className="flex flex-col gap-2">
          <span className="text-subheading-xs uppercase text-text-sub-600">{group.group}</span>
          <div className="flex flex-col overflow-hidden rounded-12 bg-bg-white-0 ring-1 ring-inset ring-stroke-soft-200">
            {group.rows.map((row) => (
              <div
                key={row.token}
                className="flex items-center gap-3 px-3 py-2.5 not-last:border-b not-last:border-stroke-soft-100"
              >
                <span
                  className={cn(
                    'size-6 shrink-0 rounded-6 ring-1 ring-inset ring-stroke-soft-200',
                    row.className,
                  )}
                />
                <span className="flex min-w-0 flex-col">
                  <span className="text-label-xs text-text-strong-950">{row.token}</span>
                  <span className="text-paragraph-xs text-text-soft-400">{row.use}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

const TYPE_SCALE = [
  { token: 'title-h1', className: 'text-title-h1', note: '56 / 64 · 600' },
  { token: 'title-h2', className: 'text-title-h2', note: '48 / 56 · 600' },
  { token: 'title-h3', className: 'text-title-h3', note: '40 / 48 · 600' },
  { token: 'title-h4', className: 'text-title-h4', note: '32 / 40 · 600' },
  { token: 'title-h5', className: 'text-title-h5', note: '24 / 32 · 600' },
  { token: 'title-h6', className: 'text-title-h6', note: '20 / 28 · 600' },
  { token: 'label-lg', className: 'text-label-lg', note: '18 / 24 · 500' },
  { token: 'label-md', className: 'text-label-md', note: '16 / 24 · 500' },
  { token: 'label-sm', className: 'text-label-sm', note: '14 / 20 · 500 — the workhorse' },
  { token: 'label-xs', className: 'text-label-xs', note: '12 / 16 · 500' },
  { token: 'paragraph-md', className: 'text-paragraph-md', note: '16 / 26 · 400' },
  { token: 'paragraph-sm', className: 'text-paragraph-sm', note: '14 / 24 · 400 — body copy' },
  { token: 'paragraph-xs', className: 'text-paragraph-xs', note: '12 / 18 · 400' },
  { token: 'subheading-xs', className: 'text-subheading-xs uppercase', note: '12 · +.08em — eyebrows' },
  { token: 'subheading-2xs', className: 'text-subheading-2xs uppercase', note: '11 · +.12em' },
];

export function TypeScale() {
  return (
    <div className="flex flex-col overflow-hidden rounded-12 bg-bg-white-0 ring-1 ring-inset ring-stroke-soft-200">
      {TYPE_SCALE.map((t) => (
        <div
          key={t.token}
          className="flex flex-wrap items-baseline gap-x-6 gap-y-1 px-5 py-4 not-last:border-b not-last:border-stroke-soft-100"
        >
          <span className="w-36 shrink-0 font-mono text-label-xs text-text-sub-600">{t.token}</span>
          <span className={cn('min-w-0 flex-1 text-text-strong-950', t.className)}>
            Report. Respond. Protect.
          </span>
          <span className="text-paragraph-xs text-text-soft-400">{t.note}</span>
        </div>
      ))}
    </div>
  );
}

const RADII = [
  { token: 'rounded-4', className: 'rounded-4' },
  { token: 'rounded-6', className: 'rounded-6' },
  { token: 'rounded-8', className: 'rounded-8' },
  { token: 'rounded-10', className: 'rounded-10' },
  { token: 'rounded-12', className: 'rounded-12' },
  { token: 'rounded-16', className: 'rounded-16' },
  { token: 'rounded-20', className: 'rounded-20' },
  { token: 'rounded-full', className: 'rounded-full' },
];

const SHADOWS = [
  { token: 'shadow-regular-xs', className: 'shadow-regular-xs', use: 'Resting cards' },
  { token: 'shadow-regular-sm', className: 'shadow-regular-sm', use: 'Raised panels' },
  { token: 'shadow-regular-md', className: 'shadow-regular-md', use: 'Dialog cards' },
  { token: 'shadow-overlay', className: 'shadow-overlay', use: 'Menus and dropdowns' },
  { token: 'shadow-dialog', className: 'shadow-dialog', use: 'The assistant panel' },
];

export function Geometry() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="flex flex-col gap-3">
        <span className="text-subheading-xs uppercase text-text-sub-600">Radius</span>
        <p className="text-paragraph-sm text-text-sub-600">
          Nested corners step down by 2 — a 12 card holds 10 panels holding 8 controls.
        </p>
        <div className="flex flex-wrap gap-3">
          {RADII.map((r) => (
            <div key={r.token} className="flex flex-col items-center gap-1.5">
              <div
                className={cn(
                  'size-14 bg-primary-100 ring-1 ring-inset ring-primary-200',
                  r.className,
                )}
              />
              <span className="text-label-2xs text-text-soft-400">{r.token.replace('rounded-', '')}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <span className="text-subheading-xs uppercase text-text-sub-600">Elevation</span>
        <p className="text-paragraph-sm text-text-sub-600">
          Structure comes from strokes, not shadows. The deep ones are only for things floating over
          the page.
        </p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {SHADOWS.map((s) => (
            <div key={s.token} className="flex flex-col gap-1.5">
              <div className={cn('h-16 rounded-12 bg-bg-white-0', s.className)} />
              <span className="text-label-2xs text-text-strong-950">
                {s.token.replace('shadow-', '')}
              </span>
              <span className="text-label-2xs text-text-soft-400">{s.use}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
