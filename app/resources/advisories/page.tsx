import type { Metadata } from 'next';
import ImageSlot from '@/components/ImageSlot';
import * as Page from '@/components/ui/page';
import * as Card from '@/components/ui/card';
import * as LinkButton from '@/components/ui/link-button';
import { Icon } from '@/components/ui/icon';
import { glyph } from '@/components/ui/glyph';
import { ADVISORIES } from '@/data/portal';

export const metadata: Metadata = {
  title: 'Advisories',
  description:
    'Threat advisories issued by the National Cybercrime Threat Analytics Unit, Indian Cyber Crime Coordination Centre.',
};

const ADVISORY_URL = 'https://cybercrime.gov.in/Webform/Advisory.aspx';

export default function AdvisoriesPage() {
  return (
    <Page.Root>
      <Page.Header
        eyebrow="Resources"
        title="Advisories"
        blurb="Threat advisories issued by the National Cybercrime Threat Analytics Unit, I4C."
        actions={
          <LinkButton.Root asChild size="small">
            <a href={ADVISORY_URL} target="_blank" rel="noopener">
              Open on cybercrime.gov.in
              <LinkButton.Icon as={Icon} d={glyph.arrowUpRight} />
            </a>
          </LinkButton.Root>
        }
      />

      <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {ADVISORIES.map((a) => (
          <Card.Root key={a.slotId} asChild>
            <article>
              <Card.Media ratio="wide">
                <ImageSlot
                  id={a.slotId}
                  fit="cover"
                  placeholder="Advisory cover"
                  alt=""
                  className="size-full"
                />
              </Card.Media>
              <Card.Body className="gap-2.5">
                <span className="text-subheading-xs uppercase text-text-sub-600">{a.date}</span>
                <h2 className="text-pretty text-title-h6 text-text-heading-900">{a.title}</h2>
                <p className="line-clamp-3 text-pretty text-paragraph-sm text-text-sub-600">
                  {a.body}
                </p>
                <div className="mt-auto pt-5">
                  <LinkButton.Root asChild>
                    <a href={ADVISORY_URL} target="_blank" rel="noopener">
                      Read advisory
                      <LinkButton.Icon as={Icon} d={glyph.chevronRight} weight={2.4} />
                    </a>
                  </LinkButton.Root>
                </div>
              </Card.Body>
            </article>
          </Card.Root>
        ))}
      </div>
    </Page.Root>
  );
}
