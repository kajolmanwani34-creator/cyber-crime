// NCRP Breadcrumb — "Home › Resources › Citizen manual". A nav landmark with
// an ordered list; the last crumb is `aria-current="page"` and stops being a
// link, and the separators are hidden from assistive tech.

import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { tv, type VariantProps } from '@/lib/utils';

export const breadcrumbVariants = tv({
  slots: {
    root: 'w-full',
    list: 'flex flex-wrap items-center gap-x-1.5 gap-y-1',
    item: [
      'inline-flex shrink-0 items-center rounded-6 px-1 py-0.5 text-label-xs',
      'outline-none transition duration-200 ease-out',
      'text-text-sub-600',
      'hover:bg-bg-weak-50 hover:text-text-strong-950',
      'focus-visible:shadow-button-neutral-focus',
    ],
    separator: 'shrink-0 text-text-soft-400',
  },
  variants: {
    active: {
      true: { item: 'pointer-events-none text-text-strong-950' },
    },
  },
});

type BreadcrumbRootProps = React.HTMLAttributes<HTMLElement> & { label?: string };

const BreadcrumbRoot = React.forwardRef<HTMLElement, BreadcrumbRootProps>(
  ({ label = 'Breadcrumb', className, children, ...rest }, ref) => {
    const { root, list } = breadcrumbVariants();
    return (
      <nav ref={ref} aria-label={label} className={root({ class: className })} {...rest}>
        <ol className={list()}>{children}</ol>
      </nav>
    );
  },
);
BreadcrumbRoot.displayName = 'BreadcrumbRoot';

type BreadcrumbItemProps = React.LiHTMLAttributes<HTMLLIElement> &
  VariantProps<typeof breadcrumbVariants> & {
    /** Render the crumb as the child element — a Next `<Link>`, usually. */
    asChild?: boolean;
  };

const BreadcrumbItem = React.forwardRef<HTMLLIElement, BreadcrumbItemProps>(
  ({ active, asChild, className, children, ...rest }, ref) => {
    const { item } = breadcrumbVariants({ active });
    const Component = asChild ? Slot : 'span';
    return (
      <li ref={ref} className="inline-flex items-center" {...rest}>
        <Component
          aria-current={active ? 'page' : undefined}
          className={item({ class: className })}
        >
          {children}
        </Component>
      </li>
    );
  },
);
BreadcrumbItem.displayName = 'BreadcrumbItem';

const BreadcrumbSeparator = React.forwardRef<HTMLLIElement, React.LiHTMLAttributes<HTMLLIElement>>(
  ({ className, children, ...rest }, ref) => {
    const { separator } = breadcrumbVariants();
    return (
      <li
        aria-hidden="true"
        ref={ref}
        className={separator({ class: className })}
        {...rest}
      >
        {children ?? (
          <svg
            viewBox="0 0 24 24"
            width={12}
            height={12}
            fill="none"
            stroke="currentColor"
            strokeWidth={2.4}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M9 5l7 7-7 7" />
          </svg>
        )}
      </li>
    );
  },
);
BreadcrumbSeparator.displayName = 'BreadcrumbSeparator';

export {
  BreadcrumbRoot as Root,
  BreadcrumbItem as Item,
  BreadcrumbSeparator as Separator,
};
