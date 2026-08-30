import type { Metadata } from 'next';
import * as Page from '@/components/ui/page';
import * as Card from '@/components/ui/card';
import * as ListRow from '@/components/ui/list-row';
import * as Alert from '@/components/ui/alert';
import { Icon } from '@/components/ui/icon';
import { glyph } from '@/components/ui/glyph';
import { AWARENESS_DOCS, AWARENESS_IMAGES } from '@/data/portal';

export const metadata: Metadata = {
  title: 'Cyber Awareness',
  description:
    'Awareness booklets, brochures and creatives published by the Indian Cyber Crime Coordination Centre.',
};

export default function AwarenessPage() {
  return (
    <Page.Root>
      <Page.Header
        eyebrow="Resources"
        title="Cyber awareness"
        blurb="Cyber awareness is an ongoing process of educating employees and citizens about the threats that lurk in cyberspace and how to act responsibly."
      />

      <Card.Root padding="none" className="max-w-form">
        {AWARENESS_DOCS.map((d) => (
          <ListRow.Root key={d.url} className="items-start">
            <ListRow.Leading className="mt-0.5 text-primary-base">
              <Icon d={glyph.documentPlain} weight={1.8} />
            </ListRow.Leading>
            <ListRow.Body>
              <a
                href={d.url}
                target="_blank"
                rel="noopener"
                className="text-pretty text-label-sm text-primary-base transition duration-200 ease-out hover:text-primary-dark hover:underline"
              >
                {d.title}
              </a>
              {d.note ? (
                <Alert.Root variant="lighter" status="information" size="small" className="mt-1.5">
                  <Alert.Content>{d.note}</Alert.Content>
                </Alert.Root>
              ) : null}
            </ListRow.Body>
          </ListRow.Root>
        ))}
      </Card.Root>

      <section className="flex flex-col gap-3.5">
        <h2 className="text-label-md text-text-heading-900">Awareness gallery</h2>
        <div className="grid max-w-page grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-5">
          {AWARENESS_IMAGES.map((src, i) => (
            <div
              key={src}
              className="relative aspect-square overflow-hidden rounded-10 bg-bg-soft-200 ring-1 ring-inset ring-stroke-soft-200"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={src}
                alt={`Cyber awareness creative ${i + 1}`}
                loading="lazy"
                className="block size-full object-cover"
              />
            </div>
          ))}
        </div>
      </section>
    </Page.Root>
  );
}
