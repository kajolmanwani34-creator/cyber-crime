// NCRP Alert — the inline notice banner: "Platform reporting does not replace
// a police complaint", the 112 · 181 · 1930 helpline strip, evidence rules.
// One geometry for all nine hand-rolled notices, with an optional trailing
// action that drops below the text on narrow screens.

'use client';

import * as React from 'react';
import { recursiveCloneChildren, tv, type VariantProps } from '@/lib/utils';
import type { PolymorphicComponentProps } from '@/lib/utils';

const ALERT_ICON_NAME = 'AlertIcon';
const ALERT_CONTENT_NAME = 'AlertContent';
const ALERT_ACTION_NAME = 'AlertAction';
const ALERT_CLOSE_BUTTON_NAME = 'AlertCloseButton';

export const alertVariants = tv({
  slots: {
    root: ['flex w-full flex-wrap items-start transition duration-200 ease-out'],
    icon: 'shrink-0',
    content: 'flex min-w-0 flex-1 flex-col gap-1',
    // Far right on wide screens, full-width on its own row when space runs out.
    action: 'flex w-full shrink-0 items-center gap-2 sm:ml-auto sm:w-auto',
    closeButton: [
      'inline-flex size-5 shrink-0 items-center justify-center',
      'ml-2 rounded-4 outline-none transition duration-200 ease-out',
      'hover:opacity-70 focus-visible:shadow-button-neutral-focus',
      'disabled:pointer-events-none disabled:opacity-50',
    ],
  },
  variants: {
    variant: {
      filled: {},
      light: {},
      lighter: {},
      stroke: { root: 'bg-bg-white-0 ring-1 ring-inset' },
    },
    status: {
      error: {},
      warning: {},
      success: {},
      information: {},
      feature: {},
    },
    size: {
      small: {
        root: 'gap-2 rounded-10 p-3 text-paragraph-xs',
        icon: 'size-4',
        action: 'mt-1 sm:mt-0',
      },
      large: {
        root: 'gap-3 rounded-12 p-4 text-paragraph-sm',
        icon: 'size-5',
        action: 'mt-2 sm:mt-0',
      },
    },
  },
  compoundVariants: [
    /* ── error ───────────────────────────────────────────────────────── */
    { variant: 'filled', status: 'error', class: { root: 'bg-error-base text-static-white' } },
    { variant: 'light', status: 'error', class: { root: 'bg-error-light text-error-darker' } },
    { variant: 'lighter', status: 'error', class: { root: 'bg-error-lighter text-error-dark' } },
    { variant: 'stroke', status: 'error', class: { root: 'text-error-dark ring-error-light' } },

    /* ── warning ─────────────────────────────────────────────────────── */
    { variant: 'filled', status: 'warning', class: { root: 'bg-warning-base text-static-white' } },
    { variant: 'light', status: 'warning', class: { root: 'bg-warning-light text-warning-darker' } },
    { variant: 'lighter', status: 'warning', class: { root: 'bg-warning-lighter text-warning-dark' } },
    { variant: 'stroke', status: 'warning', class: { root: 'text-warning-dark ring-warning-light' } },

    /* ── success ─────────────────────────────────────────────────────── */
    { variant: 'filled', status: 'success', class: { root: 'bg-success-base text-static-white' } },
    { variant: 'light', status: 'success', class: { root: 'bg-success-light text-success-darker' } },
    { variant: 'lighter', status: 'success', class: { root: 'bg-success-lighter text-success-dark' } },
    { variant: 'stroke', status: 'success', class: { root: 'text-success-dark ring-success-light' } },

    /* ── information — the blue/neutral half of the audit ────────────── */
    { variant: 'filled', status: 'information', class: { root: 'bg-information-base text-static-white' } },
    { variant: 'light', status: 'information', class: { root: 'bg-information-light text-information-darker' } },
    { variant: 'lighter', status: 'information', class: { root: 'bg-information-lighter text-information-dark' } },
    { variant: 'stroke', status: 'information', class: { root: 'text-information-dark ring-information-light' } },

    /* ── feature ─────────────────────────────────────────────────────── */
    { variant: 'filled', status: 'feature', class: { root: 'bg-feature-base text-static-white' } },
    { variant: 'light', status: 'feature', class: { root: 'bg-feature-light text-feature-darker' } },
    { variant: 'lighter', status: 'feature', class: { root: 'bg-feature-lighter text-feature-dark' } },
    { variant: 'stroke', status: 'feature', class: { root: 'text-feature-dark ring-feature-light' } },
  ],
  defaultVariants: {
    variant: 'lighter',
    status: 'information',
    size: 'small',
  },
});

