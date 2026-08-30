// NCRP Input — the one text field in the system, replacing five rival styles.
// Root is the frame; everything else lives inside it, so an affix, an icon or
// a country box can never drift out of alignment with the control's height.
// Borders are inset rings, so focus and error never change the field's size.

'use client';

import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { recursiveCloneChildren, tv, type VariantProps } from '@/lib/utils';
import type { PolymorphicComponentProps } from '@/lib/utils';

const INPUT_WRAPPER_NAME = 'InputWrapper';
const INPUT_EL_NAME = 'InputEl';
const INPUT_ICON_NAME = 'InputIcon';
const INPUT_AFFIX_NAME = 'InputAffix';
const INPUT_INLINE_AFFIX_NAME = 'InputInlineAffix';

export const inputVariants = tv({
  slots: {
    root: [
      'relative isolate flex w-full items-stretch overflow-hidden bg-bg-white-0',
      'ring-1 ring-inset ring-stroke-soft-200',
      'transition duration-200 ease-out',
      'hover:ring-stroke-sub-300',
      'focus-within:ring-primary-base focus-within:shadow-field-focus',
      'has-[input:disabled]:pointer-events-none has-[input:disabled]:bg-bg-weak-50 has-[input:disabled]:ring-stroke-soft-200',
    ],
    wrapper:
      'group/wrapper flex w-full min-w-0 flex-1 cursor-text items-center bg-transparent',
    input: [
      'w-full min-w-0 flex-1 bg-transparent text-text-strong-950',
      'outline-none placeholder:text-text-soft-400',
      'transition duration-200 ease-out',
      'disabled:cursor-not-allowed disabled:text-text-disabled-300 disabled:placeholder:text-text-disabled-300',
      // The native date picker button reads as a control, not as decoration.
      '[&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:opacity-60',
      '[&::-webkit-calendar-picker-indicator]:transition [&::-webkit-calendar-picker-indicator]:duration-200',
      'hover:[&::-webkit-calendar-picker-indicator]:opacity-100',
    ],
    icon: 'shrink-0 text-text-soft-400 transition duration-200 ease-out',
    affix: [
      'flex shrink-0 items-center gap-1.5 bg-bg-weak-50 text-text-sub-600',
      'ring-1 ring-inset ring-stroke-soft-200',
      'transition duration-200 ease-out',
    ],
    inlineAffix: 'flex shrink-0 items-center text-text-soft-400',
  },
  variants: {
    size: {
      medium: {
        // The `not-has` padding is a safety net: without a Wrapper the field
        // would otherwise sit flush against its own ring.
        root: 'h-10 rounded-10 not-has-data-[input-wrapper]:px-3',
        wrapper: 'gap-2.5 px-3',
        input: 'text-paragraph-sm',
        icon: 'size-5',
        affix: 'gap-2 px-3 text-paragraph-sm',
        inlineAffix: 'text-paragraph-sm',
      },
      small: {
        root: 'h-9 rounded-8 not-has-data-[input-wrapper]:px-2.5',
        wrapper: 'gap-2 px-2.5',
        input: 'text-paragraph-sm',
        icon: 'size-4',
        affix: 'gap-1.5 px-2.5 text-paragraph-sm',
        inlineAffix: 'text-paragraph-sm',
      },
      xsmall: {
        root: 'h-8 rounded-8 not-has-data-[input-wrapper]:px-2.5',
        wrapper: 'gap-2 px-2.5',
        input: 'text-paragraph-xs',
        icon: 'size-4',
        affix: 'gap-1.5 px-2 text-paragraph-xs',
        inlineAffix: 'text-paragraph-xs',
      },
    },
    /* Numeric entry — acknowledgement numbers, mobile numbers, OTPs. */
    mono: {
      true: { input: 'font-mono tracking-wider' },
      false: {},
    },
    hasError: {
      true: {
        root: [
          'ring-error-base',
          'hover:ring-error-base',
          'focus-within:ring-error-base focus-within:shadow-button-error-focus',
        ],
        affix: 'ring-error-base',
      },
      false: {},
    },
    disabled: {
      true: {
        root: 'pointer-events-none bg-bg-weak-50 ring-stroke-soft-200',
        input: 'text-text-disabled-300 placeholder:text-text-disabled-300',
        icon: 'text-text-disabled-300',
        affix: 'bg-bg-weak-50 text-text-disabled-300',
        inlineAffix: 'text-text-disabled-300',
      },
      false: {},
    },
  },
  defaultVariants: {
    size: 'medium',
    mono: false,
    hasError: false,
    disabled: false,
  },
});

