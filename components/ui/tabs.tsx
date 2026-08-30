// NCRP Tabs — one horizontal tab menu for the three that existed: the safety-
// tips tabs (with their count chips), the media gallery's route tabs, and the
// digest filters. `mode="links"` turns every trigger into a Next `<Link>` via
// `asChild`; `mode="tabs"` keeps the full roving-tabindex ARIA wiring.

'use client';

import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { tv, type VariantProps } from '@/lib/utils';

export const tabsVariants = tv({
  slots: {
    list: 'flex w-full flex-wrap items-center gap-2',
    trigger: [
      'group relative inline-flex items-center justify-center shrink-0 whitespace-nowrap',
      'rounded-8 outline-none transition duration-200 ease-out',
      'bg-bg-white-0 text-text-sub-600 ring-1 ring-inset ring-stroke-soft-200',
      'hover:bg-bg-weak-50 hover:text-text-strong-950 hover:ring-stroke-sub-300',
      'focus-visible:shadow-button-primary-focus',
      'data-[state=active]:bg-primary-base data-[state=active]:text-static-white data-[state=active]:ring-primary-base',
      'data-[state=active]:hover:bg-primary-dark data-[state=active]:hover:ring-primary-dark',
      'disabled:pointer-events-none disabled:bg-bg-soft-200 disabled:text-text-disabled-300 disabled:ring-transparent',
    ],
    count: [
      'inline-flex items-center justify-center shrink-0 font-mono',
      'rounded-6 transition duration-200 ease-out',
      'bg-bg-weak-50 text-text-sub-600',
      'group-data-[state=active]:bg-white-alpha-24 group-data-[state=active]:text-static-white',
    ],
    content: 'outline-none focus-visible:shadow-button-neutral-focus',
  },
  variants: {
    size: {
      medium: {
        trigger: 'h-10 gap-2.5 px-4 text-label-sm',
        count: 'h-5 min-w-5 px-1.5 text-label-xs',
      },
      small: {
        trigger: 'h-9 gap-2 px-3.5 text-label-xs',
        count: 'h-4 min-w-4 px-1 text-label-2xs',
      },
    },
  },
  defaultVariants: {
    size: 'medium',
  },
});

type TabsSize = VariantProps<typeof tabsVariants>['size'];

type TabsContextValue = {
  value: string | undefined;
  setValue: (value: string) => void;
  mode: 'tabs' | 'links';
  size: TabsSize;
  baseId: string;
};

const TabsContext = React.createContext<TabsContextValue | null>(null);

function useTabs(component: string) {
  const ctx = React.useContext(TabsContext);
  if (!ctx) throw new Error(`<Tabs.${component}> must be used inside <Tabs.Root>.`);
  return ctx;
}

const triggerId = (baseId: string, value: string) => `${baseId}-trigger-${value}`;
const panelId = (baseId: string, value: string) => `${baseId}-panel-${value}`;

type TabsRootProps = Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange'> &
  VariantProps<typeof tabsVariants> & {
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    /** `links` for a tab bar where each tab is its own route. */
    mode?: 'tabs' | 'links';
  };

const TabsRoot = React.forwardRef<HTMLDivElement, TabsRootProps>(
  ({ value, defaultValue, onValueChange, mode = 'tabs', size, className, children, ...rest }, ref) => {
    const baseId = React.useId();
    const [uncontrolled, setUncontrolled] = React.useState(defaultValue);
    const current = value !== undefined ? value : uncontrolled;

    const setValue = React.useCallback(
      (next: string) => {
        if (value === undefined) setUncontrolled(next);
        onValueChange?.(next);
      },
      [value, onValueChange],
    );

    const ctx = React.useMemo<TabsContextValue>(
      () => ({ value: current, setValue, mode, size, baseId }),
      [current, setValue, mode, size, baseId],
    );

    return (
      <TabsContext.Provider value={ctx}>
        <div ref={ref} className={className} {...rest}>
          {children}
        </div>
      </TabsContext.Provider>
    );
  },
);
TabsRoot.displayName = 'TabsRoot';

