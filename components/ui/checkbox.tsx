// NCRP Checkbox — a real input under a drawn box, replacing the `<button>`
// that was pretending to be one on the report-crime consent step.
// The native input stays in the layout (transparent, on top) so it keeps the
// keyboard, the form value and the screen-reader role for free.

'use client';

import * as React from 'react';
import { tv, type VariantProps } from '@/lib/utils';

export const checkboxVariants = tv({
  slots: {
    root: 'relative inline-flex size-5 shrink-0 items-center justify-center',
    input: [
      'peer absolute inset-0 z-10 m-0 size-full cursor-pointer appearance-none rounded-6 opacity-0 outline-none',
      'disabled:cursor-not-allowed',
    ],
    box: [
      'pointer-events-none flex size-5 items-center justify-center rounded-6',
      'bg-bg-white-0 text-static-white ring-1 ring-inset ring-stroke-sub-300',
      'transition duration-200 ease-out',
      'peer-hover:ring-primary-base',
      'peer-focus-visible:shadow-button-primary-focus peer-focus-visible:ring-primary-base',
      'peer-checked:bg-primary-base peer-checked:ring-primary-base',
      'peer-indeterminate:bg-primary-base peer-indeterminate:ring-primary-base',
      'peer-disabled:bg-bg-weak-50 peer-disabled:text-text-disabled-300 peer-disabled:ring-stroke-soft-200',
      'peer-checked:peer-disabled:bg-bg-soft-200 peer-checked:peer-disabled:ring-stroke-soft-200',
    ],
    card: [
      'group/card flex w-full cursor-pointer items-start gap-3 rounded-10 p-3.5 text-left',
      'bg-bg-white-0 ring-1 ring-inset ring-stroke-soft-200',
      'transition duration-200 ease-out',
      'hover:bg-bg-weak-50 hover:ring-stroke-sub-300',
      'has-[input:focus-visible]:ring-primary-base has-[input:focus-visible]:shadow-field-focus',
      'has-[input:checked]:bg-primary-50 has-[input:checked]:ring-primary-light',
      'has-[input:disabled]:pointer-events-none has-[input:disabled]:bg-bg-weak-50',
    ],
    cardLabel: 'text-paragraph-sm text-text-sub-600',
  },
  variants: {
    hasError: {
      true: {
        box: [
          'ring-error-base',
          'peer-hover:ring-error-base',
          'peer-focus-visible:shadow-button-error-focus peer-focus-visible:ring-error-base',
          'peer-checked:bg-error-base peer-checked:ring-error-base',
          'peer-indeterminate:bg-error-base peer-indeterminate:ring-error-base',
        ],
        card: [
          'ring-error-base',
          'hover:ring-error-base',
          'has-[input:focus-visible]:ring-error-base',
          'has-[input:checked]:bg-error-50 has-[input:checked]:ring-error-light',
        ],
      },
      false: {},
    },
  },
  defaultVariants: {
    hasError: false,
  },
});

type CheckboxSharedProps = VariantProps<typeof checkboxVariants>;

type CheckboxRootProps = Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  'type' | 'checked' | 'defaultChecked' | 'onChange'
> &
  CheckboxSharedProps & {
    checked?: boolean;
    defaultChecked?: boolean;
    indeterminate?: boolean;
    onCheckedChange?: (checked: boolean) => void;
    onChange?: React.ChangeEventHandler<HTMLInputElement>;
  };

const CheckboxRoot = React.forwardRef<HTMLInputElement, CheckboxRootProps>(
  (
    {
      checked,
      defaultChecked,
      indeterminate = false,
      onCheckedChange,
      onChange,
      hasError,
      disabled,
      className,
      ...rest
    },
    ref,
  ) => {
    const innerRef = React.useRef<HTMLInputElement>(null);
    React.useImperativeHandle(ref, () => innerRef.current as HTMLInputElement);

    // `indeterminate` has no attribute — it only exists on the DOM node.
    React.useEffect(() => {
      if (innerRef.current) innerRef.current.indeterminate = indeterminate;
    }, [indeterminate]);

    // Mirrors the uncontrolled value so the check can be mounted on toggle —
    // that mount is what runs the `[data-check]` draw in motion.css.
    const [uncontrolled, setUncontrolled] = React.useState(defaultChecked ?? false);
    const isChecked = checked ?? uncontrolled;

    const { root, input, box } = checkboxVariants({ hasError });

    return (
      <span className={root({ class: className })}>
        <input
          ref={innerRef}
          type="checkbox"
          checked={checked}
          defaultChecked={defaultChecked}
          disabled={disabled}
          aria-invalid={hasError || undefined}
          onChange={(event) => {
            setUncontrolled(event.currentTarget.checked);
            onChange?.(event);
            onCheckedChange?.(event.currentTarget.checked);
          }}
          className={input()}
          {...rest}
        />
        <span className={box()} aria-hidden="true">
          {indeterminate ? (
            <svg viewBox="0 0 24 24" fill="none" className="size-3.5">
              <path
                d="M6 12h12"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          ) : isChecked ? (
            <span data-check-wrap="">
              <svg viewBox="0 0 24 24" fill="none" className="size-3.5">
                <path
                  data-check=""
                  d="M20 6L9 17l-5-5"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          ) : null}
        </span>
      </span>
    );
  },
);
CheckboxRoot.displayName = 'CheckboxRoot';

/**
 * The tinted, bordered, clickable panel where the box sits beside a long
 * paragraph — the consent step's "I have read and understood…". A `<label>`,
 * so the entire panel toggles the box inside it.
 */
type CheckboxCardProps = React.LabelHTMLAttributes<HTMLLabelElement> &
  CheckboxSharedProps;

const CheckboxCard = React.forwardRef<HTMLLabelElement, CheckboxCardProps>(
  ({ children, hasError, className, ...rest }, ref) => {
    const { card } = checkboxVariants({ hasError });
    return (
      <label ref={ref} className={card({ class: className })} {...rest}>
        {children}
      </label>
    );
  },
);
CheckboxCard.displayName = 'CheckboxCard';

/** The paragraph half of a card checkbox. */
type CheckboxCardLabelProps = React.HTMLAttributes<HTMLSpanElement> &
  CheckboxSharedProps;

const CheckboxCardLabel = React.forwardRef<HTMLSpanElement, CheckboxCardLabelProps>(
  ({ children, hasError, className, ...rest }, ref) => {
    const { cardLabel } = checkboxVariants({ hasError });
    return (
      <span ref={ref} className={cardLabel({ class: className })} {...rest}>
        {children}
      </span>
    );
  },
);
CheckboxCardLabel.displayName = 'CheckboxCardLabel';

export {
  CheckboxRoot as Root,
  CheckboxCard as Card,
  CheckboxCardLabel as CardLabel,
};
