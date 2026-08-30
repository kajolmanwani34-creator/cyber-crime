import type { Metadata } from 'next';
import Link from 'next/link';
import ImageSlot from '@/components/ImageSlot';
import * as Alert from '@/components/ui/alert';
import * as Button from '@/components/ui/button';
import * as Card from '@/components/ui/card';
import * as Page from '@/components/ui/page';
import { Icon } from '@/components/ui/icon';
import { glyph } from '@/components/ui/glyph';
import { PLATFORMS } from '@/data/portal';

export const metadata: Metadata = {
  title: 'Report Abuse to Social Media',
  description:
    "Reach each platform's own reporting channel for posts, profiles, pages, groups and messages that violate its content policy.",
};

export default function ReportAbusePage() {
  return (
    <Page.Root>
      <Page.Header
        eyebrow="Report suspect"
        title="Report abuse to social media"
        blurb="Most platforms let you report or flag objectionable content directly. They may act on it under their own content policy. Use the links below to reach each platform's reporting channel."
      />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {PLATFORMS.map((p) => (
          <Card.Root key={p.name} interactive padding="none" asChild>
            <a
              href={p.url}
              target="_blank"
              rel="noopener"
              className="gap-3.5 p-6 no-underline hover:no-underline"
            >
              <ImageSlot
                id={p.slotId}
                shape="rounded"
                radius={10}
                fit="contain"
                placeholder={p.initials}
                alt={p.name}
                className="size-14 shrink-0"
              />
              <span className="flex flex-1 flex-col gap-1.5">
                <span className="text-title-h6 text-text-heading-900">{p.name}</span>
                <span className="text-pretty text-paragraph-sm text-text-sub-600">{p.body}</span>
              </span>
              <span className="flex items-center gap-1.5 pt-1.5 text-label-sm text-primary-base">
                Open reporting page
                <Icon d={glyph.arrowUpRight} size={12} weight={2.3} />
              </span>
            </a>
          </Card.Root>
        ))}
      </div>

      <Alert.Root status="error" variant="lighter" size="large">
        <Alert.Icon as={Icon} d={glyph.warning} />
        <Alert.Content>
          <span className="text-pretty">
            Platform reporting does not replace a police complaint. If a crime has been committed,
            also file a complaint on this portal or call 1930.
          </span>
        </Alert.Content>
        <Alert.Action>
          <Button.Root asChild variant="error" mode="filled" size="small">
            <Link href="/report-crime" className="no-underline hover:no-underline">
              File a complaint
            </Link>
          </Button.Root>
        </Alert.Action>
      </Alert.Root>
    </Page.Root>
  );
}
