// NCRP Accordion — the FAQ's `0fr → 1fr` grid reveal, generalised. It replaces
// both the FAQ list and the nav submenu that opened with a bare `+` / `−` and
// no animation. `type` picks single vs multiple open items; `Arrow` picks the
// chevron or the plus/minus marker, and both animate.

'use client';

import * as React from 'react';
import { tv, type VariantProps } from '@/lib/utils';

export const accordionVariants = tv({
  slots: {
    root: 'flex w-full flex-col',
    item: 'flex w-full flex-col',
    trigger: [
      'group flex w-full items-start gap-3 text-left',
      'outline-none transition duration-200 ease-out',
      'text-text-heading-900',
      'hover:bg-bg-weak-50',
      'focus-visible:shadow-button-neutral-focus',
      'disabled:pointer-events-none disabled:text-text-disabled-300',
    ],
    label: 'min-w-0 flex-1 text-pretty',
    arrow: [
      'shrink-0 text-text-soft-400',
      'transition duration-200 ease-out',
      'group-hover:text-text-sub-600',
    ],
    /* The reveal: the row collapses to zero height without a measured px value. */
    content: 'grid transition-[grid-template-rows] duration-200 ease-out',
    contentInner: 'overflow-hidden transition-opacity duration-200 ease-out',
    contentBody: 'text-pretty text-text-sub-600',
  },
  variants: {
    variant: {
      /** Hairline-separated rows — the FAQ list. */
      list: {
        /* Hairlines are gaps showing the row behind, so no row carries a border. */
        root: 'gap-px bg-stroke-soft-200',
        item: 'bg-bg-white-0',
        trigger: 'rounded-8 px-5 py-4 text-label-md',
        label: 'text-label-md',
        contentBody: 'px-5 pb-5 text-paragraph-sm',
      },
      /** Compact rows inside a floating menu — the nav submenu. */
      menu: {
        trigger: 'rounded-8 px-2.5 py-2 text-label-sm',
        label: 'text-label-sm',
        contentBody: 'pb-2 pl-3 pt-1 text-paragraph-sm',
      },
    },
    open: {
      true: {
        content: 'grid-rows-[1fr]',
        contentInner: 'opacity-100',
        arrow: 'text-primary-base',
      },
      false: {
        content: 'grid-rows-[0fr]',
        contentInner: 'opacity-0',
      },
    },
    marker: {
      chevron: {},
      plus: {},
    },
  },
  compoundVariants: [
    { marker: 'chevron', open: true, class: { arrow: 'rotate-180' } },
    { marker: 'plus', open: true, class: { arrow: 'rotate-45' } },
  ],
  defaultVariants: {
    variant: 'list',
    marker: 'chevron',
    open: false,
  },
});

type AccordionRootContextValue = {
  isOpen: (value: string) => boolean;
  toggle: (value: string) => void;
  variant: VariantProps<typeof accordionVariants>['variant'];
  marker: VariantProps<typeof accordionVariants>['marker'];
  baseId: string;
};

const ACCORDION_ARROW_NAME = 'AccordionArrow';

const AccordionContext = React.createContext<AccordionRootContextValue | null>(null);
const AccordionItemContext = React.createContext<{ value: string; open: boolean } | null>(null);

function useAccordion(component: string) {
  const ctx = React.useContext(AccordionContext);
  if (!ctx) throw new Error(`<Accordion.${component}> must be used inside <Accordion.Root>.`);
  return ctx;
}

function useAccordionItem(component: string) {
  const ctx = React.useContext(AccordionItemContext);
  if (!ctx) throw new Error(`<Accordion.${component}> must be used inside <Accordion.Item>.`);
  return ctx;
}

const itemTriggerId = (baseId: string, value: string) => `${baseId}-trigger-${value}`;
const itemContentId = (baseId: string, value: string) => `${baseId}-content-${value}`;

type AccordionRootProps = Omit<React.HTMLAttributes<HTMLDivElement>, 'defaultValue'> &
  Pick<VariantProps<typeof accordionVariants>, 'variant' | 'marker'> & {
    type?: 'single' | 'multiple';
    /** `single` only: allow closing the open item by clicking it again. */
    collapsible?: boolean;
    value?: string[];
    defaultValue?: string[];
    onValueChange?: (value: string[]) => void;
  };

