// NCRP Badge — the small status pill: "Under review", "FIR filed", "PDF",
// "3–7 days", the count inside a tab. One geometry, four weights of emphasis
// across the eight semantic colours, so a status never invents its own chip.

'use client';

import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { recursiveCloneChildren, tv, type VariantProps } from '@/lib/utils';
import type { PolymorphicComponentProps } from '@/lib/utils';

const BADGE_ICON_NAME = 'BadgeIcon';
const BADGE_DOT_NAME = 'BadgeDot';

export const badgeVariants = tv({
  slots: {
    root: [
      'inline-flex items-center justify-center shrink-0 whitespace-nowrap',
      'rounded-full outline-none transition duration-200 ease-out',
      'focus-visible:shadow-button-neutral-focus',
    ],
    icon: 'shrink-0',
    dot: 'shrink-0 rounded-full bg-current',
  },
  variants: {
    variant: {
      filled: {},
      light: {},
      lighter: {},
      stroke: { root: 'bg-bg-white-0 ring-1 ring-inset' },
    },
    color: {
      neutral: {},
      primary: {},
      error: {},
      success: {},
      warning: {},
      information: {},
      feature: {},
      away: {},
    },
    size: {
      medium: { root: 'h-6 gap-1.5 px-2 text-label-xs', icon: 'size-4', dot: 'size-1.5' },
      small: { root: 'h-5 gap-1 px-1.5 text-label-2xs', icon: 'size-3', dot: 'size-1' },
    },
    // Equal width and height — count chips inside a tab, the assistant's
    // unread circle. Digits are tabular so 1 and 8 do not shift the pill.
    square: {
      true: { root: 'px-0 tabular-nums' },
    },
  },
  compoundVariants: [
    { size: 'medium', square: true, class: { root: 'w-6' } },
    { size: 'small', square: true, class: { root: 'w-5' } },

    /* ── neutral — the default grey chip ─────────────────────────────── */
    { variant: 'filled', color: 'neutral', class: { root: 'bg-faded-base text-static-white' } },
    { variant: 'light', color: 'neutral', class: { root: 'bg-faded-light text-faded-darker' } },
    { variant: 'lighter', color: 'neutral', class: { root: 'bg-faded-lighter text-faded-dark' } },
    { variant: 'stroke', color: 'neutral', class: { root: 'text-faded-dark ring-stroke-sub-300' } },

    /* ── primary ─────────────────────────────────────────────────────── */
    { variant: 'filled', color: 'primary', class: { root: 'bg-primary-base text-static-white' } },
    { variant: 'light', color: 'primary', class: { root: 'bg-primary-light text-primary-darker' } },
    { variant: 'lighter', color: 'primary', class: { root: 'bg-primary-lighter text-primary-dark' } },
    { variant: 'stroke', color: 'primary', class: { root: 'text-primary-base ring-primary-base' } },

    /* ── error — "New", rejected, urgent ─────────────────────────────── */
    { variant: 'filled', color: 'error', class: { root: 'bg-error-base text-static-white' } },
    { variant: 'light', color: 'error', class: { root: 'bg-error-light text-error-darker' } },
    { variant: 'lighter', color: 'error', class: { root: 'bg-error-lighter text-error-dark' } },
    { variant: 'stroke', color: 'error', class: { root: 'text-error-base ring-error-base' } },

    /* ── success — "FIR filed", "Funds held" ─────────────────────────── */
    { variant: 'filled', color: 'success', class: { root: 'bg-success-base text-static-white' } },
    { variant: 'light', color: 'success', class: { root: 'bg-success-light text-success-darker' } },
    { variant: 'lighter', color: 'success', class: { root: 'bg-success-lighter text-success-dark' } },
    { variant: 'stroke', color: 'success', class: { root: 'text-success-base ring-success-base' } },

    /* ── warning — "Under review", "Varies" ──────────────────────────── */
    { variant: 'filled', color: 'warning', class: { root: 'bg-warning-base text-static-white' } },
    { variant: 'light', color: 'warning', class: { root: 'bg-warning-light text-warning-darker' } },
    { variant: 'lighter', color: 'warning', class: { root: 'bg-warning-lighter text-warning-dark' } },
    { variant: 'stroke', color: 'warning', class: { root: 'text-warning-base ring-warning-base' } },

    /* ── information — "Instant", "3–7 days" ─────────────────────────── */
    { variant: 'filled', color: 'information', class: { root: 'bg-information-base text-static-white' } },
    { variant: 'light', color: 'information', class: { root: 'bg-information-light text-information-darker' } },
    { variant: 'lighter', color: 'information', class: { root: 'bg-information-lighter text-information-dark' } },
    { variant: 'stroke', color: 'information', class: { root: 'text-information-base ring-information-base' } },

    /* ── feature ─────────────────────────────────────────────────────── */
    { variant: 'filled', color: 'feature', class: { root: 'bg-feature-base text-static-white' } },
    { variant: 'light', color: 'feature', class: { root: 'bg-feature-light text-feature-darker' } },
    { variant: 'lighter', color: 'feature', class: { root: 'bg-feature-lighter text-feature-dark' } },
    { variant: 'stroke', color: 'feature', class: { root: 'text-feature-base ring-feature-base' } },

    /* ── away ────────────────────────────────────────────────────────── */
    { variant: 'filled', color: 'away', class: { root: 'bg-away-base text-static-white' } },
    { variant: 'light', color: 'away', class: { root: 'bg-away-light text-away-darker' } },
    { variant: 'lighter', color: 'away', class: { root: 'bg-away-lighter text-away-dark' } },
    { variant: 'stroke', color: 'away', class: { root: 'text-away-base ring-away-base' } },
  ],
  defaultVariants: {
    variant: 'filled',
    color: 'neutral',
    size: 'medium',
  },
});

