// NCRP Segmented Control — the pill selector for two-to-four mutually
// exclusive views (anonymous vs tracked report, photos vs videos, list vs map).
// A single white thumb slides between items instead of each item repainting,
// and the whole group is one tab stop with arrow-key movement inside it.

'use client';

import * as React from 'react';
import { tv, type VariantProps } from '@/lib/utils';

export const segmentedControlVariants = tv({
  slots: {
    root: [
      'relative isolate inline-flex items-center',
      'rounded-10 bg-bg-weak-50 ring-1 ring-inset ring-stroke-soft-200',
    ],
    indicator: [
      'absolute left-0 top-0 z-0 h-full',
      'rounded-8 bg-bg-white-0 shadow-regular-sm ring-1 ring-inset ring-stroke-soft-200',
      'transition-[transform,width] duration-200 ease-out',
    ],
    item: [
      'relative z-10 inline-flex items-center justify-center gap-2 whitespace-nowrap',
      'rounded-8 outline-none transition duration-200 ease-out',
      'text-text-sub-600',
      'hover:text-text-strong-950',
      'focus-visible:shadow-button-neutral-focus',
      'data-[state=active]:text-text-strong-950',
      'disabled:pointer-events-none disabled:text-text-disabled-300',
    ],
  },
  variants: {
    size: {
      medium: { root: 'h-10 p-1', item: 'h-8 px-4 text-label-sm', indicator: 'h-8' },
      small: { root: 'h-9 p-1', item: 'h-7 px-3 text-label-xs', indicator: 'h-7' },
    },
    /* A segmented control sizes to its labels. Stretching it across a page for
       three short words reads as a broken toolbar, so filling is opt-in. */
    fullWidth: {
      true: { root: 'flex w-full', item: 'flex-1' },
      // `self-start` stops a flex or grid parent stretching it back to full width.
      false: { root: 'self-start' },
    },
  },
  defaultVariants: {
    size: 'medium',
    fullWidth: false,
  },
});

type SegmentedContextValue = {
  value: string | undefined;
  setValue: (value: string) => void;
  size: VariantProps<typeof segmentedControlVariants>['size'];
  fullWidth: VariantProps<typeof segmentedControlVariants>['fullWidth'];
  baseId: string;
};

const SegmentedContext = React.createContext<SegmentedContextValue | null>(null);

function useSegmented(component: string) {
  const ctx = React.useContext(SegmentedContext);
  if (!ctx) {
    throw new Error(`<SegmentedControl.${component}> must be used inside <SegmentedControl.Root>.`);
  }
  return ctx;
}

type SegmentedRootProps = Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange'> &
  VariantProps<typeof segmentedControlVariants> & {
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    label?: string;
  };

const SegmentedControlRoot = React.forwardRef<HTMLDivElement, SegmentedRootProps>(
  (
    { value, defaultValue, onValueChange, size, fullWidth, label, className, children, ...rest },
    ref,
  ) => {
    const baseId = React.useId();
    const listRef = React.useRef<HTMLDivElement>(null);
    const [uncontrolled, setUncontrolled] = React.useState(defaultValue);
    const [thumb, setThumb] = React.useState<{ x: number; width: number } | null>(null);
    const current = value !== undefined ? value : uncontrolled;

    const setValue = React.useCallback(
      (next: string) => {
        if (value === undefined) setUncontrolled(next);
        onValueChange?.(next);
      },
      [value, onValueChange],
    );

    /* The thumb is positioned from the active item's real box, so it stays
       right when labels are translated or the control is resized. */
    React.useLayoutEffect(() => {
      const list = listRef.current;
      if (!list) return;

      const measure = () => {
        const active = list.querySelector<HTMLElement>('[data-segmented-item][data-state="active"]');
        if (!active) {
          setThumb(null);
          return;
        }
        setThumb({ x: active.offsetLeft, width: active.offsetWidth });
      };

      measure();
      const observer = new ResizeObserver(measure);
      observer.observe(list);
      Array.from(list.querySelectorAll('[data-segmented-item]')).forEach((el) => observer.observe(el));
      return () => observer.disconnect();
    }, [current, children]);

    const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
      const keys = ['ArrowRight', 'ArrowLeft', 'Home', 'End'];
      if (!keys.includes(event.key)) return;

      const items = Array.from(
        event.currentTarget.querySelectorAll<HTMLElement>('[data-segmented-item]:not([disabled])'),
      );
      if (items.length === 0) return;

      const index = items.indexOf(document.activeElement as HTMLElement);
      let next = index;
      if (event.key === 'ArrowRight') next = (index + 1) % items.length;
      if (event.key === 'ArrowLeft') next = (index - 1 + items.length) % items.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = items.length - 1;

      event.preventDefault();
      const target = items[next];
      target?.focus();
      target?.click();
    };

    const ctx = React.useMemo<SegmentedContextValue>(
      () => ({ value: current, setValue, size, fullWidth, baseId }),
      [current, setValue, size, fullWidth, baseId],
    );

    const { root, indicator } = segmentedControlVariants({ size, fullWidth });

    return (
      <SegmentedContext.Provider value={ctx}>
        <div
          ref={(node) => {
            listRef.current = node;
            if (typeof ref === 'function') ref(node);
            else if (ref) ref.current = node;
          }}
          role="radiogroup"
          aria-label={label}
          className={root({ class: className })}
          onKeyDown={handleKeyDown}
          {...rest}
        >
          {thumb ? (
            <span
              aria-hidden="true"
              className={indicator()}
              style={{ transform: `translateX(${thumb.x}px)`, width: thumb.width }}
            />
          ) : null}
          {children}
        </div>
      </SegmentedContext.Provider>
    );
  },
);
SegmentedControlRoot.displayName = 'SegmentedControlRoot';

type SegmentedItemProps = React.ButtonHTMLAttributes<HTMLButtonElement> & { value: string };

const SegmentedControlItem = React.forwardRef<HTMLButtonElement, SegmentedItemProps>(
  ({ value, className, onClick, ...rest }, ref) => {
    const { value: current, setValue, size, fullWidth, baseId } = useSegmented('Item');
    const active = current === value;
    const { item } = segmentedControlVariants({ size, fullWidth });

    return (
      <button
        ref={ref}
        type="button"
        role="radio"
        id={`${baseId}-item-${value}`}
        aria-checked={active}
        tabIndex={active ? 0 : -1}
        data-segmented-item=""
        data-state={active ? 'active' : 'inactive'}
        className={item({ class: className })}
        onClick={(event) => {
          onClick?.(event);
          setValue(value);
        }}
        {...rest}
      />
    );
  },
);
SegmentedControlItem.displayName = 'SegmentedControlItem';

export { SegmentedControlRoot as Root, SegmentedControlItem as Item };
