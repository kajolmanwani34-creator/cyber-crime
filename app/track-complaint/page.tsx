import type { Metadata } from 'next';
import TrackForm from './TrackForm';
import * as Badge from '@/components/ui/badge';
import * as Card from '@/components/ui/card';
import * as IconTile from '@/components/ui/icon-tile';
import * as ListRow from '@/components/ui/list-row';
import * as Page from '@/components/ui/page';
import { Icon } from '@/components/ui/icon';
import { glyph } from '@/components/ui/glyph';
import { TRACK_STAGES, TRACK_NEEDS } from '@/data/portal';

export const metadata: Metadata = {
  title: 'Track Complaint',
  description:
    'Check the status of a cyber crime complaint using the acknowledgement number issued when it was filed.',
};

export default function TrackComplaintPage() {
  return (
    <Page.Root width="page" padding="roomy" gap="loose">
      <Page.Header
        eyebrow="Track complaint"
        title="Check the status of your complaint"
        blurb="Enter the acknowledgement number issued when you filed. Updates are also sent by SMS as the case moves between officers."
      />

      {/* The form leads; the context that used to sit orphaned below it now
          runs alongside, so the page reads as one thing. */}
      <div className="grid items-start gap-5 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <TrackForm />
        </div>

        <aside className="flex flex-col gap-5 lg:col-span-5">
          <Card.Root padding="none">
            <div className="px-6 pt-6 pb-2">
              <h2 className="text-label-md text-text-heading-900">What happens after you file</h2>
            </div>
            <Card.Body className="p-0 pb-3">
              {TRACK_STAGES.map((s) => (
                <ListRow.Root key={s.n} size="compact" className="px-6">
                  <ListRow.Leading>
                    <IconTile.Root size="xsmall" tone={s.tone} className="text-label-xs">
                      {s.n}
                    </IconTile.Root>
                  </ListRow.Leading>
                  <ListRow.Body>
                    <ListRow.Title>{s.title}</ListRow.Title>
                    <ListRow.Description>{s.sub}</ListRow.Description>
                  </ListRow.Body>
                  <ListRow.Trailing>
                    <Badge.Root variant="lighter" color={s.tone} size="small">
                      {s.pill}
                    </Badge.Root>
                  </ListRow.Trailing>
                </ListRow.Root>
              ))}
            </Card.Body>
          </Card.Root>

          <Card.Root variant="tinted" padding="default">
            <Card.Body className="gap-3">
              <h2 className="text-label-md text-text-heading-900">What you need</h2>
              <ul className="flex flex-col gap-3">
                {TRACK_NEEDS.map((n) => (
                  <li
                    key={n}
                    className="flex gap-2.5 text-pretty text-paragraph-sm text-text-label-800"
                  >
                    <Icon
                      d={glyph.check}
                      size={16}
                      weight={2.4}
                      className="mt-0.5 shrink-0 text-primary-base"
                    />
                    {n}
                  </li>
                ))}
              </ul>
            </Card.Body>
          </Card.Root>
        </aside>
      </div>
    </Page.Root>
  );
}
