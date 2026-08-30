// NCRP Hint — the line under a field. One component for both the calm note
// ("Do not add +91 with the mobile number.") and the error, because a hint
// that turns red should not become a different element on the way.

import * as React from 'react';
import { recursiveCloneChildren, tv, type VariantProps } from '@/lib/utils';
import type { PolymorphicComponentProps } from '@/lib/utils';

const HINT_ICON_NAME = 'HintIcon';

export const hintVariants = tv({
  slots: {
    root: [
      'flex items-start gap-1.5 text-paragraph-xs text-text-sub-600',
      'transition duration-200 ease-out',
    ],
    icon: 'size-4 shrink-0 text-text-soft-400 transition duration-200 ease-out',
  },
  variants: {
    hasError: {
      true: { root: 'text-error-base', icon: 'text-error-base' },
      false: {},
    },
    disabled: {
      true: { root: 'text-text-disabled-300', icon: 'text-text-disabled-300' },
      false: {},
    },
  },
  defaultVariants: {
    hasError: false,
    disabled: false,
  },
});

type HintSharedProps = VariantProps<typeof hintVariants>;

type HintRootProps = React.HTMLAttributes<HTMLDivElement> & HintSharedProps;

const HintRoot = React.forwardRef<HTMLDivElement, HintRootProps>(
  ({ children, hasError, disabled, className, ...rest }, ref) => {
    const uniqueId = React.useId();
    const { root } = hintVariants({ hasError, disabled });

    const shared: HintSharedProps = { hasError, disabled };
    const extended = recursiveCloneChildren(
      children as React.ReactElement[],
      shared as Record<string, unknown>,
      [HINT_ICON_NAME],
      uniqueId,
    );

    return (
      <div
        ref={ref}
        role={hasError ? 'alert' : undefined}
        className={root({ class: className })}
        {...rest}
      >
        {extended}
      </div>
    );
  },
);
HintRoot.displayName = 'HintRoot';

function HintIcon<T extends React.ElementType = 'div'>({
  hasError,
  disabled,
  as,
  className,
  ...rest
}: PolymorphicComponentProps<T, HintSharedProps>) {
  const Component = as || 'div';
  const { icon } = hintVariants({ hasError, disabled });
  return <Component className={icon({ class: className })} {...rest} />;
}
HintIcon.displayName = HINT_ICON_NAME;

export { HintRoot as Root, HintIcon as Icon };
