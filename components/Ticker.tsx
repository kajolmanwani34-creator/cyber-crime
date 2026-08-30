'use client';

import Link from 'next/link';
import { useState } from 'react';
import * as CompactButton from '@/components/ui/compact-button';
import { Icon } from '@/components/ui/icon';
import { glyph } from '@/components/ui/glyph';
import { TICKER } from '@/data/nav';

export default function Ticker() {
  const [paused, setPaused] = useState(false);

  const run = (key: string) => (
    <div key={key} className="flex items-center gap-10 px-10">
      {TICKER.map((t) => (
        <Link
          key={t.label}
          href={t.href}
          className="group whitespace-nowrap rounded-4 text-paragraph-sm no-underline! outline-none focus-visible:shadow-button-neutral-focus"
        >
          <span className="text-text-strong-950 transition duration-200 ease-out group-hover:text-primary-base">
            {t.label}
          </span>
        </Link>
      ))}
    </div>
  );

  return (
    <div
      aria-label="What's new"
      className="flex h-12 items-center overflow-hidden border-y border-stroke-soft-200 bg-bg-soft-100"
    >
      <div className="flex h-12 shrink-0 items-center gap-2 px-4.5">
        <span className="size-1.5 rounded-4 bg-error-base" />
        <span className="text-subheading-xs uppercase text-error-base">What&apos;s New</span>
      </div>

      <div className="flex-1 overflow-hidden">
        <div
          data-ticker-track=""
          data-paused={paused ? '1' : '0'}
          className="flex w-max"
        >
          {run('a')}
          {run('b')}
        </div>
      </div>

      <CompactButton.Root
        variant="stroke"
        size="small"
        onClick={() => setPaused((p) => !p)}
        title="Pause or resume the ticker"
        aria-label={paused ? 'Resume the ticker' : 'Pause the ticker'}
        className="mr-3.5"
      >
        <Icon d={paused ? glyph.play : glyph.pause} size={12} solid />
      </CompactButton.Root>
    </div>
  );
}
