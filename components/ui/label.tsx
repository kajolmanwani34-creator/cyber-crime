// NCRP Label — the one thing that names a control, replacing five near-misses.
// Asterisk carries the required marker so the red never gets hand-rolled, and
// Sub carries the muted trailing note. Subheading is the separate uppercase
// eyebrow treatment used for "NODAL OFFICER" and "DECLARATION".

import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { recursiveCloneChildren, tv, type VariantProps } from '@/lib/utils';

const LABEL_ASTERISK_NAME = 'LabelAsterisk';
const LABEL_SUB_NAME = 'LabelSub';

export const labelVariants = tv({
  slots: {
    root: 'flex items-center gap-0.5 text-text-strong-950 transition duration-200 ease-out',
    asterisk: 'text-error-base',
    sub: 'text-text-soft-400',
  },
  variants: {
    size: {
      medium: { root: 'text-label-sm', sub: 'ml-1 text-paragraph-sm' },
      small: { root: 'text-label-xs', sub: 'ml-1 text-paragraph-xs' },
    },
    disabled: {
      true: {
        root: 'text-text-disabled-300',
        asterisk: 'text-text-disabled-300',
        sub: 'text-text-disabled-300',
      },
      false: {},
    },
  },
  defaultVariants: {
    size: 'medium',
    disabled: false,
  },
});

export const subheadingVariants = tv({
  base: 'block uppercase text-text-soft-400 transition duration-200 ease-out',
  variants: {
    size: {
      medium: 'text-subheading-xs',
      small: 'text-subheading-2xs',
    },
  },
  defaultVariants: {
    size: 'small',
  },
});

type LabelSharedProps = VariantProps<typeof labelVariants>;

type LabelRootProps = React.LabelHTMLAttributes<HTMLLabelElement> &
  LabelSharedProps & { asChild?: boolean };

const LabelRoot = React.forwardRef<HTMLLabelElement, LabelRootProps>(
  ({ children, size, disabled, asChild, className, ...rest }, ref) => {
    const uniqueId = React.useId();
    const Component = asChild ? Slot : 'label';
    const { root } = labelVariants({ size, disabled });

    const shared: LabelSharedProps = { size, disabled };
    const extended = recursiveCloneChildren(
      children as React.ReactElement[],
      shared as Record<string, unknown>,
      [LABEL_ASTERISK_NAME, LABEL_SUB_NAME],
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
LabelRoot.displayName = 'LabelRoot';

/** The required marker. Decorative — the field itself carries `required`. */
type LabelAsteriskProps = React.HTMLAttributes<HTMLSpanElement> & LabelSharedProps;

const LabelAsterisk = React.forwardRef<HTMLSpanElement, LabelAsteriskProps>(
  ({ children, size, disabled, className, ...rest }, ref) => {
    const { asterisk } = labelVariants({ size, disabled });
    return (
      <span ref={ref} aria-hidden="true" className={asterisk({ class: className })} {...rest}>
        {children ?? '*'}
      </span>
    );
  },
);
LabelAsterisk.displayName = LABEL_ASTERISK_NAME;

/** Muted trailing text — "(Optional)", "as on your Aadhaar". */
type LabelSubProps = React.HTMLAttributes<HTMLSpanElement> & LabelSharedProps;

const LabelSub = React.forwardRef<HTMLSpanElement, LabelSubProps>(
  ({ children, size, disabled, className, ...rest }, ref) => {
    const { sub } = labelVariants({ size, disabled });
    return (
      <span ref={ref} className={sub({ class: className })} {...rest}>
        {children}
      </span>
    );
  },
);
LabelSub.displayName = LABEL_SUB_NAME;

/** Uppercase micro-label above a block — not tied to any one control. */
type LabelSubheadingProps = React.HTMLAttributes<HTMLSpanElement> &
  VariantProps<typeof subheadingVariants> & { asChild?: boolean };

const LabelSubheading = React.forwardRef<HTMLSpanElement, LabelSubheadingProps>(
  ({ children, size, asChild, className, ...rest }, ref) => {
    const Component = asChild ? Slot : 'span';
    return (
      <Component ref={ref} className={subheadingVariants({ size, class: className })} {...rest}>
        {children}
      </Component>
    );
  },
);
LabelSubheading.displayName = 'LabelSubheading';

export {
  LabelRoot as Root,
  LabelAsterisk as Asterisk,
  LabelSub as Sub,
  LabelSubheading as Subheading,
};
