import type { Metadata } from 'next';
import * as Page from '@/components/ui/page';
import * as Card from '@/components/ui/card';
import * as ListRow from '@/components/ui/list-row';
import * as Badge from '@/components/ui/badge';
import { Icon } from '@/components/ui/icon';
import { glyph } from '@/components/ui/glyph';
import { MANUALS } from '@/data/portal';

export const metadata: Metadata = {
  title: 'Citizen Manual',
  description:
    'Documents describing the functionalities and workflow provided to citizens on the cybercrime portal for reporting cybercrimes.',
};

export default function CitizenManualPage() {
  return (
    <Page.Root>
      <Page.Header
        eyebrow="Resources"
        title="Citizen manual"
        blurb="Documents describing the functionalities and workflow provided to citizens on the cybercrime portal for reporting cybercrimes."
      />

      <Card.Root padding="none" className="max-w-form">
        {MANUALS.map((m) => (
          <ListRow.Root key={m.url} asChild interactive>
            <a href={m.url} target="_blank" rel="noopener" className="flex-wrap">
              <ListRow.Body className="flex-row flex-wrap items-center gap-x-3 gap-y-1.5">
                <span className="text-pretty text-label-sm text-primary-strip">{m.title}</span>
                {m.isNew ? (
                  <Badge.Root variant="lighter" color="error" size="small">
                    New
                  </Badge.Root>
                ) : null}
              </ListRow.Body>
              <ListRow.Trailing className="gap-1.5 text-label-xs text-primary-strip">
                View manual
                <Icon d={glyph.arrowRightLong} size={14} />
              </ListRow.Trailing>
            </a>
          </ListRow.Root>
        ))}
      </Card.Root>

      <p className="max-w-2xl text-paragraph-xs text-text-sub-600">
        Manuals are PDFs served by cybercrime.gov.in and open in a new tab.
      </p>
    </Page.Root>
  );
}
