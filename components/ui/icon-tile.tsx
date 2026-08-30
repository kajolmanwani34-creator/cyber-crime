// NCRP Icon Tile — the rounded square behind a glyph, hand-written fifteen
// times across seven sizes and eight radii. Four sizes (28/34/40/46), the
// eight semantic tones, square or circle, tinted / stroke / white.
// The tile owns the colour, so the glyph inside can just use currentColor.

import * as React from 'react';
import { tv, type VariantProps } from '@/lib/utils';

export const iconTileVariants = tv({
  base: [
    'inline-flex items-center justify-center shrink-0',
    'transition duration-200 ease-out',
    // The glyph inherits the tile's colour and is sized by the tile.
    '[&>svg]:shrink-0',
  ],
  variants: {
    size: {
      xsmall: 'size-7 rounded-8 [&>svg]:size-3.5',
      small: 'size-8.5 rounded-10 [&>svg]:size-4',
      medium: 'size-10 rounded-12 [&>svg]:size-4.5',
      large: 'size-11.5 rounded-16 [&>svg]:size-5',
    },
    tone: {
      primary: {},
      error: {},
      neutral: {},
      success: {},
      warning: {},
      feature: {},
      information: {},
    },
    shape: {
      square: '',
      circle: 'rounded-full',
    },
    variant: {
      tinted: '',
      stroke: 'bg-bg-white-0 ring-1 ring-inset',
      white: 'bg-bg-white-0 shadow-regular-xs ring-1 ring-inset ring-stroke-soft-200',
    },
  },
  compoundVariants: [
    /* ── primary ─────────────────────────────────────────────────────── */
    { variant: 'tinted', tone: 'primary', class: 'bg-primary-lighter text-primary-base' },
    { variant: 'stroke', tone: 'primary', class: 'text-primary-base ring-primary-light' },
    { variant: 'white', tone: 'primary', class: 'text-primary-base' },

    /* ── error ───────────────────────────────────────────────────────── */
    { variant: 'tinted', tone: 'error', class: 'bg-error-lighter text-error-base' },
    { variant: 'stroke', tone: 'error', class: 'text-error-base ring-error-light' },
    { variant: 'white', tone: 'error', class: 'text-error-base' },

    /* ── neutral — the default grey tile ─────────────────────────────── */
    { variant: 'tinted', tone: 'neutral', class: 'bg-bg-weak-50 text-text-sub-600' },
    { variant: 'stroke', tone: 'neutral', class: 'text-text-sub-600 ring-stroke-soft-200' },
    { variant: 'white', tone: 'neutral', class: 'text-text-sub-600' },

    /* ── success ─────────────────────────────────────────────────────── */
    { variant: 'tinted', tone: 'success', class: 'bg-success-lighter text-success-base' },
    { variant: 'stroke', tone: 'success', class: 'text-success-base ring-success-light' },
    { variant: 'white', tone: 'success', class: 'text-success-base' },

    /* ── warning ─────────────────────────────────────────────────────── */
    { variant: 'tinted', tone: 'warning', class: 'bg-warning-lighter text-warning-base' },
    { variant: 'stroke', tone: 'warning', class: 'text-warning-base ring-warning-light' },
    { variant: 'white', tone: 'warning', class: 'text-warning-base' },

    /* ── feature ─────────────────────────────────────────────────────── */
    { variant: 'tinted', tone: 'feature', class: 'bg-feature-lighter text-feature-base' },
    { variant: 'stroke', tone: 'feature', class: 'text-feature-base ring-feature-light' },
    { variant: 'white', tone: 'feature', class: 'text-feature-base' },

    /* ── information ─────────────────────────────────────────────────── */
    { variant: 'tinted', tone: 'information', class: 'bg-information-lighter text-information-base' },
    { variant: 'stroke', tone: 'information', class: 'text-information-base ring-information-light' },
    { variant: 'white', tone: 'information', class: 'text-information-base' },
  ],
  defaultVariants: {
    size: 'medium',
    tone: 'neutral',
    shape: 'square',
    variant: 'tinted',
  },
});

type IconTileRootProps = React.HTMLAttributes<HTMLSpanElement> &
  VariantProps<typeof iconTileVariants>;

const IconTileRoot = React.forwardRef<HTMLSpanElement, IconTileRootProps>(
  ({ size, tone, shape, variant, className, ...rest }, ref) => (
    <span
      ref={ref}
      aria-hidden="true"
      className={iconTileVariants({ size, tone, shape, variant, class: className })}
      {...rest}
    />
  ),
);
IconTileRoot.displayName = 'IconTileRoot';

export { IconTileRoot as Root };
