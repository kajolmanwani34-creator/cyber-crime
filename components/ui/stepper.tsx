// NCRP Stepper — the report flow's progress. `Stepper` is the meter card:
// "STEP 1 OF 4", the step label and description, a large mono percentage and
// one bar per step. `HorizontalStepper` is the numbered-dot form; a visited
// step is a real button, and its tick draws itself with the shared
// `[data-check]` animation.

'use client';

import * as React from 'react';
import { tv, type VariantProps } from '@/lib/utils';

export type StepperStep = {
  label: string;
  description?: string;
};

export const stepperVariants = tv({
  slots: {
    root: [
      'flex w-full flex-col gap-3.5',
      'rounded-10 bg-bg-white-0 p-5',
      'shadow-regular-xs ring-1 ring-inset ring-stroke-soft-200',
    ],
    head: 'flex items-start justify-between gap-4',
    copy: 'flex min-w-0 flex-col gap-1',
    eyebrow: 'text-subheading-xs uppercase text-text-sub-600',
    label: 'text-label-lg text-text-strong-950',
    description: 'text-pretty text-paragraph-sm text-text-sub-600',
    percent: 'shrink-0 font-mono text-title-h6 text-primary-base',
    bars: 'flex items-center gap-1.5',
    bar: 'h-1 flex-1 rounded-full bg-bg-soft-200 transition duration-200 ease-out',
    barFilled: 'bg-primary-base',
  },
});

type StepperRootProps = React.HTMLAttributes<HTMLDivElement> & {
  steps: StepperStep[];
  /** Zero-based index of the step being shown. */
  current: number;
};

const StepperRoot = React.forwardRef<HTMLDivElement, StepperRootProps>(
  ({ steps, current, className, children, ...rest }, ref) => {
    const { root, head, copy, eyebrow, label, description, percent, bars, bar, barFilled } =
      stepperVariants();
    const total = Math.max(steps.length, 1);
    const index = Math.min(Math.max(current, 0), total - 1);
    const step = steps[index];
    const pct = Math.round(((index + 1) / total) * 100);

    return (
      <div
        ref={ref}
        role="group"
        aria-label={`Step ${index + 1} of ${total}: ${step?.label ?? ''}`}
        className={root({ class: className })}
        {...rest}
      >
        <div className={head()}>
          <div className={copy()}>
            <span className={eyebrow()}>
              Step {index + 1} of {total}
            </span>
            <span className={label()}>{step?.label}</span>
            {step?.description ? <span className={description()}>{step.description}</span> : null}
          </div>
          <span className={percent()}>{pct}%</span>
        </div>
        <div
          className={bars()}
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={pct}
        >
          {steps.map((s, i) => (
            <span key={s.label} data-bar="" className={bar({ class: i <= index ? barFilled() : '' })} />
          ))}
        </div>
        {children}
      </div>
    );
  },
);
StepperRoot.displayName = 'StepperRoot';

export const horizontalStepperVariants = tv({
  slots: {
    root: 'flex w-full items-start',
    step: 'flex min-w-0 flex-1 items-start last:flex-none',
    button: [
      'group flex min-w-0 flex-col items-center gap-2 text-center',
      'rounded-8 px-2 py-1 outline-none transition duration-200 ease-out',
      'focus-visible:shadow-button-primary-focus',
      'disabled:pointer-events-none',
    ],
    dot: [
      'flex size-8 shrink-0 items-center justify-center rounded-full',
      'text-label-xs transition duration-200 ease-out',
      'ring-1 ring-inset',
    ],
    label: 'text-label-xs transition duration-200 ease-out',
    line: 'mt-4 h-px min-w-4 flex-1 bg-stroke-soft-200 transition duration-200 ease-out',
  },
  variants: {
    state: {
      done: {
        dot: 'bg-primary-base text-static-white ring-primary-base group-hover:bg-primary-dark group-hover:ring-primary-dark',
        label: 'text-text-sub-600 group-hover:text-text-strong-950',
        line: 'bg-primary-base',
      },
      current: {
        dot: 'bg-primary-50 text-primary-base ring-primary-base',
        label: 'text-text-strong-950',
      },
      upcoming: {
        dot: 'bg-bg-white-0 text-text-soft-400 ring-stroke-soft-200',
        label: 'text-text-soft-400',
      },
    },
  },
  defaultVariants: {
    state: 'upcoming',
  },
});

type HorizontalStepperProps = React.HTMLAttributes<HTMLElement> & {
  steps: StepperStep[];
  current: number;
  /** The furthest step reached — everything up to it stays clickable. */
  furthest?: number;
  onStepChange?: (index: number) => void;
  label?: string;
};

const HorizontalStepper = React.forwardRef<HTMLElement, HorizontalStepperProps>(
  ({ steps, current, furthest, onStepChange, label = 'Progress', className, ...rest }, ref) => {
    const reached = furthest ?? current;
    const { root } = horizontalStepperVariants();

    return (
      <nav ref={ref} aria-label={label} className={root({ class: className })} {...rest}>
        {steps.map((step, i) => {
          const state: NonNullable<VariantProps<typeof horizontalStepperVariants>['state']> =
            i < current ? 'done' : i === current ? 'current' : 'upcoming';
          const visited = i <= reached;
          const {
            step: stepCls,
            button,
            dot,
            label: labelCls,
            line,
          } = horizontalStepperVariants({ state });

          return (
            <div key={step.label} className={stepCls()}>
              <button
                type="button"
                className={button()}
                disabled={!visited || !onStepChange}
                aria-current={i === current ? 'step' : undefined}
                onClick={() => onStepChange?.(i)}
              >
                <span data-dot="" className={dot()}>
                  {state === 'done' ? (
                    <span data-check-wrap="">
                      <svg
                        viewBox="0 0 24 24"
                        width={14}
                        height={14}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2.6}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path data-check="" d="M20 6L9 17l-5-5" />
                      </svg>
                    </span>
                  ) : (
                    i + 1
                  )}
                </span>
                <span data-label="" className={labelCls()}>
                  {step.label}
                </span>
              </button>
              {i < steps.length - 1 ? <span aria-hidden="true" className={line()} /> : null}
            </div>
          );
        })}
      </nav>
    );
  },
);
HorizontalStepper.displayName = 'HorizontalStepper';

export { StepperRoot as Root, StepperRoot as Stepper, HorizontalStepper };
