import type { Metadata } from 'next';
import FaqList from './FaqList';
import * as Page from '@/components/ui/page';
import * as LinkButton from '@/components/ui/link-button';
import { Icon } from '@/components/ui/icon';
import { glyph } from '@/components/ui/glyph';

export const metadata: Metadata = {
  title: 'FAQ',
  description:
    'Frequently asked questions about reporting a cyber crime, evidence, complaint status and anonymous reporting.',
};

export default function FaqPage() {
  return (
    <Page.Root>
      <Page.Header
        eyebrow="Resources"
        title="FAQ (Frequently Asked Questions)"
        actions={
          <LinkButton.Root asChild size="small">
            <a href="https://cybercrime.gov.in/Webform/FAQ.aspx" target="_blank" rel="noopener">
              Open on cybercrime.gov.in
              <LinkButton.Icon as={Icon} d={glyph.arrowUpRight} />
            </a>
          </LinkButton.Root>
        }
      />
      <FaqList />
    </Page.Root>
  );
}
