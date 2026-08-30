import type { Metadata } from 'next';
import Link from 'next/link';
import * as Button from '@/components/ui/button';
import * as Card from '@/components/ui/card';
import * as IconTile from '@/components/ui/icon-tile';
import * as Page from '@/components/ui/page';
import { Icon } from '@/components/ui/icon';
import { VOL_SECTIONS } from '@/data/portal';

export const metadata: Metadata = {
  title: 'Cyber Volunteer Concept',
  description:
    'The Cyber Crime Volunteers Program brings citizens together to help identify and report unlawful online content.',
};

export default function VolunteerConceptPage() {
  return (
    <Page.Root gap="loose">
      <Page.Header
        eyebrow="Cyber volunteer"
        title="Cyber Crime Volunteers Program"
        size="display"
        align="center"
        className="pt-8"
        actions={
          <>
            <Button.Root asChild variant="primary" mode="filled" size="large">
              <Link href="/cyber-volunteer/register">Register as a volunteer</Link>
            </Button.Root>
            <Button.Root asChild variant="neutral" mode="stroke" size="large">
              <Link href="/cyber-volunteer/terms">Read the terms</Link>
            </Button.Root>
          </>
        }
      />

      <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-5">
        {VOL_SECTIONS.map((v) => (
          <Card.Root key={v.n} padding="roomy">
            <Card.Body className="gap-3.5">
              <IconTile.Root size="large" tone={v.tone}>
                <Icon d={v.glyph} size={22} weight={1.6} />
              </IconTile.Root>
              <span className="text-pretty text-paragraph-md text-text-sub-600">{v.body}</span>
            </Card.Body>
          </Card.Root>
        ))}
      </div>
    </Page.Root>
  );
}
