import Link from 'next/link';
import ImageSlot from './ImageSlot';
import * as Page from './ui/page';
import * as Tabs from './ui/tabs';
import * as Card from './ui/card';
import * as ListRow from './ui/list-row';
import * as IconTile from './ui/icon-tile';
import { Icon } from './ui/icon';
import { glyph } from './ui/glyph';
import {
  GALLERY_TABS,
  GALLERY_META,
  PHOTOS,
  VIDEOS,
  JINGLES,
  type GalleryKind,
} from '@/data/gallery';

export default function Gallery({ kind }: { kind: GalleryKind }) {
  const meta = GALLERY_META[kind];

  return (
    <Page.Root>
      <Page.Header eyebrow="Media gallery" title={meta.title} blurb={meta.subtitle} />

      <Tabs.Root mode="links" value={kind}>
        <Tabs.List label="Media gallery sections">
          {GALLERY_TABS.map((t) => (
            <Tabs.Trigger key={t.key} value={t.key} asChild>
              <Link href={t.href}>{t.label}</Link>
            </Tabs.Trigger>
          ))}
        </Tabs.List>
      </Tabs.Root>

      {kind === 'radio-jingles' ? (
        <Card.Root padding="none" className="max-w-3xl">
          {JINGLES.map((j) => (
            <ListRow.Root key={j.title}>
              <ListRow.Leading>
                <IconTile.Root tone="primary" size="small">
                  <Icon d={glyph.play} size={14} solid />
                </IconTile.Root>
              </ListRow.Leading>
              <ListRow.Body>
                <ListRow.Title className="text-label-md text-text-heading-900">
                  {j.title}
                </ListRow.Title>
                <ListRow.Description>{j.meta}</ListRow.Description>
              </ListRow.Body>
              <ListRow.Trailing className="font-mono">{j.length}</ListRow.Trailing>
            </ListRow.Root>
          ))}
        </Card.Root>
      ) : (
        <div className="grid max-w-page gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {(kind === 'photos' ? PHOTOS : VIDEOS).map((it) => {
            const photo = 'src' in it ? it : null;
            return (
              <Card.Root key={it.slotId} asChild padding="none">
                <article>
                  <Card.Media ratio="photo" className="bg-bg-soft-200">
                    {photo ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={photo.src}
                        alt={it.title}
                        loading="lazy"
                        className="block size-full object-cover"
                      />
                    ) : (
                      <ImageSlot
                        id={it.slotId}
                        fit="cover"
                        placeholder="Video thumbnail"
                        alt={it.title}
                        className="size-full"
                      />
                    )}
                    {kind === 'videos' ? (
                      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                        <span className="flex size-10 items-center justify-center rounded-8 bg-static-black/55 text-static-white">
                          <Icon d={glyph.play} size={14} solid />
                        </span>
                      </div>
                    ) : null}
                  </Card.Media>
                  <Card.Body className="gap-1 px-4 pb-4 pt-3.5">
                    <span className="text-pretty text-label-sm text-text-heading-900">
                      {it.title}
                    </span>
                    <span className="text-paragraph-xs text-text-sub-600">
                      {'meta' in it ? it.meta : ''}
                    </span>
                  </Card.Body>
                </article>
              </Card.Root>
            );
          })}
        </div>
      )}
    </Page.Root>
  );
}