type AlertSharedProps = VariantProps<typeof alertVariants>;

type AlertRootProps = React.HTMLAttributes<HTMLDivElement> & AlertSharedProps;

const AlertRoot = React.forwardRef<HTMLDivElement, AlertRootProps>(
  ({ children, variant, status, size, className, role = 'status', ...rest }, ref) => {
    const uniqueId = React.useId();
    const { root } = alertVariants({ variant, status, size });

    const shared: AlertSharedProps = { variant, status, size };
    const extended = recursiveCloneChildren(
      children as React.ReactElement[],
      shared as Record<string, unknown>,
      [ALERT_ICON_NAME, ALERT_CONTENT_NAME, ALERT_ACTION_NAME, ALERT_CLOSE_BUTTON_NAME],
      uniqueId,
    );

    return (
      <div ref={ref} role={role} className={root({ class: className })} {...rest}>
        {extended}
      </div>
    );
  },
);
AlertRoot.displayName = 'AlertRoot';

function AlertIcon<T extends React.ElementType = 'div'>({
  variant,
  status,
  size,
  as,
  className,
  ...rest
}: PolymorphicComponentProps<T, AlertSharedProps>) {
  const Component = as || 'div';
  const { icon } = alertVariants({ variant, status, size });
  return <Component className={icon({ class: className })} {...rest} />;
}
AlertIcon.displayName = ALERT_ICON_NAME;

// Wraps the title and description. A pure-text notice can pass a single line.
function AlertContent<T extends React.ElementType = 'div'>({
  variant,
  status,
  size,
  as,
  className,
  ...rest
}: PolymorphicComponentProps<T, AlertSharedProps>) {
  const Component = as || 'div';
  const { content } = alertVariants({ variant, status, size });
  return <Component className={content({ class: className })} {...rest} />;
}
AlertContent.displayName = ALERT_CONTENT_NAME;

// A slot for a trailing button — "File a complaint", "Track complaint".
function AlertAction<T extends React.ElementType = 'div'>({
  variant,
  status,
  size,
  as,
  className,
  ...rest
}: PolymorphicComponentProps<T, AlertSharedProps>) {
  const Component = as || 'div';
  const { action } = alertVariants({ variant, status, size });
  return <Component className={action({ class: className })} {...rest} />;
}
AlertAction.displayName = ALERT_ACTION_NAME;

type AlertCloseButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
  AlertSharedProps & {
    /** Required: the × has no text, so it needs a name. */
    'aria-label': string;
  };

const AlertCloseButton = React.forwardRef<HTMLButtonElement, AlertCloseButtonProps>(
  ({ variant, status, size, className, type = 'button', ...rest }, ref) => {
    const { closeButton } = alertVariants({ variant, status, size });
    return (
      <button ref={ref} type={type} className={closeButton({ class: className })} {...rest} />
    );
  },
);
AlertCloseButton.displayName = ALERT_CLOSE_BUTTON_NAME;

export {
  AlertRoot as Root,
  AlertIcon as Icon,
  AlertContent as Content,
  AlertAction as Action,
  AlertCloseButton as CloseButton,
};
