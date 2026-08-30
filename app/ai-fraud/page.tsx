import type { Metadata } from 'next';
import Link from 'next/link';
import * as Alert from '@/components/ui/alert';
import * as Badge from '@/components/ui/badge';
import * as Button from '@/components/ui/button';
import * as Card from '@/components/ui/card';
import * as IconTile from '@/components/ui/icon-tile';
import * as ListRow from '@/components/ui/list-row';
import * as Page from '@/components/ui/page';
import * as StatTile from '@/components/ui/stat-tile';
import { Icon } from '@/components/ui/icon';
import { ProgressBar } from '@/components/ui/progress';
import { AI_STATS, AI_RECENT, AI_TREND, AI_MODES, AI_STEPS } from '@/data/portal';

export const metadata: Metadata = {
  title: 'AI Fraud Analysis',
  description:
    'Deepfake, voice-cloning and generative-AI methods observed in complaints reported on the National Cyber Crime Reporting Portal.',
};

/** The bar chart draws its own rectangles, so it maps the tone to a class. */
const TREND_BAR: Record<'primary' | 'error', string> = {
  primary: 'bg-primary-base',
  error: 'bg-error-base',
};

export default function AiFraudPage() {
  return (
    <div className="bg-bg-weak-50">
      <Page.Root width="shell" padding="roomy" gap="loose">
        <Page.Header
          size="small"
          eyebrow="Resources · NCTAU"
          title="AI-enabled fraud"
          blurb="Deepfake, voice-cloning and generative-AI methods observed in complaints reported on the portal."
          actions={
            <>
              <Badge.Root variant="stroke" color="neutral">
                Last 12 months
              </Badge.Root>
              <Button.Root asChild variant="primary" mode="filled" size="medium">
                <a
                  href="https://cybercrime.gov.in/Webform/Advisory.aspx"
                  target="_blank"
                  rel="noopener"
                >
                  Related advisories
                </a>
              </Button.Root>
            </>
          }
        />

        {/* ── Headline figures ────────────────────────────────────────── */}
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {AI_STATS.map((s) => (
            <StatTile.Root
              key={s.label}
              tone={s.tone}
              value={s.value}
              label={s.label}
              note={s.note}
              icon={<Icon d={s.glyph} weight={1.8} />}
            />
          ))}
        </div>

        {/* ── Trend + share + recent cases ────────────────────────────── */}
        <div className="grid items-start gap-4 lg:grid-cols-3">
          <Card.Root padding="roomy" className="lg:col-span-2">
            <Card.Body className="gap-5">
              <div className="flex flex-wrap items-baseline justify-between gap-4">
                <h2 className="text-title-h6 text-text-heading-900">
                  Complaints with an identified AI element
                </h2>
                <div className="flex items-center gap-3.5">
                  <span className="flex items-center gap-1.5 text-paragraph-xs text-text-sub-600">
                    <span aria-hidden="true" className="size-2 rounded-full bg-primary-base" />
                    Monthly
                  </span>
                  <span className="flex items-center gap-1.5 text-paragraph-xs text-text-sub-600">
                    <span aria-hidden="true" className="size-2 rounded-full bg-error-base" />
                    Peak
                  </span>
                </div>
              </div>

              <div
                className="flex h-50 items-end gap-2.5"
                role="img"
                aria-label="Monthly complaints with an identified AI element, rising from 412 in September to 1,180 in August."
              >
                {AI_TREND.map((t) => (
                  <div
                    key={t.month}
                    className="flex h-full flex-1 flex-col items-center gap-2"
                  >
                    <span className="shrink-0 font-mono text-label-2xs text-text-sub-600">
                      {t.value}
                    </span>
                    <span className="flex w-full min-h-0 flex-1 items-end">
                      <span
                        className={`w-full shrink-0 rounded-t-6 rounded-b-4 ${
                          TREND_BAR[t.tone]
                        }`}
                        style={{ height: t.h }}
                      />
                    </span>
                    <span className="shrink-0 text-label-2xs text-text-soft-400">{t.month}</span>
                  </div>
                ))}
              </div>

              <p className="text-pretty text-paragraph-xs text-text-sub-600">
                Volumes rose in eleven of the last twelve months. August is the highest recorded,
                driven by voice-cloning and deepfake video-call cases.
              </p>
            </Card.Body>
          </Card.Root>

          <div className="flex flex-col gap-4">
            <Card.Root padding="roomy">
              <Card.Body className="gap-4">
                <h2 className="text-title-h6 text-text-heading-900">Share of financial fraud</h2>
                <div className="flex flex-wrap items-center gap-5">
                  <div className="relative size-33 shrink-0">
                    <svg
                      width="132"
                      height="132"
                      viewBox="0 0 132 132"
                      className="block -rotate-90"
                      aria-hidden="true"
                    >
                      <circle
                        cx="66"
                        cy="66"
                        r="54"
                        fill="none"
                        strokeWidth="16"
                        className="stroke-bg-soft-100"
                      />
                      <circle
                        cx="66"
                        cy="66"
                        r="54"
                        fill="none"
                        strokeWidth="16"
                        strokeLinecap="round"
                        strokeDasharray="105 340"
                        className="stroke-primary-base"
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-0.5">
                      <span className="text-title-h5 text-text-strong-950">31%</span>
                      <span className="text-label-2xs text-text-soft-400">AI-linked</span>
                    </div>
                  </div>
                  <div className="flex min-w-0 flex-col gap-3">
                    <div className="flex flex-col gap-0.5">
                      <span className="text-label-sm text-text-heading-900">1,292 of 4,168</span>
                      <span className="text-paragraph-xs text-text-sub-600">
                        financial-fraud complaints show an AI element
                      </span>
                    </div>
                    <div className="flex flex-col gap-0.5">
                      <span className="text-label-sm text-error-base">+22 pts</span>
                      <span className="text-paragraph-xs text-text-sub-600">year on year</span>
                    </div>
                  </div>
                </div>
              </Card.Body>
            </Card.Root>

            <Card.Root padding="roomy">
              <Card.Header className="after:hidden">
                <h2 className="text-title-h6 text-text-heading-900">Recent AI-linked cases</h2>
              </Card.Header>
              <Card.Body className="p-0 pb-3">
                {AI_RECENT.map((r) => (
                  <ListRow.Root key={r.title} align="column" className="px-7">
                    <ListRow.Leading>
                      <IconTile.Root size="small" tone={r.tone}>
                        <Icon d={r.glyph} weight={1.8} />
                      </IconTile.Root>
                    </ListRow.Leading>
                    <ListRow.Body>
                      <ListRow.Title className="text-pretty">{r.title}</ListRow.Title>
                      <ListRow.Description>{r.meta}</ListRow.Description>
                    </ListRow.Body>
                    <ListRow.Trailing align="column">
                      <span className="font-mono text-label-xs text-text-heading-900">
                        {r.amount}
                      </span>
                      <Badge.Root variant="lighter" color={r.tone} size="small">
                        {r.status}
                      </Badge.Root>
                    </ListRow.Trailing>
                  </ListRow.Root>
                ))}
              </Card.Body>
            </Card.Root>
          </div>
        </div>

        {/* ── Modus operandi ──────────────────────────────────────────── */}
        <Card.Root asChild padding="roomy">
          <section>
            <Card.Body className="gap-4">
              <h2 className="text-title-h6 text-text-heading-900">Modus operandi observed</h2>
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {AI_MODES.map((m) => (
                  <article
                    key={m.n}
                    className="flex flex-col gap-4 rounded-10 p-6 ring-1 ring-inset ring-stroke-soft-200"
                  >
                    <div className="flex items-start gap-3">
                      <span className="pt-1 font-mono text-label-xs tracking-widest text-primary-strip">
                        {m.n}
                      </span>
                      <span className="flex min-w-0 flex-col gap-1.5">
                        <h3 className="text-pretty text-label-md text-text-heading-900">
                          {m.title}
                        </h3>
                        <span className="text-pretty text-paragraph-sm text-text-sub-600">
                          {m.body}
                        </span>
                      </span>
                    </div>

                    <div className="flex flex-col gap-2 rounded-8 bg-bg-weak-50 p-4">
                      <span className="font-mono text-subheading-2xs uppercase text-text-soft-400">
                        Tell-tale signs
                      </span>
                      {m.signs.map((g) => (
                        <div key={g} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-1.5 size-1.5 shrink-0 rounded-full bg-error-base"
                          />
                          <span className="text-pretty text-paragraph-xs text-text-label-800">
                            {g}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-auto flex flex-col gap-1.5">
                      <div className="flex items-baseline justify-between gap-2.5">
                        <span className="text-paragraph-xs text-text-sub-600">
                          Share of AI-linked complaints
                        </span>
                        <span className="font-mono text-label-xs text-text-heading-900">
                          {m.share}
                        </span>
                      </div>
                      <ProgressBar
                        size="small"
                        tone="primary"
                        value={Number.parseFloat(m.share)}
                        aria-label={`Share of AI-linked complaints: ${m.share}`}
                      />
                    </div>
                  </article>
                ))}
              </div>
            </Card.Body>
          </section>
        </Card.Root>

        {/* ── What to do, and the closing warning ─────────────────────── */}
        <div className="grid items-start gap-4 md:grid-cols-2">
          <Card.Root padding="roomy">
            <Card.Body className="gap-5">
              <h2 className="text-title-h6 text-text-heading-900">
                If you suspect an AI-generated approach
              </h2>
              {AI_STEPS.map((s) => (
                <div key={s.n} className="flex items-start gap-3.5">
                  <span className="flex size-8.5 shrink-0 items-center justify-center rounded-10 bg-primary-lighter font-mono text-label-xs text-primary-base">
                    {s.n}
                  </span>
                  <span className="flex min-w-0 flex-col gap-1">
                    <span className="text-label-sm text-text-heading-900">{s.title}</span>
                    <span className="text-pretty text-paragraph-sm text-text-sub-600">
                      {s.body}
                    </span>
                  </span>
                </div>
              ))}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Button.Root asChild variant="primary" mode="filled" size="medium">
                  <Link href="/report-crime">Report financial fraud</Link>
                </Button.Root>
                <span className="text-paragraph-sm text-text-sub-600">
                  or call the helpline{' '}
                  <span className="text-label-sm text-text-heading-900">1930</span>
                </span>
              </div>
            </Card.Body>
          </Card.Root>

          <Alert.Root variant="lighter" status="error" size="large" className="flex-col gap-3 p-6">
            <Alert.Content className="gap-3">
              <span className="text-label-md">
                A face or a voice is no longer proof of identity
              </span>
              <span className="text-pretty text-paragraph-sm">
                Cloning a voice now needs only a few seconds of recorded audio, and a live face swap
                runs on an ordinary laptop. Treat any urgent request for money, OTPs or documents as
                unverified until you have confirmed it on a number you already had — even when the
                caller appears on video.
              </span>
              <span className="text-pretty text-paragraph-xs opacity-80">
                Figures on this page are indicative and are to be replaced with published NCTAU data
                before release.
              </span>
            </Alert.Content>
          </Alert.Root>
        </div>
      </Page.Root>
    </div>
  );
}
