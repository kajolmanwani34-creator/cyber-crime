// NCRP List Row — nine list patterns share the same padding and bottom
// hairline, yet only two of the seven clickable ones light up on hover.
// One row: Leading (tile or number), Body (title + description), Trailing
// (meta, badge, chevron). `interactive` is the hover and focus every link owes.

import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { recursiveCloneChildren, tv, type VariantProps } from '@/lib/utils';

const LIST_ROW_LEADING_NAME = 'ListRowLeading';
const LIST_ROW_BODY_NAME = 'ListRowBody';
const LIST_ROW_TRAILING_NAME = 'ListRowTrailing';

export const listRowVariants = tv({
  slots: {
    root: [
      'relative flex w-full min-w-0 items-center text-left',
      'transition duration-200 ease-out',
      // The hairline is a pseudo-element, so the last row can drop it
      // without the row above changing height.
      'after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-stroke-soft-200',
      'last:after:hidden',
    ],
    leading: 'flex shrink-0 items-center justify-center',
    body: 'flex min-w-0 flex-1 flex-col gap-0.5',
    title: 'text-label-sm text-text-strong-950',
    description: 'text-paragraph-xs text-text-sub-600',
    trailing: 'flex shrink-0 items-center gap-2 text-label-xs text-text-sub-600',
  },
  variants: {
    size: {
      compact: { root: 'gap-3 px-4 py-3' },
      default: { root: 'gap-3.5 px-5 py-4' },
    },
    interactive: {
      true: {
        root: [
          'cursor-pointer outline-none',
          'hover:bg-bg-weak-50',
          'focus-visible:z-10 focus-visible:shadow-button-neutral-focus',
        ],
      },
    },
    // Rows whose trailing side stacks an amount over a status pill.
    align: {
      row: {},
      column: { trailing: 'flex-col items-end gap-1' },
    },
  },
  defaultVariants: {
    size: 'default',
    align: 'row',
  },
});

type ListRowSharedProps = Pick<VariantProps<typeof listRowVariants>, 'size' | 'interactive'>;

type ListRowRootProps = React.HTMLAttributes<HTMLDivElement> &
  VariantProps<typeof listRowVariants> & { asChild?: boolean };

const ListRowRoot = React.forwardRef<HTMLDivElement, ListRowRootProps>(
  ({ children, size, interactive, align, asChild, className, ...rest }, ref) => {
    const uniqueId = React.useId();
    const Component = asChild ? Slot : 'div';
    const { root } = listRowVariants({ size, interactive, align });

    const shared: ListRowSharedProps = { size, interactive };
    const extended = recursiveCloneChildren(
      children as React.ReactElement[],
      shared as Record<string, unknown>,
      [LIST_ROW_LEADING_NAME, LIST_ROW_BODY_NAME, LIST_ROW_TRAILING_NAME],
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
ListRowRoot.displayName = 'ListRowRoot';

type ListRowSectionProps = React.HTMLAttributes<HTMLDivElement> & ListRowSharedProps;

const ListRowLeading = React.forwardRef<HTMLDivElement, ListRowSectionProps>(
  ({ size, interactive, className, ...rest }, ref) => {
    const { leading } = listRowVariants({ size, interactive });
    return <div ref={ref} className={leading({ class: className })} {...rest} />;
  },
);
ListRowLeading.displayName = LIST_ROW_LEADING_NAME;

const ListRowBody = React.forwardRef<HTMLDivElement, ListRowSectionProps>(
  ({ size, interactive, className, ...rest }, ref) => {
    const { body } = listRowVariants({ size, interactive });
    return <div ref={ref} className={body({ class: className })} {...rest} />;
  },
);
ListRowBody.displayName = LIST_ROW_BODY_NAME;

const ListRowTitle = React.forwardRef<HTMLSpanElement, React.HTMLAttributes<HTMLSpanElement>>(
  ({ className, ...rest }, ref) => {
    const { title } = listRowVariants();
    return <span ref={ref} className={title({ class: className })} {...rest} />;
  },
);
ListRowTitle.displayName = 'ListRowTitle';

const ListRowDescription = React.forwardRef<HTMLSpanElement, React.HTMLAttributes<HTMLSpanElement>>(
  ({ className, ...rest }, ref) => {
    const { description } = listRowVariants();
    return <span ref={ref} className={description({ class: className })} {...rest} />;
  },
);
ListRowDescription.displayName = 'ListRowDescription';

type ListRowTrailingProps = React.HTMLAttributes<HTMLDivElement> &
  ListRowSharedProps &
  Pick<VariantProps<typeof listRowVariants>, 'align'>;

const ListRowTrailing = React.forwardRef<HTMLDivElement, ListRowTrailingProps>(
  ({ size, interactive, align, className, ...rest }, ref) => {
    const { trailing } = listRowVariants({ size, interactive, align });
    return <div ref={ref} className={trailing({ class: className })} {...rest} />;
  },
);
ListRowTrailing.displayName = LIST_ROW_TRAILING_NAME;

export {
  ListRowRoot as Root,
  ListRowLeading as Leading,
  ListRowBody as Body,
  ListRowTitle as Title,
  ListRowDescription as Description,
  ListRowTrailing as Trailing,
};
