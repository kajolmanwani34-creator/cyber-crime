// NCRP Link Button — an inline text action, usually with a trailing arrow.
// Sits inside running copy where a filled button would be too loud: "Read
// advisory →", "All categories →", "Forgot login ID". `modifiable` inherits
// the surrounding colour so the same component works on a tinted panel.

'use client';

import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { recursiveCloneChildren, tv, type VariantProps } from '@/lib/utils';
import type { PolymorphicComponentProps } from '@/lib/utils';

const LINK_BUTTON_ICON_NAME = 'LinkButtonIcon';

export const linkButtonVariants = tv({
  slots: {
    root: [
      'group relative inline-flex items-center justify-center shrink-0 whitespace-nowrap',
      'rounded-4 outline-none transition duration-200 ease-out',
      'disabled:pointer-events-none disabled:text-text-disabled-300',
      'aria-disabled:pointer-events-none aria-disabled:text-text-disabled-300',
    ],
    icon: 'shrink-0 transition duration-200 ease-out',
  },
  variants: {
    variant: {
      primary: {
        root: [
          'text-primary-base',
          'hover:text-primary-dark',
          'focus-visible:shadow-button-primary-focus',
        ],
      },
      neutral: {
        root: [
          'text-text-sub-600',
          'hover:text-text-strong-950',
          'focus-visible:shadow-button-neutral-focus',
        ],
      },
      error: {
        root: [
          'text-error-base',
          'hover:text-error-dark',
          'focus-visible:shadow-button-error-focus',
        ],
      },
      // Takes its colour from whatever it sits on — tinted panels, dark strips.
      modifiable: {
        root: ['text-current', 'hover:opacity-80', 'focus-visible:shadow-button-neutral-focus'],
      },
    },
    size: {
      medium: { root: 'h-5 gap-1.5 text-label-sm', icon: 'size-5' },
      small: { root: 'h-4 gap-1 text-label-xs', icon: 'size-4' },
    },
    underline: {
      true: { root: 'underline decoration-current underline-offset-4' },
    },
  },
  defaultVariants: {
    variant: 'primary',
    size: 'medium',
  },
});

type LinkButtonSharedProps = Omit<VariantProps<typeof linkButtonVariants>, 'underline'>;

type LinkButtonRootProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof linkButtonVariants> & { asChild?: boolean };

const LinkButtonRoot = React.forwardRef<HTMLButtonElement, LinkButtonRootProps>(
  ({ children, variant, size, underline, asChild, className, ...rest }, ref) => {
    const uniqueId = React.useId();
    const Component = asChild ? Slot : 'button';
    const { root } = linkButtonVariants({ variant, size, underline });

    const shared: LinkButtonSharedProps = { variant, size };
    const extended = recursiveCloneChildren(
      children as React.ReactElement[],
      shared as Record<string, unknown>,
      [LINK_BUTTON_ICON_NAME],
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
LinkButtonRoot.displayName = 'LinkButtonRoot';

function LinkButtonIcon<T extends React.ElementType = 'div'>({
  variant,
  size,
  as,
  className,
  ...rest
}: PolymorphicComponentProps<T, LinkButtonSharedProps>) {
  const Component = as || 'div';
  const { icon } = linkButtonVariants({ variant, size });
  return <Component className={icon({ class: className })} {...rest} />;
}
LinkButtonIcon.displayName = LINK_BUTTON_ICON_NAME;

export { LinkButtonRoot as Root, LinkButtonIcon as Icon };
