'use client';

import Link from 'next/link';
import { useState } from 'react';
import * as Alert from '@/components/ui/alert';
import * as Button from '@/components/ui/button';
import { buttonVariants } from '@/components/ui/button';
import * as Card from '@/components/ui/card';
import { cardVariants } from '@/components/ui/card';
import * as Checkbox from '@/components/ui/checkbox';
import * as Input from '@/components/ui/input';
import * as Label from '@/components/ui/label';
import * as IconTile from '@/components/ui/icon-tile';
import * as Page from '@/components/ui/page';
import * as Select from '@/components/ui/select';
import { Icon } from '@/components/ui/icon';
import { glyph } from '@/components/ui/glyph';
import { REPORT_TYPES, STATE_NAMES } from '@/data/portal';
import type { ReportType } from '@/data/portal';

const CATEGORY_OPTIONS = [
  'Financial fraud — UPI, card or net banking',
  'Investment or trading scam',
  'Loan app harassment',
  'Job or task-based scam',
  'Hacking, data breach or ransomware',
  'Impersonation or fake profile',
  'AI-enabled fraud — deepfake or voice cloning',
  'Other cyber crime',
];

const WHERE_OPTIONS = ['Website', 'Mobile app', 'Phone call', 'SMS', 'E-mail', 'Social media', 'In person'];
const REGISTER_OPTIONS = ['Register ANONYMOUSLY', 'Register & TRACK'];

/* A `next/link` and a plain `<button>` cannot be slotted into the components
   here, so they wear the system's own recipes instead. */
const interactiveCard = cardVariants({ interactive: true, padding: 'none' }).root();
const primaryButton = buttonVariants({ variant: 'primary', mode: 'filled', size: 'medium' }).root();

/** The "Continue" line echoes the card's tone; tv has no text-only recipe for it. */
const TONE_TEXT: Record<ReportType['tone'], string> = {
  primary: 'text-primary-base',
  error: 'text-error-base',
  success: 'text-success-base',
  warning: 'text-warning-base',
  information: 'text-information-base',
  feature: 'text-feature-base',
  neutral: 'text-text-sub-600',
};

