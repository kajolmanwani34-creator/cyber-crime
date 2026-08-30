// NCRP Icon — one stroke-icon primitive and the portal's glyph set.
// Every glyph is drawn on a 24-box and inherits `currentColor`, so an icon
// takes the colour of whatever it sits inside. Icon strokes follow the design
// system: 1.8 decorative, 2 default UI, 2.6 confirm.
//
// This is a client module so that `as={Icon}` may be passed from a server
// component — React allows a client reference to cross the boundary, but not
// a plain function.

'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';
import { glyph, type GlyphName } from './glyph';

export type IconProps = Omit<React.SVGProps<SVGSVGElement>, 'children'> & {
  /** Path data — pass a member of `glyph`, or your own 24-box path. */
  d: string;
  /** Rendered box in px. */
  size?: number;
  /** 1.8 decorative · 2 default · 2.6 confirm. */
  weight?: number;
  /** Fill the path instead of stroking it (solid glyphs like play/caret). */
  solid?: boolean;
  /** Accessible name. Omit to leave the icon decorative. */
  title?: string;
};

export function Icon({
  d,
  size = 16,
  weight = 2,
  solid = false,
  title,
  className,
  ...rest
}: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={solid ? 'currentColor' : 'none'}
      stroke={solid ? 'none' : 'currentColor'}
      strokeWidth={solid ? undefined : weight}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn('shrink-0', className)}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      {...rest}
    >
      {title ? <title>{title}</title> : null}
      <path d={d} />
    </svg>
  );
}

/* Re-exported so client components can keep a single import. Server components
   must import the glyphs from '@/components/ui/glyph' directly. */
export { glyph };
export type { GlyphName };
