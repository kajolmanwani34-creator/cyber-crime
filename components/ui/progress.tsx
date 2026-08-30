// NCRP Progress — three unrelated bars today: the four-segment report-flow
// meter, the AI-fraud share bar, and the carousel's widening pills. One file,
// three exports, and correct ARIA on all of them — the dots are real buttons,
// the bars are real progressbars.

'use client';

import * as React from 'react';
import { tv, type VariantProps } from '@/lib/utils';

export const progressVariants = tv({
  slots: {
    root: 'flex w-full min-w-0 items-center overflow-hidden rounded-full bg-bg-soft-200',
    fill: 'h-full rounded-full transition duration-300 ease-out-quint',
  },
  variants: {
    size: {
      xsmall: { root: 'h-1' },
      small: { root: 'h-1.5' },
      medium: { root: 'h-2' },
    },
    tone: {
      primary: { fill: 'bg-primary-base' },
      error: { fill: 'bg-error-base' },
      success: { fill: 'bg-success-base' },
      warning: { fill: 'bg-warning-base' },
      neutral: { fill: 'bg-bg-strong-950' },
    },
  },
  defaultVariants: {
    size: 'small',
    tone: 'primary',
  },
});

function clampFraction(value: number, max: number) {
  if (!Number.isFinite(max) || max <= 0) return 0;
  return Math.min(Math.max(value / max, 0), 1);
}

type ProgressBarProps = Omit<React.HTMLAttributes<HTMLDivElement>, 'children'> &
  VariantProps<typeof progressVariants> & {
    value: number;
    max?: number;
  };

const ProgressBar = React.forwardRef<HTMLDivElement, ProgressBarProps>(
  ({ value, max = 100, size, tone, className, ...rest }, ref) => {
    const { root, fill } = progressVariants({ size, tone });
    const fraction = clampFraction(value, max);

    return (
      <div
        ref={ref}
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={max}
        className={root({ class: className })}
        {...rest}
      >
        <div className={fill()} style={{ width: `${fraction * 100}%` }} />
      </div>
    );
  },
);
ProgressBar.displayName = 'ProgressBar';

export const segmentedProgressVariants = tv({
  slots: {
    root: 'flex w-full min-w-0 items-center gap-1.5',
    // `[data-bar]` carries the staggered colour transition already in the
    // stylesheet, so the four bars fill one after the other.
    segment: 'h-1 flex-1 rounded-full bg-bg-soft-200 transition duration-300 ease-out-quint',
  },
  variants: {
    size: {
      xsmall: { segment: 'h-1' },
      small: { segment: 'h-1.5' },
      medium: { segment: 'h-2' },
    },
    tone: {
      primary: {},
      error: {},
      success: {},
      warning: {},
      neutral: {},
    },
    filled: {
      true: {},
    },
  },
  compoundVariants: [
    { tone: 'primary', filled: true, class: { segment: 'bg-primary-base' } },
    { tone: 'error', filled: true, class: { segment: 'bg-error-base' } },
    { tone: 'success', filled: true, class: { segment: 'bg-success-base' } },
    { tone: 'warning', filled: true, class: { segment: 'bg-warning-base' } },
    { tone: 'neutral', filled: true, class: { segment: 'bg-bg-strong-950' } },
  ],
  defaultVariants: {
    size: 'xsmall',
    tone: 'primary',
  },
});

type SegmentedProgressProps = Omit<React.HTMLAttributes<HTMLDivElement>, 'children'> &
  Omit<VariantProps<typeof segmentedProgressVariants>, 'filled'> & {
    total: number;
    /** 1-based index of the step in progress; every earlier bar is filled. */
    current: number;
  };

const SegmentedProgress = React.forwardRef<HTMLDivElement, SegmentedProgressProps>(
  ({ total, current, size, tone, className, ...rest }, ref) => {
    const { root } = segmentedProgressVariants({ size, tone });

    return (
      <div
        ref={ref}
        role="progressbar"
        aria-valuenow={current}
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuetext={`Step ${current} of ${total}`}
        className={root({ class: className })}
        {...rest}
      >
        {Array.from({ length: Math.max(total, 0) }, (_, index) => {
          const filled = index < current;
          const { segment } = segmentedProgressVariants({ size, tone, filled });
          return <span key={index} data-bar="" className={segment()} />;
        })}
      </div>
    );
  },
);
SegmentedProgress.displayName = 'SegmentedProgress';

export const dotIndicatorVariants = tv({
  slots: {
    root: 'flex items-center justify-center gap-2',
    dot: [
      'h-1.5 w-2.5 shrink-0 rounded-full outline-none',
      'transition-all duration-300 ease-out-quint',
      'focus-visible:shadow-button-neutral-focus',
    ],
  },
  variants: {
    tone: {
      // On a white page.
      default: { dot: 'bg-bg-sub-300 hover:bg-text-soft-400' },
      // On a poster, a photo or the hero band.
      inverted: { dot: 'bg-white-alpha-35 hover:bg-white-alpha-24' },
    },
    active: {
      true: { dot: 'w-6' },
    },
  },
  compoundVariants: [
    { tone: 'default', active: true, class: { dot: 'bg-primary-base hover:bg-primary-dark' } },
    { tone: 'inverted', active: true, class: { dot: 'bg-static-white hover:bg-static-white' } },
  ],
  defaultVariants: {
    tone: 'default',
  },
});

type DotIndicatorProps = Omit<React.HTMLAttributes<HTMLDivElement>, 'children' | 'onSelect'> &
  Omit<VariantProps<typeof dotIndicatorVariants>, 'active'> & {
    total: number;
    /** 0-based index of the visible slide. */
    current: number;
    onSelect?: (index: number) => void;
    /** Names each dot for a screen reader; defaults to "Go to slide N". */
    getLabel?: (index: number) => string;
  };

const DotIndicator = React.forwardRef<HTMLDivElement, DotIndicatorProps>(
  ({ total, current, onSelect, getLabel, tone, className, ...rest }, ref) => {
    const { root } = dotIndicatorVariants({ tone });

    return (
      <div ref={ref} className={root({ class: className })} {...rest}>
        {Array.from({ length: Math.max(total, 0) }, (_, index) => {
          const active = index === current;
          const { dot } = dotIndicatorVariants({ tone, active });
          return (
            <button
              key={index}
              type="button"
              aria-label={getLabel ? getLabel(index) : `Go to slide ${index + 1}`}
              aria-current={active}
              onClick={() => onSelect?.(index)}
              className={dot()}
            />
          );
        })}
      </div>
    );
  },
);
DotIndicator.displayName = 'DotIndicator';

export { ProgressBar, SegmentedProgress, DotIndicator };
