// NCRP Empty State — three lists filter to nothing today and say nothing:
// the digest search, the contact directory filter, the select's options.
// An icon, a title, an optional line of help and an optional way out.
// Announced politely, because the list usually empties while you are typing.

import * as React from 'react';
import * as IconTile from './icon-tile';
import { tv, type VariantProps } from '@/lib/utils';

export const emptyStateVariants = tv({
  slots: {
    root: 'flex w-full min-w-0 flex-col items-center justify-center text-center',
    title: 'text-label-md text-text-strong-950 text-pretty',
    description: 'max-w-prose text-paragraph-sm text-text-sub-600 text-pretty',
    action: 'flex items-center justify-center gap-3',
  },
  variants: {
    size: {
      small: { root: 'gap-2 px-4 py-8', title: 'text-label-sm', description: 'text-paragraph-xs' },
      default: { root: 'gap-3 px-6 py-14' },
    },
  },
  defaultVariants: {
    size: 'default',
  },
});

type EmptyStateRootProps = Omit<React.HTMLAttributes<HTMLDivElement>, 'children' | 'title'> &
  VariantProps<typeof emptyStateVariants> & {
    /** A bare SVG glyph; the tile behind it supplies the colour. */
    icon?: React.ReactNode;
    title: React.ReactNode;
    description?: React.ReactNode;
    /** Usually a single button: clear the filter, reset the search. */
    action?: React.ReactNode;
  };

const EmptyStateRoot = React.forwardRef<HTMLDivElement, EmptyStateRootProps>(
  ({ icon, title: titleText, description: descriptionText, action: actionNode, size, className, ...rest }, ref) => {
    const { root, title, description, action } = emptyStateVariants({ size });

    return (
      <div ref={ref} role="status" className={root({ class: className })} {...rest}>
        {icon ? (
          <IconTile.Root
            tone="neutral"
            shape="circle"
            size={size === 'small' ? 'medium' : 'large'}
            className="mb-1"
          >
            {icon}
          </IconTile.Root>
        ) : null}
        <span className={title()}>{titleText}</span>
        {descriptionText ? <span className={description()}>{descriptionText}</span> : null}
        {actionNode ? <div className={action()}>{actionNode}</div> : null}
      </div>
    );
  },
);
EmptyStateRoot.displayName = 'EmptyStateRoot';

export { EmptyStateRoot as Root };
