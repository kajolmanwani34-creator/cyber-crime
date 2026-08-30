// NCRP Select — the system version of the portal's hand-rolled dropdown.
// Same contract as before (value / options / searchable, outside-click and
// Escape to close, listbox semantics), but the trigger now answers to hover
// and focus, the filter box has a focus ring, and an empty filter says so.

'use client';

import * as React from 'react';
import { tv, type VariantProps } from '@/lib/utils';

export const selectVariants = tv({
  slots: {
    root: 'relative w-full',
    trigger: [
      'flex w-full items-center gap-2.5 bg-bg-white-0 text-left',
      'ring-1 ring-inset ring-stroke-soft-200',
      'outline-none transition duration-200 ease-out',
      'hover:ring-stroke-sub-300',
      'focus-visible:ring-primary-base focus-visible:shadow-field-focus',
      'disabled:pointer-events-none disabled:bg-bg-weak-50 disabled:text-text-disabled-300',
    ],
    icon: 'shrink-0 text-text-soft-400 transition duration-200 ease-out',
    value: 'min-w-0 flex-1 truncate text-text-strong-950',
    placeholder: 'min-w-0 flex-1 truncate text-text-soft-400',
    chevron: 'ml-auto size-4 shrink-0 text-text-soft-400 transition duration-200 ease-out',
    menu: [
      'thin-scroll absolute inset-x-0 z-50 mt-1.5 flex flex-col gap-0.5 overflow-y-auto p-1.5',
      'rounded-10 bg-bg-white-0 ring-1 ring-inset ring-stroke-soft-200 shadow-overlay',
    ],
    search: [
      'mb-1 h-9 w-full shrink-0 rounded-8 bg-bg-white-0 px-2.5 text-paragraph-sm text-text-strong-950',
      'ring-1 ring-inset ring-stroke-soft-200',
      'outline-none placeholder:text-text-soft-400',
      'transition duration-200 ease-out',
      'hover:ring-stroke-sub-300',
      'focus-visible:ring-primary-base focus-visible:shadow-field-focus',
    ],
    option: [
      'flex w-full items-center gap-2 rounded-8 px-2.5 py-2 text-left text-paragraph-sm text-text-sub-600',
      'outline-none transition duration-200 ease-out',
      'hover:bg-bg-weak-50 hover:text-text-strong-950',
      'focus-visible:bg-bg-weak-50 focus-visible:text-text-strong-950',
      'aria-selected:bg-primary-50 aria-selected:text-primary-base',
    ],
    tick: 'ml-auto size-4 shrink-0 opacity-0 transition duration-200 ease-out',
    empty: 'px-2.5 py-3 text-center text-paragraph-xs text-text-soft-400',
  },
  variants: {
    size: {
      medium: {
        trigger: 'h-10 rounded-10 px-3 text-paragraph-sm',
        icon: 'size-5',
      },
      small: {
        trigger: 'h-9 rounded-8 px-2.5 text-paragraph-sm',
        icon: 'size-4',
      },
    },
    hasError: {
      true: {
        trigger: [
          'ring-error-base',
          'hover:ring-error-base',
          'focus-visible:ring-error-base focus-visible:shadow-button-error-focus',
        ],
      },
      false: {},
    },
    open: {
      true: {
        trigger: 'ring-primary-base shadow-field-focus',
        chevron: 'rotate-180 text-text-sub-600',
      },
      false: {},
    },
  },
  defaultVariants: {
    size: 'medium',
    hasError: false,
    open: false,
  },
});

type SelectSharedProps = Omit<VariantProps<typeof selectVariants>, 'open'>;

type SelectRootProps = SelectSharedProps & {
  value: string | null;
  onChange: (value: string) => void;
  options: string[];
  placeholder: string;
  /** Accessible name for the trigger when no visible label points at it. */
  label?: string;
  /** Adds a filter box above the list — used for the 36-entry state list. */
  searchable?: boolean;
  maxHeight?: number;
  disabled?: boolean;
  /** Leading glyph in the trigger — the contact directory's map pin. */
  icon?: React.ReactNode;
  className?: string;
  id?: string;
};

const SelectRoot = React.forwardRef<HTMLDivElement, SelectRootProps>(
  (
    {
      value,
      onChange,
      options,
      placeholder,
      label,
      searchable = false,
      maxHeight = 240,
      disabled = false,
      icon,
      size,
      hasError,
      className,
      id,
    },
    ref,
  ) => {
    const [open, setOpen] = React.useState(false);
    const [query, setQuery] = React.useState('');
    const innerRef = React.useRef<HTMLDivElement>(null);
    React.useImperativeHandle(ref, () => innerRef.current as HTMLDivElement);

    React.useEffect(() => {
      function onDown(event: MouseEvent) {
        if (!innerRef.current?.contains(event.target as Node)) setOpen(false);
      }
      function onKey(event: KeyboardEvent) {
        if (event.key === 'Escape') setOpen(false);
      }
      document.addEventListener('mousedown', onDown);
      document.addEventListener('keydown', onKey);
      return () => {
        document.removeEventListener('mousedown', onDown);
        document.removeEventListener('keydown', onKey);
      };
    }, []);

    const styles = selectVariants({ size, hasError, open });
    const shown = searchable
      ? options.filter((o) => o.toLowerCase().includes(query.trim().toLowerCase()))
      : options;

    return (
      <div ref={innerRef} className={styles.root({ class: className })}>
        <button
          type="button"
          id={id}
          disabled={disabled}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-label={label}
          onClick={() => {
            setOpen((v) => !v);
            setQuery('');
          }}
          className={styles.trigger()}
        >
          {icon ? <span className={styles.icon()}>{icon}</span> : null}
          <span className={value ? styles.value() : styles.placeholder()}>
            {value ?? placeholder}
          </span>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className={styles.chevron()}
          >
            <path
              d="M6 9l6 6 6-6"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        {open ? (
          <div
            role="listbox"
            aria-label={label}
            style={{ maxHeight }}
            className={styles.menu()}
          >
            {searchable ? (
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search"
                aria-label="Filter options"
                className={styles.search()}
              />
            ) : null}

            {shown.length === 0 ? (
              <div className={styles.empty()}>No matches</div>
            ) : (
              shown.map((option) => {
                const selected = option === value;
                return (
                  <button
                    key={option}
                    type="button"
                    role="option"
                    aria-selected={selected}
                    onClick={() => {
                      onChange(option);
                      setOpen(false);
                    }}
                    className={styles.option()}
                  >
                    <span className="min-w-0 flex-1 text-pretty">{option}</span>
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                      className={styles.tick({
                        class: selected ? 'opacity-100' : undefined,
                      })}
                    >
                      <path
                        d="M20 6L9 17l-5-5"
                        stroke="currentColor"
                        strokeWidth="2.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                );
              })
            )}
          </div>
        ) : null}
      </div>
    );
  },
);
SelectRoot.displayName = 'SelectRoot';

export { SelectRoot as Root };
