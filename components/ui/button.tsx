// NCRP Button — the one button in the system.
// variant × mode × size. Borders are inset rings so a button never changes
// size when it gains an outline.

'use client';

import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { recursiveCloneChildren, tv, type VariantProps } from '@/lib/utils';
import type { PolymorphicComponentProps } from '@/lib/utils';

const BUTTON_ICON_NAME = 'ButtonIcon';

export const buttonVariants = tv({
  slots: {
    root: [
      'relative inline-flex items-center justify-center shrink-0 whitespace-nowrap',
      'outline-none transition duration-200 ease-out',
      'disabled:pointer-events-none disabled:bg-bg-soft-200 disabled:text-text-disabled-300 disabled:ring-transparent',
    ],
    icon: 'shrink-0',
  },
  variants: {
    variant: {
      primary: {},
      neutral: {},
      error: {},
    },
    mode: {
      filled: {},
      stroke: { root: 'ring-1 ring-inset' },
      lighter: { root: 'ring-1 ring-inset' },
      ghost: { root: 'ring-1 ring-inset ring-transparent' },
    },
    size: {
      large: { root: 'h-11 gap-2.5 rounded-10 px-6 text-label-sm', icon: 'size-5' },
      medium: { root: 'h-10 gap-2 rounded-10 px-4 text-label-sm', icon: 'size-5' },
      small: { root: 'h-9 gap-2 rounded-8 px-3.5 text-label-sm', icon: 'size-4' },
      xsmall: { root: 'h-8 gap-1.5 rounded-8 px-3 text-label-xs', icon: 'size-4' },
    },
    fullWidth: {
      // `shrink` undoes the base `shrink-0`: a button told to fill its space
      // must also be allowed to give space back, or two of them in one flex
      // row each claim 100% and overflow the container.
      true: { root: 'w-full shrink' },
    },
  },
  compoundVariants: [
    /* ── primary ─────────────────────────────────────────────────────── */
    {
      variant: 'primary',
      mode: 'filled',
      class: {
        root: [
          'bg-primary-base text-static-white',
          'hover:bg-primary-dark',
          'focus-visible:shadow-button-primary-focus',
          'active:shadow-inset-pressed',
        ],
      },
    },
    {
      variant: 'primary',
      mode: 'stroke',
      class: {
        root: [
          'bg-bg-white-0 text-primary-base ring-primary-base',
          'hover:bg-primary-50',
          'focus-visible:shadow-button-primary-focus',
        ],
      },
    },
    {
      variant: 'primary',
      mode: 'lighter',
      class: {
        root: [
          'bg-primary-100 text-primary-base ring-transparent',
          'hover:bg-primary-200 hover:text-primary-dark',
          'focus-visible:shadow-button-primary-focus',
        ],
      },
    },
    {
      variant: 'primary',
      mode: 'ghost',
      class: {
        root: [
          'bg-transparent text-primary-base',
          'hover:bg-primary-50',
          'focus-visible:shadow-button-primary-focus',
        ],
      },
    },

    /* ── neutral ─────────────────────────────────────────────────────── */
    {
      variant: 'neutral',
      mode: 'filled',
      class: {
        root: [
          'bg-bg-strong-950 text-static-white',
          'hover:bg-bg-surface-800',
          'focus-visible:shadow-button-neutral-focus',
          'active:shadow-inset-pressed',
        ],
      },
    },
    {
      variant: 'neutral',
      mode: 'stroke',
      class: {
        root: [
          'bg-bg-white-0 text-text-label-800 ring-stroke-sub-300',
          'hover:bg-bg-weak-50 hover:text-text-strong-950 hover:ring-stroke-strong-950/20',
          'focus-visible:shadow-button-neutral-focus',
        ],
      },
    },
    {
      variant: 'neutral',
      mode: 'lighter',
      class: {
        root: [
          'bg-bg-weak-50 text-text-label-800 ring-transparent',
          'hover:bg-bg-soft-200',
          'focus-visible:shadow-button-neutral-focus',
        ],
      },
    },
    {
      variant: 'neutral',
      mode: 'ghost',
      class: {
        root: [
          'bg-transparent text-text-sub-600',
          'hover:bg-bg-weak-50 hover:text-text-strong-950',
          'focus-visible:shadow-button-neutral-focus',
        ],
      },
    },

    /* ── error — citizen-urgent actions only ─────────────────────────── */
    {
      variant: 'error',
      mode: 'filled',
      class: {
        root: [
          'bg-error-base text-static-white',
          'hover:bg-error-dark',
          'focus-visible:shadow-button-error-focus',
          'active:shadow-inset-pressed',
        ],
      },
    },
    {
      variant: 'error',
      mode: 'stroke',
      class: {
        root: [
          'bg-bg-white-0 text-error-base ring-error-base',
          'hover:bg-error-50',
          'focus-visible:shadow-button-error-focus',
        ],
      },
    },
    {
      variant: 'error',
      mode: 'lighter',
      class: {
        root: [
          'bg-error-50 text-error-dark ring-transparent',
          'hover:bg-error-100',
          'focus-visible:shadow-button-error-focus',
        ],
      },
    },
    {
      variant: 'error',
      mode: 'ghost',
      class: {
        root: [
          'bg-transparent text-error-base',
          'hover:bg-error-50',
          'focus-visible:shadow-button-error-focus',
        ],
      },
    },
  ],
  defaultVariants: {
    variant: 'primary',
    mode: 'filled',
    size: 'medium',
  },
});

type ButtonSharedProps = Omit<VariantProps<typeof buttonVariants>, 'fullWidth'>;

type ButtonRootProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean };

const ButtonRoot = React.forwardRef<HTMLButtonElement, ButtonRootProps>(
  ({ children, variant, mode, size, fullWidth, asChild, className, ...rest }, ref) => {
    const uniqueId = React.useId();
    const Component = asChild ? Slot : 'button';
    const { root } = buttonVariants({ variant, mode, size, fullWidth });

    const shared: ButtonSharedProps = { variant, mode, size };
    const extended = recursiveCloneChildren(
      children,
      shared as Record<string, unknown>,
      [BUTTON_ICON_NAME],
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
ButtonRoot.displayName = 'ButtonRoot';

function ButtonIcon<T extends React.ElementType = 'div'>({
  variant,
  mode,
  size,
  as,
  className,
  ...rest
}: PolymorphicComponentProps<T, ButtonSharedProps>) {
  const Component = as || 'div';
  const { icon } = buttonVariants({ variant, mode, size });
  return <Component className={icon({ class: className })} {...rest} />;
}
ButtonIcon.displayName = BUTTON_ICON_NAME;

export { ButtonRoot as Root, ButtonIcon as Icon };
