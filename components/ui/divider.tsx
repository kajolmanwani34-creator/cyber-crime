// NCRP Divider — one rule replacing four: the solid stroke, the lighter
// hairline, the dashed cut used between form sections, and the hand-built
// vertical bar on the blue government strip. `text` centres a label between
// two rules; `inverted` is the tone for anything sitting on colour.

import * as React from 'react';
import { tv, type VariantProps } from '@/lib/utils';

export const dividerVariants = tv({
  slots: {
    root: 'shrink-0',
    line: 'h-px flex-1 bg-stroke-soft-200',
    label: 'shrink-0 text-subheading-2xs uppercase text-text-soft-400',
  },
  variants: {
    variant: {
      solid: { root: 'h-px w-full bg-stroke-soft-200' },
      // The one place a real border earns its keep: a ring cannot dash.
      dashed: { root: 'h-0 w-full border-t border-dashed border-stroke-sub-300' },
      text: { root: 'flex w-full items-center gap-3 bg-transparent' },
      vertical: { root: 'h-full w-px self-stretch bg-stroke-soft-200' },
    },
    tone: {
      default: {},
      // A step lighter — rows inside a card that is already ringed.
      subtle: {},
      // On the blue strip, the hero, or any tinted band.
      inverted: {},
    },
  },
  compoundVariants: [
    { variant: 'solid', tone: 'subtle', class: { root: 'bg-stroke-soft-100' } },
    { variant: 'solid', tone: 'inverted', class: { root: 'bg-white-alpha-24' } },
    { variant: 'vertical', tone: 'subtle', class: { root: 'bg-stroke-soft-100' } },
    { variant: 'vertical', tone: 'inverted', class: { root: 'bg-white-alpha-24' } },
    { variant: 'dashed', tone: 'subtle', class: { root: 'border-stroke-soft-200' } },
    { variant: 'dashed', tone: 'inverted', class: { root: 'border-white-alpha-24' } },
    {
      variant: 'text',
      tone: 'inverted',
      class: { line: 'bg-white-alpha-24', label: 'text-static-white' },
    },
    { variant: 'text', tone: 'subtle', class: { line: 'bg-stroke-soft-100' } },
  ],
  defaultVariants: {
    variant: 'solid',
    tone: 'default',
  },
});

type DividerRootProps = React.HTMLAttributes<HTMLDivElement> &
  VariantProps<typeof dividerVariants>;

const DividerRoot = React.forwardRef<HTMLDivElement, DividerRootProps>(
  ({ variant, tone, className, children, ...rest }, ref) => {
    const { root, line, label } = dividerVariants({ variant, tone });

    if (variant === 'text') {
      return (
        <div ref={ref} role="separator" className={root({ class: className })} {...rest}>
          <span className={line()} />
          <span className={label()}>{children}</span>
          <span className={line()} />
        </div>
      );
    }

    return (
      <div
        ref={ref}
        role="separator"
        aria-orientation={variant === 'vertical' ? 'vertical' : 'horizontal'}
        className={root({ class: className })}
        {...rest}
      />
    );
  },
);
DividerRoot.displayName = 'DividerRoot';

export { DividerRoot as Root };
