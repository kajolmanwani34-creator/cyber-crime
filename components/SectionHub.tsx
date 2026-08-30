import Link from 'next/link';
import * as Card from './ui/card';
import * as Label from './ui/label';
import * as ListRow from './ui/list-row';
import * as Page from './ui/page';
import { Icon } from './ui/icon';
import { glyph } from './ui/glyph';
import { hubLinks, HUB_BLURB } from '@/data/nav';

/**
 * Landing page for a nav section. The canvas opened these as dropdowns only,
 * so the section URLs get an index that lists every page underneath them.
 */
export default function SectionHub({
  title,
  href,
  eyebrow = 'Section',
}: {
  title: string;
  href: string;
  eyebrow?: string;
}) {
  const links = hubLinks(href);

  return (
    <Page.Root>
      <Page.Header eyebrow={eyebrow} title={title} blurb={HUB_BLURB[href]} />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {links.map((l, i) => {
          const inner = (
            <ListRow.Root className="items-start">
              <ListRow.Leading className="pt-1">
                <span className="font-mono text-label-2xs tracking-widest text-text-soft-400">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </ListRow.Leading>

              <ListRow.Body className="gap-1">
                {l.group ? <Label.Subheading>{l.group}</Label.Subheading> : null}
                <ListRow.Title className="text-pretty text-label-md text-text-heading-900">
                  {l.label}
                </ListRow.Title>
                <ListRow.Description>
                  {l.external ? 'External site' : 'Open page'}
                </ListRow.Description>
              </ListRow.Body>

              <ListRow.Trailing className="self-start pt-1.5 text-text-soft-400">
                <Icon
                  d={l.external ? glyph.arrowUpRight : glyph.chevronRight}
                  size={15}
                  weight={2.2}
                />
              </ListRow.Trailing>
            </ListRow.Root>
          );

          const linkClass = 'no-underline hover:no-underline';

          return (
            <Card.Root key={l.label} interactive padding="none" asChild>
              {l.external ? (
                <a href={l.href} target="_blank" rel="noopener" className={linkClass}>
                  {inner}
                </a>
              ) : (
                <Link href={l.href} className={linkClass}>
                  {inner}
                </Link>
              )}
            </Card.Root>
          );
        })}
      </div>
    </Page.Root>
  );
}