type TabsListProps = React.HTMLAttributes<HTMLDivElement> & { label?: string };

const TabsList = React.forwardRef<HTMLDivElement, TabsListProps>(
  ({ label, className, onKeyDown, ...rest }, ref) => {
    const { mode } = useTabs('List');
    const { list } = tabsVariants();

    const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
      onKeyDown?.(event);
      const keys = ['ArrowRight', 'ArrowLeft', 'Home', 'End'];
      if (!keys.includes(event.key)) return;

      const items = Array.from(
        event.currentTarget.querySelectorAll<HTMLElement>('[data-tabs-trigger]:not([disabled])'),
      );
      if (items.length === 0) return;

      const index = items.indexOf(document.activeElement as HTMLElement);
      let next = index;
      if (event.key === 'ArrowRight') next = (index + 1) % items.length;
      if (event.key === 'ArrowLeft') next = (index - 1 + items.length) % items.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = items.length - 1;

      event.preventDefault();
      items[next]?.focus();
    };

    return (
      <div
        ref={ref}
        role={mode === 'tabs' ? 'tablist' : undefined}
        aria-label={label}
        aria-orientation={mode === 'tabs' ? 'horizontal' : undefined}
        className={list({ class: className })}
        onKeyDown={handleKeyDown}
        {...rest}
      />
    );
  },
);
TabsList.displayName = 'TabsList';

type TabsTriggerProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  value: string;
  asChild?: boolean;
};

const TabsTrigger = React.forwardRef<HTMLButtonElement, TabsTriggerProps>(
  ({ value, asChild, className, onClick, ...rest }, ref) => {
    const { value: current, setValue, mode, size, baseId } = useTabs('Trigger');
    const active = current === value;
    const { trigger } = tabsVariants({ size });
    const Component = asChild ? Slot : 'button';

    const tabProps =
      mode === 'tabs'
        ? {
            role: 'tab' as const,
            id: triggerId(baseId, value),
            'aria-selected': active,
            'aria-controls': panelId(baseId, value),
            tabIndex: active ? 0 : -1,
            type: 'button' as const,
          }
        : {
            'aria-current': active ? ('page' as const) : undefined,
          };

    return (
      <Component
        ref={ref}
        data-tabs-trigger=""
        data-state={active ? 'active' : 'inactive'}
        className={trigger({ class: className })}
        onClick={(event: React.MouseEvent<HTMLButtonElement>) => {
          onClick?.(event);
          setValue(value);
        }}
        {...tabProps}
        {...rest}
      />
    );
  },
);
TabsTrigger.displayName = 'TabsTrigger';

/** The trailing count chip inside a trigger — "9", "13", "5". */
const TabsCount = React.forwardRef<HTMLSpanElement, React.HTMLAttributes<HTMLSpanElement>>(
  ({ className, ...rest }, ref) => {
    const { size } = useTabs('Count');
    const { count } = tabsVariants({ size });
    return <span ref={ref} className={count({ class: className })} {...rest} />;
  },
);
TabsCount.displayName = 'TabsCount';

type TabsContentProps = React.HTMLAttributes<HTMLDivElement> & {
  value: string;
  /** Keep the panel mounted while hidden. */
  forceMount?: boolean;
};

const TabsContent = React.forwardRef<HTMLDivElement, TabsContentProps>(
  ({ value, forceMount, className, ...rest }, ref) => {
    const { value: current, baseId } = useTabs('Content');
    const active = current === value;
    const { content } = tabsVariants();

    if (!active && !forceMount) return null;

    return (
      <div
        ref={ref}
        role="tabpanel"
        id={panelId(baseId, value)}
        aria-labelledby={triggerId(baseId, value)}
        hidden={!active}
        tabIndex={0}
        className={content({ class: className })}
        {...rest}
      />
    );
  },
);
TabsContent.displayName = 'TabsContent';

export {
  TabsRoot as Root,
  TabsList as List,
  TabsTrigger as Trigger,
  TabsCount as Count,
  TabsContent as Content,
};
