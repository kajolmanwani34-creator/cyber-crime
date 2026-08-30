// NCRP Definition Table — the contact directory is the portal's only tabular
// layout: 36 state rows, three columns, collapsing to one on narrow screens
// where each cell keeps an uppercase micro-label so it still reads as data.
// Divs with table roles, because a real <table> cannot reflow this way.

import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { recursiveCloneChildren, tv, type VariantProps } from '@/lib/utils';

const DEFINITION_TABLE_CELL_NAME = 'DefinitionTableCell';

export const definitionTableVariants = tv({
  slots: {
    root: 'flex w-full min-w-0 flex-col overflow-hidden rounded-12 bg-bg-white-0 ring-1 ring-inset ring-stroke-soft-200 shadow-regular-xs',
    caption: 'px-5 py-4 text-label-sm text-text-sub-600',
    row: [
      'relative grid w-full min-w-0 items-baseline gap-x-6 gap-y-4 px-5 py-5 text-left',
      'transition duration-200 ease-out',
      'after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-stroke-soft-200',
      'last:after:hidden',
    ],
    cell: 'flex min-w-0 flex-col gap-1',
    label: 'text-subheading-2xs uppercase text-text-soft-400',
  },
  variants: {
    columns: {
      2: { row: 'grid-cols-1 md:grid-cols-2' },
      3: { row: 'grid-cols-1 md:grid-cols-3' },
    },
    // The uppercase column strip at the top of the list.
    header: {
      true: {
        row: 'bg-bg-weak-50 py-3',
        cell: 'gap-0',
        label: 'text-text-sub-600',
      },
    },
    interactive: {
      true: {
        row: [
          'cursor-pointer outline-none',
          'hover:bg-bg-weak-50',
          'focus-visible:z-10 focus-visible:shadow-button-neutral-focus',
        ],
      },
    },
    // Alternating tint, so a 36-row directory stays scannable.
    striped: {
      true: { root: '[&>[role=row]:nth-child(even)]:bg-bg-weak-25' },
    },
  },
  defaultVariants: {
    columns: 3,
  },
});

type DefinitionTableSharedProps = Pick<VariantProps<typeof definitionTableVariants>, 'header'>;

type DefinitionTableRootProps = React.HTMLAttributes<HTMLDivElement> &
  Pick<VariantProps<typeof definitionTableVariants>, 'striped'>;

const DefinitionTableRoot = React.forwardRef<HTMLDivElement, DefinitionTableRootProps>(
  ({ striped, className, ...rest }, ref) => {
    const { root } = definitionTableVariants({ striped });
    return <div ref={ref} role="table" className={root({ class: className })} {...rest} />;
  },
);
DefinitionTableRoot.displayName = 'DefinitionTableRoot';

const DefinitionTableCaption = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...rest }, ref) => {
  const { caption } = definitionTableVariants();
  return <div ref={ref} role="caption" className={caption({ class: className })} {...rest} />;
});
DefinitionTableCaption.displayName = 'DefinitionTableCaption';

type DefinitionTableRowProps = React.HTMLAttributes<HTMLDivElement> &
  Omit<VariantProps<typeof definitionTableVariants>, 'striped'> & { asChild?: boolean };

const DefinitionTableRow = React.forwardRef<HTMLDivElement, DefinitionTableRowProps>(
  (
    { children, columns, header, interactive, asChild, className, tabIndex, ...rest },
    ref,
  ) => {
    const uniqueId = React.useId();
    const Component = asChild ? Slot : 'div';
    const { row } = definitionTableVariants({ columns, header, interactive });

    const shared: DefinitionTableSharedProps = { header };
    const extended = recursiveCloneChildren(
      children as React.ReactElement[],
      shared as Record<string, unknown>,
      [DEFINITION_TABLE_CELL_NAME],
      uniqueId,
      asChild,
    );

    return (
      <Component
        ref={ref}
        role="row"
        // An interactive row has to be reachable without a mouse.
        tabIndex={interactive && !asChild ? (tabIndex ?? 0) : tabIndex}
        className={row({ class: className })}
        {...rest}
      >
        {extended}
      </Component>
    );
  },
);
DefinitionTableRow.displayName = 'DefinitionTableRow';

type DefinitionTableCellProps = React.HTMLAttributes<HTMLDivElement> &
  DefinitionTableSharedProps & {
    /** Uppercase micro-label sitting above the cell's content. */
    label?: string;
  };

const DefinitionTableCell = React.forwardRef<HTMLDivElement, DefinitionTableCellProps>(
  ({ header, label: labelText, children, className, ...rest }, ref) => {
    const { cell, label } = definitionTableVariants({ header });
    return (
      <div
        ref={ref}
        role={header ? 'columnheader' : 'cell'}
        className={cell({ class: className })}
        {...rest}
      >
        {labelText ? <span className={label()}>{labelText}</span> : null}
        {children}
      </div>
    );
  },
);
DefinitionTableCell.displayName = DEFINITION_TABLE_CELL_NAME;

export {
  DefinitionTableRoot as Root,
  DefinitionTableCaption as Caption,
  DefinitionTableRow as Row,
  DefinitionTableCell as Cell,
};
