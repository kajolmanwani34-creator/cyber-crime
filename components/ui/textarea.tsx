// NCRP Textarea — the long-answer twin of Input, framed the same way so a
// description box and the field above it read as one family.
// CharCounter is a sub-component rather than loose copy, because "Maximum 500
// characters" is a state of the control, not a footnote beside it.

'use client';

import * as React from 'react';
import { tv, type VariantProps } from '@/lib/utils';

export const textareaVariants = tv({
  slots: {
    root: [
      'w-full resize-y bg-bg-white-0 px-3 py-2.5 text-paragraph-sm text-text-strong-950',
      'rounded-10 ring-1 ring-inset ring-stroke-soft-200',
      'outline-none placeholder:text-text-soft-400',
      'transition duration-200 ease-out',
      'hover:ring-stroke-sub-300',
      'focus-visible:ring-primary-base focus-visible:shadow-field-focus',
      'disabled:pointer-events-none disabled:bg-bg-weak-50 disabled:text-text-disabled-300 disabled:placeholder:text-text-disabled-300',
    ],
    counter: 'block text-paragraph-xs text-text-soft-400 transition duration-200 ease-out',
  },
  variants: {
    hasError: {
      true: {
        root: [
          'ring-error-base',
          'hover:ring-error-base',
          'focus-visible:ring-error-base focus-visible:shadow-button-error-focus',
        ],
        counter: 'text-error-base',
      },
      false: {},
    },
    disabled: {
      true: {
        root: 'pointer-events-none bg-bg-weak-50 text-text-disabled-300',
        counter: 'text-text-disabled-300',
      },
      false: {},
    },
    /* Over the limit — the counter turns, whatever the field is doing. */
    over: {
      true: { counter: 'text-error-base' },
      false: {},
    },
  },
  defaultVariants: {
    hasError: false,
    disabled: false,
    over: false,
  },
});

type TextareaSharedProps = Omit<VariantProps<typeof textareaVariants>, 'over'>;

type TextareaRootProps = React.TextareaHTMLAttributes<HTMLTextAreaElement> &
  TextareaSharedProps;

const TextareaRoot = React.forwardRef<HTMLTextAreaElement, TextareaRootProps>(
  ({ hasError, disabled, className, rows = 4, ...rest }, ref) => {
    const { root } = textareaVariants({ hasError, disabled });
    return (
      <textarea
        ref={ref}
        rows={rows}
        disabled={disabled ?? undefined}
        aria-invalid={hasError || undefined}
        className={root({ class: className })}
        {...rest}
      />
    );
  },
);
TextareaRoot.displayName = 'TextareaRoot';

/** "Maximum 500 characters", counting down as the citizen types. */
type TextareaCharCounterProps = React.HTMLAttributes<HTMLDivElement> &
  TextareaSharedProps & {
    current: number;
    max: number;
  };

const TextareaCharCounter = React.forwardRef<HTMLDivElement, TextareaCharCounterProps>(
  ({ current, max, hasError, disabled, className, children, ...rest }, ref) => {
    const over = current > max;
    const { counter } = textareaVariants({ hasError, disabled, over });
    return (
      <div
        ref={ref}
        aria-live="polite"
        className={counter({ class: className })}
        {...rest}
      >
        {children ?? `${current} / ${max} characters`}
      </div>
    );
  },
);
TextareaCharCounter.displayName = 'TextareaCharCounter';

export { TextareaRoot as Root, TextareaCharCounter as CharCounter };
