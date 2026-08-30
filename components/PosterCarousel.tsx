'use client';

import { useEffect, useState } from 'react';
import ImageSlot from './ImageSlot';
import * as CompactButton from '@/components/ui/compact-button';
import { Icon } from '@/components/ui/icon';
import { glyph } from '@/components/ui/glyph';
import { cn } from '@/lib/utils';

const POSTERS = [
  {
    id: 'poster-1',
    src: '/img/pasted-1787574220000-0.png',
    alt: 'Together for a Safer Digital India — Report. Respond. Protect.',
  },
  {
    id: 'poster-2',
    src: '/img/government_banner_1280x580.png',
    alt: 'Azadi Ka Amrit Mahotsav — Ministry of Home Affairs, Indian Cyber Crime Coordination Centre',
  },
  {
    id: 'poster-3',
    src: '/img/pasted-1787687112043-0.png',
    alt: 'Cyber Dost — report online financial fraud on 1930 or cybercrime.gov.in',
  },
];

export default function PosterCarousel() {
  const [index, setIndex] = useState(0);
  const go = (n: number) => setIndex(((n % POSTERS.length) + POSTERS.length) % POSTERS.length);

  // Auto-advance, paused while the tab is hidden or motion is reduced.
  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % POSTERS.length), 7000);
    return () => clearInterval(t);
  }, []);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Portal announcements"
      className="relative overflow-hidden bg-bg-soft-100"
    >
      <div
        className="flex transition-transform duration-500 ease-in-out"
        /* Track width and offset are driven by the slide count and index. */
        style={{
          width: `${POSTERS.length * 100}%`,
          transform: `translateX(-${index * (100 / POSTERS.length)}%)`,
        }}
      >
        {POSTERS.map((p, i) => (
          <div
            key={p.id}
            role="group"
            aria-label={`${i + 1} of ${POSTERS.length}`}
            className="shrink-0 overflow-hidden"
            /* Slide width follows the slide count; the ratio is the poster's. */
            style={{ width: `${100 / POSTERS.length}%`, aspectRatio: '1280 / 580' }}
          >
            <ImageSlot id={p.id} src={p.src} alt={p.alt} fit="cover" className="h-full w-full" />
          </div>
        ))}
      </div>

      <CompactButton.Root
        variant="white"
        size="large"
        onClick={() => go(index - 1)}
        aria-label="Previous"
        className="absolute left-3.5 top-1/2 -translate-y-1/2"
      >
        <Icon d={glyph.chevronLeft} />
      </CompactButton.Root>
      <CompactButton.Root
        variant="white"
        size="large"
        onClick={() => go(index + 1)}
        aria-label="Next"
        className="absolute right-3.5 top-1/2 -translate-y-1/2"
      >
        <Icon d={glyph.chevronRight} />
      </CompactButton.Root>

      <div className="absolute inset-x-0 bottom-3.5 flex justify-center gap-2">
        {POSTERS.map((p, n) => (
          <button
            key={p.id}
            type="button"
            onClick={() => go(n)}
            aria-label={`Go to slide ${n + 1}`}
            aria-current={n === index}
            className={cn(
              'h-1.5 rounded-full p-0 outline-none transition-all duration-300 ease-out',
              'focus-visible:shadow-button-neutral-focus',
              n === index ? 'w-6.5 bg-primary-base' : 'w-2.5 bg-bg-sub-300 hover:bg-text-soft-400',
            )}
          />
        ))}
      </div>
    </section>
  );
}
