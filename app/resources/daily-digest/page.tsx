import type { Metadata } from 'next';
import DigestBrowser from './DigestBrowser';
import * as Page from '@/components/ui/page';
import * as LinkButton from '@/components/ui/link-button';
import { Icon } from '@/components/ui/icon';
import { glyph } from '@/components/ui/glyph';

export const metadata: Metadata = {
  title: 'Daily Digest',
  description:
    'Daily digests prepared by I4C to make employees and citizens aware of cyber fraud modus operandi.',
};

export default function DailyDigestPage() {
  return (
    <Page.Root>
      <Page.Header
        eyebrow="Resources"
        title="Daily digest"
        blurb="Comprehensive document prepared by the Indian Cybercrime Coordination Centre (I4C) to make employees and citizens aware of cyber fraud modus operandi."
        actions={
          <LinkButton.Root asChild size="small">
            <a
              href="https://cybercrime.gov.in/Webform/daily-digest.aspx"
              target="_blank"
              rel="noopener"
            >
              Open on cybercrime.gov.in
              <LinkButton.Icon as={Icon} d={glyph.arrowUpRight} />
            </a>
          </LinkButton.Root>
        }
      />
      <DigestBrowser />
    </Page.Root>
  );
}
