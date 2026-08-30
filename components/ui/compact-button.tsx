// NCRP Compact Button — the square icon-only control: carousel arrows, the
// ticker pause, a captcha refresh, a dialog close. Every one of these used to
// be a bare icon with no hover; here hover, focus and disabled are built in.
// An `aria-label` is required because the button has no text to read.

'use client';

import * as React from 'react';
import { recursiveCloneChildren, tv, type VariantProps } from '@/lib/utils';
import type { PolymorphicComponentProps } from '@/lib/utils';

const COMPACT_BUTTON_ICON_NAME = 'CompactButtonIcon';

export const compactButtonVariants = tv({
  slots: {
    root: [
      'relative inline-flex items-center justify-center shrink-0',
      'outline-none transition duration-200 ease-out',
      'disabled:pointer-events-none disabled:bg-bg-soft-200 disabled:text-text-disabled-300 disabled:ring-transparent',
    ],
    icon: 'shrink-0',
  },
  variants: {
    variant: {
      stroke: {
        root: [
          'bg-bg-white-0 text-text-sub-600 ring-1 ring-inset ring-stroke-soft-200',
          'hover:bg-bg-weak-50 hover:text-text-strong-950 hover:ring-stroke-sub-300',
          'focus-visible:shadow-button-neutral-focus',
        ],
      },
      ghost: {
        root: [
          'bg-transparent text-text-sub-600 ring-1 ring-inset ring-transparent',
          'hover:bg-bg-weak-50 hover:text-text-strong-950',
          'focus-visible:shadow-button-neutral-focus',
        ],
      },
      // For icon buttons that sit on a photo, a tinted band or the hero.
      white: {
        root: [
          'bg-bg-white-0 text-text-sub-600 ring-1 ring-inset ring-transparent shadow-regular-xs',
          'hover:text-text-strong-950 hover:shadow-regular-sm',
          'focus-visible:shadow-button-neutral-focus',
        ],
      },
      primary: {
        root: [
          'bg-primary-base text-static-white ring-1 ring-inset ring-transparent',
          'hover:bg-primary-dark',
          'focus-visible:shadow-button-primary-focus',
          'active:shadow-inset-pressed',
        ],
      },
    },
    size: {
      large: { root: 'size-10 rounded-8', icon: 'size-5' },
      medium: { root: 'size-8 rounded-6', icon: 'size-4' },
      small: { root: 'size-7 rounded-6', icon: 'size-4' },
    },
    fullRadius: {
      true: { root: 'rounded-full' },
    },
  },
  defaultVariants: {
    variant: 'stroke',
    size: 'medium',
  },
});

type CompactButtonSharedProps = Omit<
  VariantProps<typeof compactButtonVariants>,
  'fullRadius'
>;

type CompactButtonRootProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof compactButtonVariants> & {
    /** Required: the button has no visible text, so it needs a name. */
    'aria-label': string;
  };

const CompactButtonRoot = React.forwardRef<HTMLButtonElement, CompactButtonRootProps>(
  ({ children, variant, size, fullRadius, className, type = 'button', ...rest }, ref) => {
    const uniqueId = React.useId();
    const { root } = compactButtonVariants({ variant, size, fullRadius });

    const shared: CompactButtonSharedProps = { variant, size };
    const extended = recursiveCloneChildren(
      children as React.ReactElement[],
      shared as Record<string, unknown>,
      [COMPACT_BUTTON_ICON_NAME],
      uniqueId,
    );

    return (
      <button ref={ref} type={type} className={root({ class: className })} {...rest}>
        {extended}
      </button>
    );
  },
);
CompactButtonRoot.displayName = 'CompactButtonRoot';

function CompactButtonIcon<T extends React.ElementType = 'div'>({
  variant,
  size,
  as,
  className,
  ...rest
}: PolymorphicComponentProps<T, CompactButtonSharedProps>) {
  const Component = as || 'div';
  const { icon } = compactButtonVariants({ variant, size });
  return <Component className={icon({ class: className })} {...rest} />;
}
CompactButtonIcon.displayName = COMPACT_BUTTON_ICON_NAME;

export { CompactButtonRoot as Root, CompactButtonIcon as Icon };