export default function ReportFlow() {
  const [step, setStep] = useState(0);
  const [accepted, setAccepted] = useState(false);
  const [registerAs, setRegisterAs] = useState<string | null>(null);
  const [state, setState] = useState<string | null>(null);
  const [category, setCategory] = useState<string | null>(null);
  const [where, setWhere] = useState<string | null>(null);

  return (
    <Page.Root width="form" padding="default" gap="default" className="pb-14">
      <h1 className="text-title-h6 text-text-heading-900">
        Filing a complaint on the National Cyber Crime Reporting Portal
      </h1>

      {/* ── Step 1 — accept ───────────────────────────────────────────── */}
      {step === 0 ? (
        <Card.Root data-step-panel="">
          <Card.Body className="gap-3.5">
            <p className="text-pretty text-paragraph-sm text-text-label-800">
              This portal is an initiative of the Government of India to facilitate victims and
              complainants to report cyber crime complaints online. It caters to complaints
              pertaining to cyber crimes only, with special focus on cyber crimes against women and
              children.
            </p>
            <p className="text-pretty text-paragraph-sm text-text-label-800">
              Complaints reported on this portal are dealt with by law enforcement agencies and
              police based on the information available in the complaint. It is imperative to
              provide correct and accurate details while filing a complaint for prompt action.
            </p>

            <Alert.Root variant="lighter" status="error" size="large" className="my-2">
              <Alert.Icon as={Icon} d={glyph.info} weight={1.8} />
              <Alert.Content>
                <span className="text-pretty">
                  Please contact local police in case of an emergency or for reporting crimes other
                  than cyber crimes. National police helpline 112 · National women helpline 181 ·
                  Cyber Crime helpline 1930.
                </span>
              </Alert.Content>
            </Alert.Root>

            <Checkbox.Card>
              <Checkbox.Root
                checked={accepted}
                onCheckedChange={setAccepted}
              />
              <Checkbox.CardLabel>
                I have read and understood the above information, and the details I provide will be
                true to the best of my knowledge.
              </Checkbox.CardLabel>
            </Checkbox.Card>
          </Card.Body>

          <Card.Footer className="justify-end">
            <Button.Root
              type="button"
              variant="primary"
              mode="filled"
              size="medium"
              disabled={!accepted}
              aria-disabled={!accepted}
              onClick={() => accepted && setStep(1)}
            >
              Accept &amp; continue
              <Button.Icon as={Icon} d={glyph.chevronRight} />
            </Button.Root>
          </Card.Footer>
        </Card.Root>
      ) : null}

      {/* ── Step 2 — category ─────────────────────────────────────────── */}
      {step === 1 ? (
        <div data-step-panel="" className="flex flex-col gap-6">
          <h2 className="text-pretty text-title-h5 text-text-heading-900">
            What would you like to report?
          </h2>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {REPORT_TYPES.map((t) => (
              <button
                key={t.title}
                type="button"
                onClick={() => setStep(2)}
                className={`${interactiveCard} text-left`}
              >
                <Card.Body padding="default" className="gap-3.5">
                  <IconTile.Root size="large" tone={t.tone} className="size-11 rounded-10">
                    <Icon d={t.glyph} size={22} weight={1.7} />
                  </IconTile.Root>
                  <span className="flex flex-1 flex-col gap-1.5">
                    <span className="text-pretty text-title-h6 text-text-heading-900">
                      {t.title}
                    </span>
                    <span className="text-pretty text-paragraph-sm text-text-sub-600">
                      {t.body}
                    </span>
                  </span>
                  <span
                    className={`flex items-center gap-1.5 pt-1 text-label-sm ${TONE_TEXT[t.tone]}`}
                  >
                    Continue
                    <Icon d={glyph.chevronRight} size={13} weight={2.4} />
                  </span>
                </Card.Body>
              </button>
            ))}
          </div>

          <div>
            <Button.Root
              type="button"
              variant="neutral"
              mode="stroke"
              size="medium"
              onClick={() => setStep(0)}
            >
              Back
            </Button.Root>
          </div>
        </div>
      ) : null}

      {/* ── Step 3 — general information ──────────────────────────────── */}
      {step === 2 ? (
        <Card.Root data-step-panel="">
          <Card.Body className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5 sm:col-span-2">
              <Label.Root htmlFor="register-as">
                How do you want to register the complaint
              </Label.Root>
              <Select.Root
                id="register-as"
                value={registerAs}
                onChange={setRegisterAs}
                options={REGISTER_OPTIONS}
                placeholder="Select how to register"
                label="How do you want to register the complaint"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <Label.Root htmlFor="incident-state">State / UT</Label.Root>
              <Select.Root
                id="incident-state"
                value={state}
                onChange={setState}
                options={STATE_NAMES}
                placeholder="Select state / UT"
                label="State or union territory"
              />
            </div>

            <div className="flex flex-col gap-1.5 sm:col-span-2">
              <Label.Root htmlFor="incident-category">Category of cyber crime</Label.Root>
              <Select.Root
                id="incident-category"
                value={category}
                onChange={setCategory}
                options={CATEGORY_OPTIONS}
                placeholder="Select a category"
                label="Category of cyber crime"
                maxHeight={210}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <Label.Root htmlFor="incident-when">
                Approximate date &amp; time of incident
              </Label.Root>
              <Input.Root size="medium">
                <Input.Wrapper>
                  <Input.Input id="incident-when" type="text" placeholder="DD/MM/YYYY, HH:MM" />
                </Input.Wrapper>
              </Input.Root>
            </div>

            <div className="flex flex-col gap-1.5">
              <Label.Root htmlFor="incident-where">Where did it happen</Label.Root>
              <Select.Root
                id="incident-where"
                value={where}
                onChange={setWhere}
                options={WHERE_OPTIONS}
                placeholder="Select where it happened"
                label="Where did it happen"
                maxHeight={210}
              />
            </div>
          </Card.Body>

          <Card.Footer className="justify-between">
            <Button.Root
              type="button"
              variant="neutral"
              mode="stroke"
              size="medium"
              onClick={() => setStep(1)}
            >
              Back
            </Button.Root>
            <div className="flex gap-2.5">
              <Button.Root type="button" variant="neutral" mode="stroke" size="medium">
                Save draft
              </Button.Root>
              <Button.Root
                type="button"
                variant="primary"
                mode="filled"
                size="medium"
                onClick={() => setStep(3)}
              >
                Submit complaint
                <Button.Icon as={Icon} d={glyph.chevronRight} />
              </Button.Root>
            </div>
          </Card.Footer>
        </Card.Root>
      ) : null}

      {/* ── Step 4 — acknowledgement ──────────────────────────────────── */}
      {step === 3 ? (
        <Card.Root data-step-panel="" padding="none">
          <Card.Body className="items-center gap-3.5 p-7 text-center">
            <span
              data-done-tick=""
              className="flex size-11 items-center justify-center rounded-10 bg-primary-lighter text-primary-base"
            >
              <span data-check-wrap="">
                <svg viewBox="0 0 24 24" fill="none" className="size-5" aria-hidden="true">
                  <path
                    data-check=""
                    d={glyph.check}
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </span>
            <span className="text-title-h6 text-text-heading-900">Complaint submitted</span>
            <span className="text-pretty text-paragraph-sm text-text-sub-600">
              Your acknowledgement number is{' '}
              <span className="font-mono text-label-sm text-text-heading-900">
                26082600004821
              </span>
              . Keep it safe — it is required to track the status of this complaint.
            </span>
            <div className="mt-1.5 flex flex-wrap justify-center gap-2.5">
              <Link href="/track-complaint" className={primaryButton}>
                Track this complaint
              </Link>
              <Button.Root
                type="button"
                variant="neutral"
                mode="stroke"
                size="medium"
                onClick={() => {
                  setStep(0);
                  setAccepted(false);
                }}
              >
                File another complaint
              </Button.Root>
            </div>
          </Card.Body>
        </Card.Root>
      ) : null}
    </Page.Root>
  );
}
