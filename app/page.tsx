import Link from 'next/link';
import PosterCarousel from '@/components/PosterCarousel';
import Ticker from '@/components/Ticker';
import ImageSlot from '@/components/ImageSlot';
import * as Card from '@/components/ui/card';
import * as Button from '@/components/ui/button';
import * as Input from '@/components/ui/input';
import * as LinkButton from '@/components/ui/link-button';
import * as Page from '@/components/ui/page';
import { Icon } from '@/components/ui/icon';
import { glyph } from '@/components/ui/glyph';

const CATEGORIES = [
  {
    slotId: 'cat-women-children',
    title: 'Women / Children Related Crime',
    body: 'Report complaints pertaining to Child Sexual Exploitative and Abuse Material (CSEAM) or sexually explicit content, anonymously or with tracking.',
    placeholder: 'Women & children category photo',
    tint: 'bg-error-lighter',
  },
  {
    slotId: 'cat-financial',
    title: 'Financial Fraud',
    body: 'Report online financial frauds. Report within the golden hour and call the national helpline 1930.',
    placeholder: 'Financial fraud category photo',
    tint: 'bg-primary-lighter',
  },
  {
    slotId: 'cat-other',
    title: 'Other Cyber Crime',
    body: 'Mobile crimes, online and social media crimes, ransomware, hacking, cryptocurrency crimes and online cyber trafficking.',
    placeholder: 'Other cyber crime category photo',
    tint: 'bg-primary-lighter',
  },
];

const LEARNING = [
  {
    title: 'Citizen manual',
    href: '/resources/citizen-manual',
    body: 'It is a document to describe the functionalities and workflow that is provided to citizens on the cybercrime portal for reporting cybercrimes.',
  },
  {
    title: 'Cyber safety tips',
    href: '/resources/cyber-safety-tips',
    body: 'To stay safe in the online world, it is important to follow important cyber safety practices which may help in protecting ourselves and our families from imminent threats that may harm our data and devices.',
  },
  {
    title: 'Cyber awareness',
    href: '/resources/cyber-awareness',
    body: 'Cyber awareness is an ongoing process of educating employees and citizens about the threats that lurk in cyberspace and how to act responsibly.',
  },
  {
    title: 'Daily digest',
    href: '/resources/daily-digest',
    body: 'Comprehensive document prepared by Indian Cybercrime Coordination Centre (I4C) to aware employees and citizens about cyber fraud modus operandi.',
  },
];

/**
 * The read-only field preview inside a quick-action panel. Built from the
 * system's own Input frame rather than a look-alike div, so its height and
 * edge can never drift from the button standing next to it.
 */
function FieldPreview({ children, mono }: { children: React.ReactNode; mono?: boolean }) {
  return (
    <Input.Root mono={mono} className="min-w-0 flex-1">
      <span className="flex min-w-0 items-center truncate text-paragraph-sm text-text-soft-400">
        {children}
      </span>
    </Input.Root>
  );
}

export default function HomePage() {
  return (
    <>
      <PosterCarousel />
      <Ticker />

      <Page.Root width="shell" padding="roomy" gap="loose">
        {/* ── Two quick actions above the category grid ─────────────── */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Card.Root variant="tinted" padding="none">
            <Card.Body className="gap-3 p-6">
              <div className="flex flex-col gap-1">
                <span className="text-label-lg text-text-heading-900">Track a complaint</span>
                <span className="text-paragraph-sm text-text-sub-600">
                  Enter the acknowledgement number you received when filing.
                </span>
              </div>
              <div className="flex gap-2.5">
                <FieldPreview mono>e.g. 21806250004821</FieldPreview>
                <Button.Root asChild>
                  <Link href="/track-complaint">Check status</Link>
                </Button.Root>
              </div>
            </Card.Body>
          </Card.Root>

          <Card.Root variant="tinted" padding="none">
            <Card.Body className="gap-3 p-6">
              <div className="flex flex-col gap-1">
                <span className="text-label-lg text-text-heading-900">Check a suspect</span>
                <span className="text-paragraph-sm text-text-sub-600">
                  Search a mobile number, UPI ID, e-mail, website or app.
                </span>
              </div>
              <div className="flex gap-2.5">
                <FieldPreview>Suspect identifier</FieldPreview>
                <Button.Root variant="neutral" mode="stroke" asChild>
                  <Link href="/suspect/check">Search</Link>
                </Button.Root>
              </div>
            </Card.Body>
          </Card.Root>
        </div>

        {/* ── Report categories ─────────────────────────────────────── */}
        <Page.Header
          as="h2"
          size="medium"
          title="What would you like to report?"
          icon={<Icon d={glyph.info} size={20} weight={1.8} />}
          actions={
            <LinkButton.Root asChild>
              <Link href="/report-crime">
                All categories
                <LinkButton.Icon as={Icon} d={glyph.arrowRight} />
              </Link>
            </LinkButton.Root>
          }
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((c) => (
            <Card.Root key={c.slotId}>
              <Card.Media className={c.tint}>
                <ImageSlot
                  id={c.slotId}
                  fit="cover"
                  placeholder={c.placeholder}
                  alt={c.title}
                  style={{ width: '100%', height: '100%' }}
                />
              </Card.Media>
              <Card.Body className="gap-2.5">
                <h3 className="text-pretty text-title-h6 text-text-heading-900">{c.title}</h3>
                <p className="text-pretty text-paragraph-sm text-text-sub-600">{c.body}</p>
                <div className="mt-auto flex flex-col items-stretch gap-3 pt-4">
                  <Button.Root fullWidth asChild>
                    <Link href="/report-crime">
                      Report
                      <Button.Icon as={Icon} d={glyph.chevronRight} />
                    </Link>
                  </Button.Root>
                  <LinkButton.Root underline className="self-start" asChild>
                    <Link href="/track-complaint">Track complaint</Link>
                  </LinkButton.Root>
                </div>
              </Card.Body>
            </Card.Root>
          ))}
        </div>

        {/* ── Learning corner ───────────────────────────────────────── */}
        <section className="mt-5 flex flex-col gap-7 border-t border-stroke-soft-200 pt-12">
          <Page.Header
            as="h2"
            size="medium"
            title="Learning corner"
            icon={<Icon d={glyph.learning} size={20} weight={1.8} />}
          />

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {LEARNING.map((l) => (
              <Card.Root key={l.title} interactive className="group" asChild>
                <Link href={l.href} className="h-full">
                  <Card.Body className="h-full gap-2">
                  <span className="inline-flex items-center gap-2 text-pretty text-title-h6 text-text-heading-900">
                    {l.title}
                    <Icon
                      d={glyph.chevronRight}
                      size={20}
                      weight={2.2}
                      className="text-primary-base transition duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </span>
                    <span className="text-pretty text-paragraph-sm text-text-sub-600">{l.body}</span>
                  </Card.Body>
                </Link>
              </Card.Root>
            ))}
          </div>
        </section>
      </Page.Root>
    </>
  );
}
