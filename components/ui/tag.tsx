// NCRP Tag — a neutral, optionally dismissible label: an applied filter, an
// attached evidence file, a selected fraud category. Squarer and quieter than
// a Badge, because a Tag is something the citizen put there and can remove.

'use client';

import * as React from 'react';
import { recursiveCloneChildren, tv, type VariantProps } from '@/lib/utils';
import type { PolymorphicComponentProps } from '@/lib/utils';

const TAG_ICON_NAME = 'TagIcon';
const TAG_DISMISS_BUTTON_NAME = 'TagDismissButton';

export const tagVariants = tv({
  slots: {
    root: [
      'inline-flex h-6 items-center gap-1.5 shrink-0 whitespace-nowrap',
      'rounded-6 pl-2 pr-1.5 text-label-xs',
      'transition duration-200 ease-out',
    ],
    icon: 'size-4 shrink-0',
    dismissButton: [
      'inline-flex size-4 items-center justify-center shrink-0',
      '-mr-0.5 rounded-4 outline-none transition duration-200 ease-out',
      'focus-visible:shadow-button-neutral-focus',
      'disabled:pointer-events-none disabled:text-text-disabled-300',
    ],
  },
  variants: {
    variant: {
      stroke: {
        root: 'bg-bg-white-0 text-text-sub-600 ring-1 ring-inset ring-stroke-soft-200',
        dismissButton: 'text-text-soft-400 hover:bg-bg-weak-50 hover:text-text-strong-950',
      },
      gray: {
        root: 'bg-bg-weak-50 text-text-sub-600',
        dismissButton: 'text-text-soft-400 hover:bg-bg-soft-200 hover:text-text-strong-950',
      },
    },
    disabled: {
      true: {
        root: 'bg-bg-weak-50 text-text-disabled-300 ring-transparent',
        icon: 'text-text-disabled-300',
        dismissButton: 'pointer-events-none text-text-disabled-300',
      },
    },
  },
  defaultVariants: {
    variant: 'stroke',
  },
});

type TagSharedProps = VariantProps<typeof tagVariants>;

type TagRootProps = React.HTMLAttributes<HTMLDivElement> & TagSharedProps;

const TagRoot = React.forwardRef<HTMLDivElement, TagRootProps>(
  ({ children, variant, disabled, className, ...rest }, ref) => {
    const uniqueId = React.useId();
    const { root } = tagVariants({ variant, disabled });

    const shared: TagSharedProps = { variant, disabled };
    const extended = recursiveCloneChildren(
      children as React.ReactElement[],
      shared as Record<string, unknown>,
      [TAG_ICON_NAME, TAG_DISMISS_BUTTON_NAME],
      uniqueId,
    );

    return (
      <div ref={ref} className={root({ class: className })} {...rest}>
        {extended}
      </div>
    );
  },
);
TagRoot.displayName = 'TagRoot';

function TagIcon<T extends React.ElementType = 'div'>({
  variant,
  disabled,
  as,
  className,
  ...rest
}: PolymorphicComponentProps<T, TagSharedProps>) {
  const Component = as || 'div';
  const { icon } = tagVariants({ variant, disabled });
  return <Component className={icon({ class: className })} {...rest} />;
}
TagIcon.displayName = TAG_ICON_NAME;

type TagDismissButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
  TagSharedProps & {
    /** Required: the × has no text, so it needs a name. */
    'aria-label': string;
  };

const TagDismissButton = React.forwardRef<HTMLButtonElement, TagDismissButtonProps>(
  ({ variant, disabled, className, type = 'button', ...rest }, ref) => {
    const { dismissButton } = tagVariants({ variant, disabled });
    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled ?? undefined}
        className={dismissButton({ class: className })}
        {...rest}
      />
    );
  },
);
TagDismissButton.displayName = TAG_DISMISS_BUTTON_NAME;

export { TagRoot as Root, TagIcon as Icon, TagDismissButton as DismissButton };