type BadgeSharedProps = Omit<VariantProps<typeof badgeVariants>, 'square'>;

type BadgeRootProps = React.HTMLAttributes<HTMLDivElement> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean };

const BadgeRoot = React.forwardRef<HTMLDivElement, BadgeRootProps>(
  ({ children, variant, color, size, square, asChild, className, ...rest }, ref) => {
    const uniqueId = React.useId();
    const Component = asChild ? Slot : 'div';
    const { root } = badgeVariants({ variant, color, size, square });

    const shared: BadgeSharedProps = { variant, color, size };
    const extended = recursiveCloneChildren(
      children as React.ReactElement[],
      shared as Record<string, unknown>,
      [BADGE_ICON_NAME, BADGE_DOT_NAME],
      uniqueId,
      asChild,
    );

    return (
      <Component ref={ref} className={root({ class: className })} {...rest}>
        {extended}
      </Component>
    );
  },
);
BadgeRoot.displayName = 'BadgeRoot';

function BadgeIcon<T extends React.ElementType = 'div'>({
  variant,
  color,
  size,
  as,
  className,
  ...rest
}: PolymorphicComponentProps<T, BadgeSharedProps>) {
  const Component = as || 'div';
  const { icon } = badgeVariants({ variant, color, size });
  return <Component className={icon({ class: className })} {...rest} />;
}
BadgeIcon.displayName = BADGE_ICON_NAME;

function BadgeDot<T extends React.ElementType = 'div'>({
  variant,
  color,
  size,
  as,
  className,
  ...rest
}: PolymorphicComponentProps<T, BadgeSharedProps>) {
  const Component = as || 'div';
  const { dot } = badgeVariants({ variant, color, size });
  return <Component className={dot({ class: className })} {...rest} />;
}
BadgeDot.displayName = BADGE_DOT_NAME;

export { BadgeRoot as Root, BadgeIcon as Icon, BadgeDot as Dot };
