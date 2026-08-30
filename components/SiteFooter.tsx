import Link from 'next/link';
import { SocialIcon } from './ui/social-icon';
import * as Button from '@/components/ui/button';
import * as LinkButton from '@/components/ui/link-button';
import { Icon } from '@/components/ui/icon';
import { glyph } from '@/components/ui/glyph';
import { FOOTER_COLUMNS, FOOTER_SOCIALS } from '@/data/nav';

export default function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-stroke-soft-200 bg-bg-white-0">
      {/* Decorative art band, washed out under a white gradient. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-47.5 bg-cover bg-bottom bg-no-repeat opacity-60"
        /* Asset URL — no token can express it. */
        style={{ backgroundImage: "url('/img/footer-art-band.png')" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-47.5 bg-linear-to-b from-bg-white-0 from-0% via-bg-white-0/55 via-14% to-transparent to-34%"
      />

      <div className="relative mx-auto flex w-full max-w-shell flex-col gap-7 px-9 pb-37.5 pt-11">
        <div className="flex flex-wrap items-start justify-between gap-14">
          <div className="flex max-w-85 flex-col gap-3.5">
            <span className="text-title-h5 text-primary-base">Cybercrime Portal</span>
            <span className="text-pretty text-paragraph-sm text-text-label-800">
              Report cyber crime, track your complaint and learn to stay safe online. An initiative
              of the Ministry of Home Affairs, Government of India.
            </span>
          </div>

          <div className="flex flex-wrap gap-14">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title} className="flex min-w-33 flex-col gap-3.5">
                <span className="text-subheading-xs uppercase text-text-strong-950">
                  {col.title}
                </span>
                <div className="flex flex-col items-start gap-3">
                  {col.links.map((l) => (
                    <LinkButton.Root key={l.label} variant="neutral" size="medium" asChild>
                      <Link href={l.href} className="no-underline!">
                        <span className="text-text-sub-600 transition duration-200 ease-out group-hover:text-text-strong-950">
                          {l.label}
                        </span>
                      </Link>
                    </LinkButton.Root>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-end justify-between gap-8">
          <div className="flex flex-col gap-1">
            <span className="max-w-prose text-pretty text-paragraph-sm text-text-label-800">
              Website Content Managed by Ministry of Home Affairs, Govt. of India. Best viewed in
              Mozilla Firefox, Google Chrome.
            </span>
            <span className="text-paragraph-sm text-text-sub-600">
              © 2026 Indian Cybercrime Coordination Centre (I4C) · Last Updated: 05/06/2026
            </span>
          </div>

          {/* The assistant launcher is fixed to this corner, so the helpline sits
              above the marks rather than beside them, where it would be covered. */}
          <div className="flex flex-col items-start gap-5 sm:items-end">
            <Button.Root
              variant="neutral"
              mode="stroke"
              size="small"
              asChild
              className="gap-2.5 ring-stroke-soft-200"
            >
              <a href="tel:1930" className="no-underline!">
                <Icon d={glyph.phone} size={14} weight={1.8} className="text-error-base" />
                <span className="font-normal text-text-label-800">Helpline</span>
                <span className="font-mono text-label-sm font-semibold text-error-base">1930</span>
              </a>
            </Button.Root>

            <div className="flex flex-col gap-2 sm:items-end">
              <span className="text-subheading-2xs uppercase text-text-sub-600">Follow us</span>
              <div className="flex items-center gap-2">
                {FOOTER_SOCIALS.map((s) => (
                  <a
                    key={s.key}
                    href={s.href}
                    target="_blank"
                    rel="noopener"
                    aria-label={s.name}
                    className="flex size-9 shrink-0 items-center justify-center rounded-8 text-text-sub-600 no-underline! outline-none transition duration-200 ease-out hover:bg-bg-weak-50 hover:text-primary-base focus-visible:shadow-button-neutral-focus"
                  >
                    <SocialIcon name={s.key} title={s.name} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
