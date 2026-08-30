import type { Metadata } from 'next';
import * as Page from '@/components/ui/page';
import * as Card from '@/components/ui/card';
import * as IconTile from '@/components/ui/icon-tile';
import * as LinkButton from '@/components/ui/link-button';
import { Icon } from '@/components/ui/icon';
import { glyph } from '@/components/ui/glyph';
import { TRAININGS } from '@/data/portal';

export const metadata: Metadata = {
  title: 'Training Resources',
  description: 'Cyber crime investigation and information-security training portals.',
};

export default function TrainingPage() {
  return (
    <Page.Root>
      <Page.Header
        eyebrow="Resources"
        title="Training resources"
        actions={
          <LinkButton.Root asChild size="small">
            <a
              href="https://cybercrime.gov.in/Webform/training-resource.aspx"
              target="_blank"
              rel="noopener"
            >
              Open on cybercrime.gov.in
              <LinkButton.Icon as={Icon} d={glyph.arrowUpRight} />
            </a>
          </LinkButton.Root>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {TRAININGS.map((t) => (
          <Card.Root key={t.url} asChild interactive padding="compact">
            <a href={t.url} target="_blank" rel="noopener">
              <Card.Body className="flex-row items-start gap-3.5 p-5.5">
                <IconTile.Root tone="primary" size="medium">
                  <Icon d={glyph.books} weight={1.6} />
                </IconTile.Root>
                <span className="flex min-w-0 flex-1 flex-col gap-2">
                  <span className="text-pretty text-label-md text-text-heading-900">{t.title}</span>
                  <span className="flex items-center gap-1.5 text-label-sm text-primary-base">
                    Open resource
                    <Icon d={glyph.arrowUpRight} size={12} weight={2.2} />
                  </span>
                </span>
              </Card.Body>
            </a>
          </Card.Root>
        ))}
      </div>
    </Page.Root>
  );
}
