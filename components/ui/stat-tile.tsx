// NCRP Stat Tile — the headline figure: a tinted icon tile, a large tabular
// value, the label under it and a quieter note. Values are strings like
// "4,168", "31%", "₹742 Cr" or "6.4 hrs", so the number never reflows when
// a figure changes width.

import * as React from 'react';
import * as IconTile from './icon-tile';
import { tv, type VariantProps } from '@/lib/utils';

export const statTileVariants = tv({
  slots: {
    root: [
      'flex min-w-0 flex-col gap-4 rounded-12 bg-bg-white-0 p-7',
      'ring-1 ring-inset ring-stroke-soft-200 shadow-regular-xs',
    ],
    content: 'flex min-w-0 flex-col gap-1',
    value: 'text-title-h4 tabular-nums text-text-strong-950',
    label: 'text-paragraph-xs text-text-sub-600 text-pretty',
    note: 'text-label-2xs text-text-soft-400',
  },
  variants: {
    tone: {
      primary: {},
      error: {},
      neutral: {},
      success: {},
      warning: {},
      feature: {},
      information: {},
    },
    size: {
      // The four-across dashboard row.
      default: {},
      // Tighter, for a tile sitting inside another panel.
      compact: { root: 'gap-3 p-5', value: 'text-title-h5' },
    },
  },
  defaultVariants: {
    tone: 'primary',
    size: 'default',
  },
});

type StatTileRootProps = Omit<React.HTMLAttributes<HTMLDivElement>, 'children'> &
  VariantProps<typeof statTileVariants> & {
    /** The figure itself — always a formatted string. */
    value: React.ReactNode;
    /** What the figure counts. */
    label: React.ReactNode;
    /** The quiet line beneath: a period, a comparison, a caveat. */
    note?: React.ReactNode;
    /** A bare SVG glyph; the tile colours it from `tone`. */
    icon?: React.ReactNode;
  };

const StatTileRoot = React.forwardRef<HTMLDivElement, StatTileRootProps>(
  ({ value, label: labelText, note: noteText, icon, tone, size, className, ...rest }, ref) => {
    const { root, content, value: valueSlot, label, note } = statTileVariants({ tone, size });

    return (
      <div ref={ref} className={root({ class: className })} {...rest}>
        {icon ? (
          <IconTile.Root tone={tone} size={size === 'compact' ? 'small' : 'medium'}>
            {icon}
          </IconTile.Root>
        ) : null}
        <div className={content()}>
          <span className={valueSlot()}>{value}</span>
          <span className={label()}>{labelText}</span>
          {noteText ? <span className={note()}>{noteText}</span> : null}
        </div>
      </div>
    );
  },
);
StatTileRoot.displayName = 'StatTileRoot';

export { StatTileRoot as Root };
