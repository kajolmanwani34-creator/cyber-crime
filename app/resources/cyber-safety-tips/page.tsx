import type { Metadata } from 'next';
import SafetyTabs from './SafetyTabs';
import * as Page from '@/components/ui/page';
import * as Card from '@/components/ui/card';
import * as Alert from '@/components/ui/alert';
import * as IconTile from '@/components/ui/icon-tile';
import { Icon } from '@/components/ui/icon';
import { glyph } from '@/components/ui/glyph';
import { SAFETY_HANDBOOKS } from '@/data/portal';

export const metadata: Metadata = {
  title: 'Cyber Safety Tips',
  description:
    'Cyber hygiene practices for parents, teenagers and organisations, plus downloadable handbooks.',
};

export default function SafetyTipsPage() {
  return (
    <Page.Root padding="roomy" gap="loose">
      <Page.Header
        size="large"
        eyebrow="Resources"
        title="Cyber safety tips"
        blurb="Cyberspace connects crores of users, and cyber crime grows with it. These are the safe practices that keep your online life secure."
        className="max-w-form"
      />

      <SafetyTabs />

      <section className="flex max-w-form flex-col gap-3.5">
        <h2 className="text-title-h6 text-text-heading-900">Handbooks</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {SAFETY_HANDBOOKS.map((h) => (
            <Card.Root key={h.url} asChild interactive padding="compact">
              <a href={h.url} target="_blank" rel="noopener">
                <Card.Body className="flex-row items-start gap-3.5 p-4.5">
                  <IconTile.Root tone="error" size="small">
                    <Icon d={glyph.file} weight={1.7} />
                  </IconTile.Root>
                  <span className="flex min-w-0 flex-col gap-1">
                    <span className="text-pretty text-label-sm text-text-heading-900">
                      {h.title}
                    </span>
                    <span className="text-paragraph-xs text-text-sub-600">
                      PDF · opens on cybercrime.gov.in
                    </span>
                  </span>
                </Card.Body>
              </a>
            </Card.Root>
          ))}
        </div>
      </section>

      <Alert.Root
        variant="lighter"
        status="information"
        size="large"
        className="max-w-form items-center"
      >
        <Alert.Icon as={Icon} d={glyph.shield} weight={1.9} />
        <Alert.Content className="text-label-md">Be safe, browse safe!</Alert.Content>
      </Alert.Root>
    </Page.Root>
  );
}