type InputSharedProps = VariantProps<typeof inputVariants>;

const INPUT_TARGETS = [
  INPUT_WRAPPER_NAME,
  INPUT_EL_NAME,
  INPUT_ICON_NAME,
  INPUT_AFFIX_NAME,
  INPUT_INLINE_AFFIX_NAME,
];

type InputRootProps = React.HTMLAttributes<HTMLDivElement> &
  InputSharedProps & { asChild?: boolean };

const InputRoot = React.forwardRef<HTMLDivElement, InputRootProps>(
  ({ children, size, mono, hasError, disabled, asChild, className, ...rest }, ref) => {
    const uniqueId = React.useId();
    const Component = asChild ? Slot : 'div';
    const { root } = inputVariants({ size, mono, hasError, disabled });

    const shared: InputSharedProps = { size, mono, hasError, disabled };
    const extended = recursiveCloneChildren(
      children as React.ReactElement[],
      shared as Record<string, unknown>,
      INPUT_TARGETS,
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
InputRoot.displayName = 'InputRoot';

/** A `<label>`, so the whole padded area focuses the field when clicked. */
type InputWrapperProps = React.LabelHTMLAttributes<HTMLLabelElement> & InputSharedProps;

const InputWrapper = React.forwardRef<HTMLLabelElement, InputWrapperProps>(
  ({ children, size, mono, hasError, disabled, className, ...rest }, ref) => {
    const { wrapper } = inputVariants({ size, mono, hasError, disabled });
    return (
      <label ref={ref} data-input-wrapper="" className={wrapper({ class: className })} {...rest}>
        {children}
      </label>
    );
  },
);
InputWrapper.displayName = INPUT_WRAPPER_NAME;

type InputElProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> &
  InputSharedProps & { asChild?: boolean };

const InputEl = React.forwardRef<HTMLInputElement, InputElProps>(
  ({ size, mono, hasError, disabled, asChild, className, ...rest }, ref) => {
    const Component = asChild ? Slot : 'input';
    const { input } = inputVariants({ size, mono, hasError, disabled });
    return (
      <Component
        ref={ref}
        disabled={disabled ?? undefined}
        aria-invalid={hasError || undefined}
        className={input({ class: className })}
        {...rest}
      />
    );
  },
);
InputEl.displayName = INPUT_EL_NAME;

/** Leading glyph inside the frame — a search lens, a calendar. */
function InputIcon<T extends React.ElementType = 'div'>({
  size,
  mono,
  hasError,
  disabled,
  as,
  className,
  ...rest
}: PolymorphicComponentProps<T, InputSharedProps>) {
  const Component = as || 'div';
  const { icon } = inputVariants({ size, mono, hasError, disabled });
  return <Component className={icon({ class: className })} {...rest} />;
}
InputIcon.displayName = INPUT_ICON_NAME;

/** An attached box sharing the frame — the `+91` country selector. */
type InputAffixProps = React.HTMLAttributes<HTMLDivElement> & InputSharedProps;

const InputAffix = React.forwardRef<HTMLDivElement, InputAffixProps>(
  ({ children, size, mono, hasError, disabled, className, ...rest }, ref) => {
    const { affix } = inputVariants({ size, mono, hasError, disabled });
    return (
      <div ref={ref} className={affix({ class: className })} {...rest}>
        {children}
      </div>
    );
  },
);
InputAffix.displayName = INPUT_AFFIX_NAME;

/** A unit or hint riding inside the frame beside the value — `MB`, `/500`. */
type InputInlineAffixProps = React.HTMLAttributes<HTMLSpanElement> & InputSharedProps;

const InputInlineAffix = React.forwardRef<HTMLSpanElement, InputInlineAffixProps>(
  ({ children, size, mono, hasError, disabled, className, ...rest }, ref) => {
    const { inlineAffix } = inputVariants({ size, mono, hasError, disabled });
    return (
      <span ref={ref} className={inlineAffix({ class: className })} {...rest}>
        {children}
      </span>
    );
  },
);
InputInlineAffix.displayName = INPUT_INLINE_AFFIX_NAME;

export {
  InputRoot as Root,
  InputWrapper as Wrapper,
  InputEl as Input,
  InputIcon as Icon,
  InputAffix as Affix,
  InputInlineAffix as InlineAffix,
};
