// NCRP Card — the surface the portal reimplements about thirty times, each
// with its own near-black rgba shadow standing in for the same 1px hairline.
// One resting elevation, one radius ladder, and an optional hover lift.
// Compose Media / Header / Body / Footer; padding cascades from the Root.

import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { recursiveCloneChildren, tv, type VariantProps } from '@/lib/utils';

const CARD_HEADER_NAME = 'CardHeader';
const CARD_BODY_NAME = 'CardBody';
const CARD_FOOTER_NAME = 'CardFooter';

export const cardVariants = tv({
  slots: {
    root: [
      'relative flex flex-col min-w-0 overflow-hidden rounded-12',
      'transition duration-300 ease-out-quint',
    ],
    media: 'relative w-full shrink-0 overflow-hidden bg-bg-weak-50',
    // Hairlines are drawn with a pseudo-element so a divider never adds to
    // the box the way a real border would.
    header: [
      'relative flex items-center justify-between gap-4 shrink-0',
      'after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-stroke-soft-200',
    ],
    body: 'flex flex-col min-w-0 flex-1',
    footer: [
      'relative flex items-center gap-3 shrink-0 bg-bg-weak-50',
      'after:absolute after:inset-x-0 after:top-0 after:h-px after:bg-stroke-soft-200',
    ],
  },
  variants: {
    variant: {
      default: { root: 'bg-bg-white-0 ring-1 ring-inset ring-stroke-soft-200 shadow-regular-xs' },
      // No chrome at all — the card only groups and pads.
      ghost: { root: 'bg-transparent ring-1 ring-inset ring-transparent' },
      tinted: { root: 'bg-bg-weak-50 ring-1 ring-inset ring-stroke-soft-200' },
    },
    padding: {
      none: {},
      compact: { header: 'px-4 py-3', body: 'p-4', footer: 'px-4 py-3' },
      default: { header: 'px-6 py-4', body: 'p-6', footer: 'px-6 py-4' },
      // The 28px dashboard panel on the AI-fraud page.
      roomy: { header: 'px-7 py-5', body: 'p-7', footer: 'px-7 py-5' },
    },
    ratio: {
      wide: { media: 'aspect-16/10' },
      video: { media: 'aspect-video' },
      photo: { media: 'aspect-4/3' },
      square: { media: 'aspect-square' },
    },
    interactive: {
      true: {
        root: [
          'cursor-pointer outline-none',
          'hover:-translate-y-1 hover:shadow-card-hover',
          'focus-visible:shadow-button-neutral-focus',
        ],
      },
    },
  },
  compoundVariants: [
    // A tinted footer bar inside an already tinted card would disappear.
    { variant: 'tinted', class: { footer: 'bg-bg-soft-100' } },
  ],
  defaultVariants: {
    variant: 'default',
    padding: 'default',
    ratio: 'wide',
  },
});

type CardSharedProps = Pick<VariantProps<typeof cardVariants>, 'variant' | 'padding'>;

type CardRootProps = React.HTMLAttributes<HTMLDivElement> &
  VariantProps<typeof cardVariants> & { asChild?: boolean };

const CardRoot = React.forwardRef<HTMLDivElement, CardRootProps>(
  ({ children, variant, padding, ratio, interactive, asChild, className, ...rest }, ref) => {
    const uniqueId = React.useId();
    const Component = asChild ? Slot : 'div';
    const { root } = cardVariants({ variant, padding, ratio, interactive });

    const shared: CardSharedProps = { variant, padding };
    const extended = recursiveCloneChildren(
      children as React.ReactElement[],
      shared as Record<string, unknown>,
      [CARD_HEADER_NAME, CARD_BODY_NAME, CARD_FOOTER_NAME],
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
CardRoot.displayName = 'CardRoot';

type CardMediaProps = React.HTMLAttributes<HTMLDivElement> &
  Pick<VariantProps<typeof cardVariants>, 'ratio'>;

const CardMedia = React.forwardRef<HTMLDivElement, CardMediaProps>(
  ({ ratio, className, ...rest }, ref) => {
    const { media } = cardVariants({ ratio });
    return <div ref={ref} className={media({ class: className })} {...rest} />;
  },
);
CardMedia.displayName = 'CardMedia';

type CardSectionProps = React.HTMLAttributes<HTMLDivElement> & CardSharedProps;

const CardHeader = React.forwardRef<HTMLDivElement, CardSectionProps>(
  ({ variant, padding, className, ...rest }, ref) => {
    const { header } = cardVariants({ variant, padding });
    return <div ref={ref} className={header({ class: className })} {...rest} />;
  },
);
CardHeader.displayName = CARD_HEADER_NAME;

const CardBody = React.forwardRef<HTMLDivElement, CardSectionProps>(
  ({ variant, padding, className, ...rest }, ref) => {
    const { body } = cardVariants({ variant, padding });
    return <div ref={ref} className={body({ class: className })} {...rest} />;
  },
);
CardBody.displayName = CARD_BODY_NAME;

const CardFooter = React.forwardRef<HTMLDivElement, CardSectionProps>(
  ({ variant, padding, className, ...rest }, ref) => {
    const { footer } = cardVariants({ variant, padding });
    return <div ref={ref} className={footer({ class: className })} {...rest} />;
  },
);
CardFooter.displayName = CARD_FOOTER_NAME;

export {
  CardRoot as Root,
  CardMedia as Media,
  CardHeader as Header,
  CardBody as Body,
  CardFooter as Footer,
};
