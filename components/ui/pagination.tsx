// NCRP Pagination — the digest browser printed all twelve page numbers as
// hoverless buttons with no previous/next. This is the whole control: a nav
// landmark, prev/next, `aria-current="page"`, and `usePagination` to truncate
// a long range down to a first/last pair around the current page.

'use client';

import * as React from 'react';
import { tv, type VariantProps } from '@/lib/utils';

export const paginationVariants = tv({
  slots: {
    root: 'flex w-full flex-wrap items-center gap-2',
    item: [
      'inline-flex shrink-0 items-center justify-center whitespace-nowrap',
      'size-9 rounded-8 text-label-sm',
      'outline-none transition duration-200 ease-out',
      'bg-bg-white-0 text-text-sub-600 ring-1 ring-inset ring-stroke-soft-200',
      'hover:bg-bg-weak-50 hover:text-text-strong-950 hover:ring-stroke-sub-300',
      'focus-visible:shadow-button-primary-focus',
      'disabled:pointer-events-none disabled:bg-bg-soft-200 disabled:text-text-disabled-300 disabled:ring-transparent',
    ],
    nav: [
      'inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap',
      'h-9 rounded-8 px-3.5 text-label-sm',
      'outline-none transition duration-200 ease-out',
      'bg-bg-white-0 text-text-sub-600 ring-1 ring-inset ring-stroke-soft-200',
      'hover:bg-bg-weak-50 hover:text-text-strong-950 hover:ring-stroke-sub-300',
      'focus-visible:shadow-button-primary-focus',
      'disabled:pointer-events-none disabled:bg-bg-soft-200 disabled:text-text-disabled-300 disabled:ring-transparent',
    ],
    ellipsis: 'inline-flex size-9 shrink-0 items-center justify-center text-label-sm text-text-soft-400',
  },
  variants: {
    variant: {
      /** Free-standing buttons with gaps between them. */
      basic: {},
      /** One joined strip: rings collapse into a single hairline. */
      group: {
        root: 'gap-0',
        item: 'rounded-none first:rounded-l-8 last:rounded-r-8 -ml-px first:ml-0',
        nav: 'rounded-none first:rounded-l-8 last:rounded-r-8 -ml-px first:ml-0',
      },
    },
    current: {
      true: {
        item: [
          'bg-primary-base text-static-white ring-primary-base',
          'hover:bg-primary-dark hover:text-static-white hover:ring-primary-dark',
        ],
      },
    },
  },
  defaultVariants: {
    variant: 'basic',
  },
});

export type PaginationEntry = number | 'ellipsis';

/**
 * Truncates a long page range: always the first and last page, a window of
 * `siblings` either side of the current page, and an ellipsis for each gap.
 */
export function usePagination({
  page,
  total,
  siblings = 1,
}: {
  page: number;
  total: number;
  siblings?: number;
}): PaginationEntry[] {
  return React.useMemo(() => {
    if (total <= 0) return [];

    const range = (start: number, end: number) =>
      Array.from({ length: end - start + 1 }, (_, i) => start + i);

    /* first + last + current + two ellipses + both sibling windows */
    const slots = siblings * 2 + 5;
    if (total <= slots) return range(1, total);

    const left = Math.max(page - siblings, 1);
    const right = Math.min(page + siblings, total);
    const showLeftGap = left > 2;
    const showRightGap = right < total - 1;

    if (!showLeftGap && showRightGap) {
      return [...range(1, siblings * 2 + 3), 'ellipsis', total];
    }
    if (showLeftGap && !showRightGap) {
      return [1, 'ellipsis', ...range(total - (siblings * 2 + 2), total)];
    }
    return [1, 'ellipsis', ...range(left, right), 'ellipsis', total];
  }, [page, total, siblings]);
}

type PaginationVariant = VariantProps<typeof paginationVariants>['variant'];

const PaginationContext = React.createContext<PaginationVariant>('basic');

type PaginationRootProps = React.HTMLAttributes<HTMLElement> &
  Pick<VariantProps<typeof paginationVariants>, 'variant'> & {
    /** Names the landmark — "Digest pages", "Search results". */
    label?: string;
  };

const PaginationRoot = React.forwardRef<HTMLElement, PaginationRootProps>(
  ({ variant, label = 'Pagination', className, ...rest }, ref) => {
    const { root } = paginationVariants({ variant });
    return (
      <PaginationContext.Provider value={variant ?? 'basic'}>
        <nav ref={ref} aria-label={label} className={root({ class: className })} {...rest} />
      </PaginationContext.Provider>
    );
  },
);
PaginationRoot.displayName = 'PaginationRoot';

type PaginationItemProps = React.ButtonHTMLAttributes<HTMLButtonElement> & { current?: boolean };

const PaginationItem = React.forwardRef<HTMLButtonElement, PaginationItemProps>(
  ({ current, className, ...rest }, ref) => {
    const variant = React.useContext(PaginationContext);
    const { item } = paginationVariants({ variant, current });
    return (
      <button
        ref={ref}
        type="button"
        aria-current={current ? 'page' : undefined}
        data-state={current ? 'active' : 'inactive'}
        className={item({ class: className })}
        {...rest}
      />
    );
  },
);
PaginationItem.displayName = 'PaginationItem';

const PaginationPrevButton = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement>
>(({ className, children, ...rest }, ref) => {
  const variant = React.useContext(PaginationContext);
  const { nav } = paginationVariants({ variant });
  return (
    <button
      ref={ref}
      type="button"
      aria-label="Previous page"
      className={nav({ class: className })}
      {...rest}
    >
      {children ?? 'Previous'}
    </button>
  );
});
PaginationPrevButton.displayName = 'PaginationPrevButton';

const PaginationNextButton = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement>
>(({ className, children, ...rest }, ref) => {
  const variant = React.useContext(PaginationContext);
  const { nav } = paginationVariants({ variant });
  return (
    <button
      ref={ref}
      type="button"
      aria-label="Next page"
      className={nav({ class: className })}
      {...rest}
    >
      {children ?? 'Next'}
    </button>
  );
});
PaginationNextButton.displayName = 'PaginationNextButton';

const PaginationEllipsis = React.forwardRef<HTMLSpanElement, React.HTMLAttributes<HTMLSpanElement>>(
  ({ className, children, ...rest }, ref) => {
    const variant = React.useContext(PaginationContext);
    const { ellipsis } = paginationVariants({ variant });
    return (
      <span ref={ref} aria-hidden="true" className={ellipsis({ class: className })} {...rest}>
        {children ?? '…'}
      </span>
    );
  },
);
PaginationEllipsis.displayName = 'PaginationEllipsis';

export {
  PaginationRoot as Root,
  PaginationItem as Item,
  PaginationPrevButton as PrevButton,
  PaginationNextButton as NextButton,
  PaginationEllipsis as Ellipsis,
};