const AccordionRoot = React.forwardRef<HTMLDivElement, AccordionRootProps>(
  (
    {
      type = 'single',
      collapsible = true,
      value,
      defaultValue,
      onValueChange,
      variant,
      marker,
      className,
      ...rest
    },
    ref,
  ) => {
    const baseId = React.useId();
    const [uncontrolled, setUncontrolled] = React.useState<string[]>(defaultValue ?? []);
    const open = value ?? uncontrolled;

    const commit = React.useCallback(
      (next: string[]) => {
        if (value === undefined) setUncontrolled(next);
        onValueChange?.(next);
      },
      [value, onValueChange],
    );

    const toggle = React.useCallback(
      (item: string) => {
        const isOpen = open.includes(item);
        if (type === 'multiple') {
          commit(isOpen ? open.filter((v) => v !== item) : [...open, item]);
          return;
        }
        if (isOpen) commit(collapsible ? [] : [item]);
        else commit([item]);
      },
      [open, type, collapsible, commit],
    );

    const ctx = React.useMemo<AccordionRootContextValue>(
      () => ({ isOpen: (item: string) => open.includes(item), toggle, variant, marker, baseId }),
      [open, toggle, variant, marker, baseId],
    );

    const { root } = accordionVariants({ variant });

    return (
      <AccordionContext.Provider value={ctx}>
        <div ref={ref} className={root({ class: className })} {...rest} />
      </AccordionContext.Provider>
    );
  },
);
AccordionRoot.displayName = 'AccordionRoot';

type AccordionItemProps = React.HTMLAttributes<HTMLDivElement> & { value: string };

const AccordionItem = React.forwardRef<HTMLDivElement, AccordionItemProps>(
  ({ value, className, ...rest }, ref) => {
    const { isOpen, variant } = useAccordion('Item');
    const open = isOpen(value);
    const itemCtx = React.useMemo(() => ({ value, open }), [value, open]);
    const { item } = accordionVariants({ variant, open });

    return (
      <AccordionItemContext.Provider value={itemCtx}>
        <div
          ref={ref}
          data-state={open ? 'open' : 'closed'}
          className={item({ class: className })}
          {...rest}
        />
      </AccordionItemContext.Provider>
    );
  },
);
AccordionItem.displayName = 'AccordionItem';

const AccordionTrigger = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement>
>(({ className, children, onClick, ...rest }, ref) => {
  const { toggle, variant, baseId } = useAccordion('Trigger');
  const { value, open } = useAccordionItem('Trigger');
  const { trigger, label } = accordionVariants({ variant, open });

  /* The arrow sits outside the growing label so long questions wrap cleanly. */
  const all = React.Children.toArray(children);
  const isArrow = (child: React.ReactNode) =>
    React.isValidElement(child) &&
    (child.type as { displayName?: string })?.displayName === ACCORDION_ARROW_NAME;
  const arrows = all.filter(isArrow);
  const body = all.filter((child) => !isArrow(child));

  return (
    <button
      ref={ref}
      type="button"
      id={itemTriggerId(baseId, value)}
      aria-expanded={open}
      aria-controls={itemContentId(baseId, value)}
      data-state={open ? 'open' : 'closed'}
      className={trigger({ class: className })}
      onClick={(event) => {
        onClick?.(event);
        toggle(value);
      }}
      {...rest}
    >
      <span className={label()}>{body}</span>
      {arrows}
    </button>
  );
});
AccordionTrigger.displayName = 'AccordionTrigger';

/** The open/closed marker. `marker="plus"` rotates a cross into a minus. */
const AccordionArrow = React.forwardRef<
  SVGSVGElement,
  React.SVGAttributes<SVGSVGElement> & Pick<VariantProps<typeof accordionVariants>, 'marker'>
>(({ marker, className, ...rest }, ref) => {
  const { marker: inherited, variant } = useAccordion('Arrow');
  const { open } = useAccordionItem('Arrow');
  const resolved = marker ?? inherited ?? 'chevron';
  const { arrow } = accordionVariants({ variant, marker: resolved, open });

  return (
    <svg
      ref={ref}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={arrow({ class: className })}
      width={16}
      height={16}
      {...rest}
    >
      {resolved === 'plus' ? (
        <>
          <path d="M12 5v14" />
          <path d="M5 12h14" />
        </>
      ) : (
        <path d="M6 9l6 6 6-6" />
      )}
    </svg>
  );
});
AccordionArrow.displayName = ACCORDION_ARROW_NAME;

const AccordionContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, children, ...rest }, ref) => {
    const { variant, baseId } = useAccordion('Content');
    const { value, open } = useAccordionItem('Content');
    const { content, contentInner, contentBody } = accordionVariants({ variant, open });

    return (
      <div
        ref={ref}
        role="region"
        id={itemContentId(baseId, value)}
        aria-labelledby={itemTriggerId(baseId, value)}
        data-state={open ? 'open' : 'closed'}
        className={content({ class: className })}
        {...rest}
      >
        <div className={contentInner()}>
          <div className={contentBody()}>{children}</div>
        </div>
      </div>
    );
  },
);
AccordionContent.displayName = 'AccordionContent';

export {
  AccordionRoot as Root,
  AccordionItem as Item,
  AccordionTrigger as Trigger,
  AccordionArrow as Arrow,
  AccordionContent as Content,
};
