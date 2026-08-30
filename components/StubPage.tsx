import Link from 'next/link';
import * as Card from './ui/card';
import * as LinkButton from './ui/link-button';
import * as Page from './ui/page';
import { Icon } from './ui/icon';
import { glyph } from './ui/glyph';

/**
 * The design canvas linked these footer pages without authoring their copy.
 * They render an honest placeholder rather than 404-ing a linked route.
 */
export default function StubPage({
  title,
  blurb,
}: {
  title: string;
  blurb: string;
}) {
  return (
    <Page.Root>
      <Page.Header eyebrow="Portal" title={title} blurb={blurb} size="small" />
      <Card.Root variant="tinted" className="max-w-2xl">
        <Card.Body className="gap-2">
          <span className="text-paragraph-sm text-text-sub-600">
            This page is a placeholder. Its text is published by the Ministry of Home Affairs and is
            yet to be supplied for the portal.
          </span>
          <LinkButton.Root asChild size="small" className="self-start">
            <Link href="/contact-us">
              Contact the portal team
              <LinkButton.Icon as={Icon} d={glyph.arrowRight} />
            </Link>
          </LinkButton.Root>
        </Card.Body>
      </Card.Root>
    </Page.Root>
  );
}
