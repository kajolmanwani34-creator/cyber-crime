// NCRP Popover Panel — the skin the four floating panels each reinvented at a
// different radius, padding and offset: the language menu, the nav mega-menu,
// the select list and the contact-state filter. Purely presentational — the
// caller still owns open state, outside-click and Escape.

'use client';

import * as React from 'react';
import { tv, type VariantProps } from '@/lib/utils';

export const popoverPanelVariants = tv({
  slots: {
    root: [
      'z-40 flex flex-col overflow-y-auto thin-scroll',
      'bg-bg-white-0 shadow-overlay ring-1 ring-inset ring-stroke-soft-200',
    ],
    item: [
      'flex w-full shrink-0 items-center gap-2.5 text-left',
      'rounded-8 outline-none transition duration-200 ease-out',
      'bg-transparent text-text-label-800',
      'hover:bg-bg-weak-50 hover:text-text-strong-950',
      'focus-visible:bg-bg-weak-50 focus-visible:shadow-button-neutral-focus',
      'data-[state=selected]:bg-primary-50 data-[state=selected]:text-primary-base',
      'data-[disabled]:pointer-events-none data-[disabled]:text-text-disabled-300',
    ],
    itemIcon: 'size-4 shrink-0 text-text-soft-400',
    itemLabel: 'min-w-0 flex-1 truncate',
    itemTick: 'size-4 shrink-0 text-primary-base opacity-0 data-[state=selected]:opacity-100',
    group: 'flex flex-col gap-0.5',
    label: 'px-2.5 py-1.5 text-subheading-2xs uppercase text-text-soft-400',
    separator: 'my-1 h-px w-full shrink-0 bg-stroke-soft-200',
    search: [
      'w-full shrink-0 outline-none transition duration-200 ease-out',
      'rounded-8 bg-bg-white-0 text-paragraph-sm text-text-strong-950',
      'ring-1 ring-inset ring-stroke-soft-200 placeholder:text-text-soft-400',
      'hover:ring-stroke-sub-300',
      'focus-visible:ring-primary-base focus-visible:shadow-field-focus',
    ],
  },
  variants: {
    size: {
      /** Menus: the language list and the nav mega-menu. */
      medium: {
        root: 'gap-0.5 rounded-12 p-2',
        item: 'px-2.5 py-2 text-label-sm',
        search: 'mb-1 h-9 px-3',
      },
      /** Option lists hung off a 42px control — the select and state filter. */
      small: {
        root: 'gap-0.5 rounded-10 p-1.5',
        item: 'px-2.5 py-2 text-paragraph-sm',
        search: 'mb-1 h-8 px-2.5',
      },
    },
    /** Distance below the trigger. The old panels used 46px and 48px. */
    offset: {
      none: {},
      snug: { root: 'absolute left-0 top-full mt-1.5' },
      default: { root: 'absolute left-0 top-full mt-2' },
    },
    align: {
      start: {},
      end: { root: 'left-auto right-0' },
      stretch: { root: 'right-0' },
    },
    maxHeight: {
      none: {},
      sm: { root: 'max-h-60' },
      md: { root: 'max-h-80' },
      lg: { root: 'max-h-96' },
    },
  },
  defaultVariants: {
    size: 'medium',
    offset: 'default',
    align: 'start',
    maxHeight: 'none',
  },
});

type PopoverSize = VariantProps<typeof popoverPanelVariants>['size'];

const PopoverPanelContext = React.createContext<PopoverSize>('medium');

type PopoverPanelRootProps = React.HTMLAttributes<HTMLDivElement> &
  VariantProps<typeof popoverPanelVariants>;

const PopoverPanelRoot = React.forwardRef<HTMLDivElement, PopoverPanelRootProps>(
  ({ size, offset, align, maxHeight, className, ...rest }, ref) => {
    const { root } = popoverPanelVariants({ size, offset, align, maxHeight });
    return (
      <PopoverPanelContext.Provider value={size ?? 'medium'}>
        <div ref={ref} className={root({ class: className })} {...rest} />
      </PopoverPanelContext.Provider>
    );
  },
);
PopoverPanelRoot.displayName = 'PopoverPanelRoot';

type PopoverPanelItemProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  selected?: boolean;
  asChild?: boolean;
};

const PopoverPanelItem = React.forwardRef<HTMLButtonElement, PopoverPanelItemProps>(
  ({ selected, disabled, role, className, ...rest }, ref) => {
    const size = React.useContext(PopoverPanelContext);
    const { item } = popoverPanelVariants({ size });
    /* `aria-selected` only reads correctly on a listbox option; a plain menu
       row announces its state through `aria-current` instead. */
    const selection =
      role === 'option'
        ? { 'aria-selected': !!selected }
        : { 'aria-current': selected ? ('true' as const) : undefined };
    return (
      <button
        ref={ref}
        type="button"
        role={role}
        disabled={disabled}
        data-state={selected ? 'selected' : 'idle'}
        data-disabled={disabled ? '' : undefined}
        {...selection}
        className={item({ class: className })}
        {...rest}
      />
    );
  },
);
PopoverPanelItem.displayName = 'PopoverPanelItem';

/** Leading icon or language code inside an item. */
const PopoverPanelItemIcon = React.forwardRef<
  HTMLSpanElement,
  React.HTMLAttributes<HTMLSpanElement>
>(({ className, ...rest }, ref) => {
  const { itemIcon } = popoverPanelVariants();
  return <span ref={ref} className={itemIcon({ class: className })} {...rest} />;
});
PopoverPanelItemIcon.displayName = 'PopoverPanelItemIcon';

const PopoverPanelItemLabel = React.forwardRef<
  HTMLSpanElement,
  React.HTMLAttributes<HTMLSpanElement>
>(({ className, ...rest }, ref) => {
  const { itemLabel } = popoverPanelVariants();
  return <span ref={ref} className={itemLabel({ class: className })} {...rest} />;
});
PopoverPanelItemLabel.displayName = 'PopoverPanelItemLabel';

/** Trailing tick; it fades in when the parent item is selected. */
const PopoverPanelItemTick = React.forwardRef<
  SVGSVGElement,
  React.SVGAttributes<SVGSVGElement> & { selected?: boolean }
>(({ selected, className, ...rest }, ref) => {
  const { itemTick } = popoverPanelVariants();
  return (
    <svg
      ref={ref}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      data-state={selected ? 'selected' : 'idle'}
      className={itemTick({ class: className })}
      {...rest}
    >
      <path d="M20 6L9 17l-5-5" />
    </svg>
  );
});
PopoverPanelItemTick.displayName = 'PopoverPanelItemTick';

const PopoverPanelGroup = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...rest }, ref) => {
    const { group } = popoverPanelVariants();
    return <div ref={ref} role="group" className={group({ class: className })} {...rest} />;
  },
);
PopoverPanelGroup.displayName = 'PopoverPanelGroup';

const PopoverPanelLabel = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...rest }, ref) => {
    const { label } = popoverPanelVariants();
    return <div ref={ref} className={label({ class: className })} {...rest} />;
  },
);
PopoverPanelLabel.displayName = 'PopoverPanelLabel';

const PopoverPanelSeparator = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...rest }, ref) => {
  const { separator } = popoverPanelVariants();
  return <div ref={ref} role="separator" className={separator({ class: className })} {...rest} />;
});
PopoverPanelSeparator.displayName = 'PopoverPanelSeparator';

/** The filter box above a long list — the 36-entry state picker. */
const PopoverPanelSearchField = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, ...rest }, ref) => {
  const size = React.useContext(PopoverPanelContext);
  const { search } = popoverPanelVariants({ size });
  return <input ref={ref} type="text" className={search({ class: className })} {...rest} />;
});
PopoverPanelSearchField.displayName = 'PopoverPanelSearchField';

export {
  PopoverPanelRoot as Root,
  PopoverPanelItem as Item,
  PopoverPanelItemIcon as ItemIcon,
  PopoverPanelItemLabel as ItemLabel,
  PopoverPanelItemTick as ItemTick,
  PopoverPanelGroup as Group,
  PopoverPanelSeparator as Separator,
  PopoverPanelLabel as Label,
  PopoverPanelSearchField as SearchField,
};
