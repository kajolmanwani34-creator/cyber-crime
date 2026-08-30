import type { Metadata } from 'next';
import Link from 'next/link';
import * as Button from '@/components/ui/button';
import * as Card from '@/components/ui/card';
import * as ListRow from '@/components/ui/list-row';
import * as Page from '@/components/ui/page';
import { VOLUNTEER_TERMS } from '@/data/portal';

export const metadata: Metadata = {
  title: 'Volunteer Terms & Conditions',
  description: 'Cyber Crime Volunteers Program — conditions of participation.',
};

export default function VolunteerTermsPage() {
  return (
    <Page.Root>
      <Page.Header
        eyebrow="Cyber volunteer"
        title="Terms & conditions"
        blurb="Cyber Crime Volunteers Program — conditions of participation."
        size="small"
      />

      <Card.Root className="max-w-4xl">
        <Card.Body className="p-0 py-1.5">
          {VOLUNTEER_TERMS.map((t) => (
            <ListRow.Root key={t} className="items-start">
              <ListRow.Leading className="mt-2">
                <span aria-hidden="true" className="size-1.5 rounded-4 bg-primary-base" />
              </ListRow.Leading>
              <ListRow.Body>
                <span className="text-pretty text-paragraph-sm text-text-sub-600">{t}</span>
              </ListRow.Body>
            </ListRow.Root>
          ))}
        </Card.Body>
        <Card.Footer className="flex-wrap justify-between gap-3">
          <span className="text-paragraph-xs text-text-sub-600">
            Breach of any condition results in de-registration and possible legal action.
          </span>
          <Button.Root asChild variant="primary" mode="filled" size="medium">
            <Link href="/cyber-volunteer/register">Accept &amp; register</Link>
          </Button.Root>
        </Card.Footer>
      </Card.Root>
    </Page.Root>
  );
}
