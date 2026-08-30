'use client';

import { useState } from 'react';
import * as Button from '@/components/ui/button';
import * as Captcha from '@/components/ui/captcha';
import * as Card from '@/components/ui/card';
import * as Divider from '@/components/ui/divider';
import * as IconTile from '@/components/ui/icon-tile';
import * as Input from '@/components/ui/input';
import * as Label from '@/components/ui/label';
import * as LinkButton from '@/components/ui/link-button';
import * as Select from '@/components/ui/select';
import { Icon } from '@/components/ui/icon';
import { glyph } from '@/components/ui/glyph';
import { STATE_NAMES, VOLUNTEER_TERMS } from '@/data/portal';

/** Terms must be accepted before the sign-in form is shown. */
export default function LoginPanel() {
  const [agreed, setAgreed] = useState(false);
  const [state, setState] = useState<string | null>(null);
  const [captcha, setCaptcha] = useState('');

  if (!agreed) {
    return (
      <div className="flex w-full justify-center">
        <Card.Root className="w-160 max-w-full">
          <Card.Body className="gap-4">
            <div className="flex flex-col gap-1">
              <h1 className="text-title-h6 text-text-strong-950">
                Terms &amp; Conditions — Cyber Volunteer Program
              </h1>
              <span className="text-paragraph-xs text-text-sub-600">
                Acceptance is required before signing in as a volunteer.
              </span>
            </div>

            <div className="thin-scroll flex max-h-49 flex-col gap-2.5 overflow-y-auto rounded-10 bg-bg-weak-50 p-4">
              {VOLUNTEER_TERMS.map((t) => (
                <div key={t} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary-base"
                  />
                  <span className="text-pretty text-paragraph-sm text-text-sub-600">{t}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-1.5">
              <Label.Subheading>Declaration</Label.Subheading>
              <span className="text-pretty text-paragraph-sm text-text-sub-600">
                I acknowledge that I have read and understood all the terms and conditions of the
                Cyber Volunteer Program and shall abide by them. In case of breach, I shall be liable
                for de-registration by the State Nodal Officer, who also reserves the right to take
                legal action as per the provisions of law.
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3.5">
              <Button.Root
                type="button"
                variant="primary"
                mode="filled"
                size="large"
                onClick={() => setAgreed(true)}
              >
                I agree
              </Button.Root>
              <LinkButton.Root asChild size="small">
                <a
                  href="https://cybercrime.gov.in/Webform/crmcondivol.aspx?vol=1"
                  target="_blank"
                  rel="noopener"
                >
                  Open on cybercrime.gov.in
                </a>
              </LinkButton.Root>
            </div>
          </Card.Body>
        </Card.Root>
      </div>
    );
  }

  return (
    <div className="flex w-full justify-center pt-2">
      <Card.Root
        asChild
        padding="roomy"
        className="w-118 max-w-full rounded-16 shadow-regular-md"
      >
        <form onSubmit={(e) => e.preventDefault()}>
          <Card.Body className="gap-5">
            <div className="flex items-start gap-3.5">
              <IconTile.Root size="large" shape="circle" variant="stroke" tone="neutral">
                <Icon d={glyph.user} weight={1.6} />
              </IconTile.Root>
              <div className="flex flex-col gap-0.5 pt-0.5">
                <h1 className="text-title-h6 text-text-strong-950">Citizen Login</h1>
                <span className="text-paragraph-sm text-text-sub-600">
                  Sign in to file and follow up on complaints.
                </span>
              </div>
            </div>

            <Divider.Root variant="dashed" />

            <div className="flex flex-col gap-3.5">
              <div className="flex flex-col gap-1.5">
                <Label.Root htmlFor="login-state">Select state</Label.Root>
                <Select.Root
                  id="login-state"
                  value={state}
                  onChange={setState}
                  options={STATE_NAMES}
                  placeholder="Select state / UT"
                  label="Select state"
                  searchable
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <Label.Root htmlFor="login-id">Login ID</Label.Root>
                <Input.Root>
                  <Input.Wrapper>
                    <Input.Input id="login-id" type="email" placeholder="Email address…" />
                  </Input.Wrapper>
                </Input.Root>
              </div>

              <div className="flex flex-col gap-1.5">
                <Label.Root htmlFor="login-mobile">Mobile number</Label.Root>
                <div className="flex items-center gap-2.5">
                  <Input.Root mono>
                    <Input.Affix>
                      +91
                      <Icon d={glyph.chevronDown} size={13} weight={2.2} className="text-text-soft-400" />
                    </Input.Affix>
                    <Input.Wrapper>
                      <Input.Input
                        id="login-mobile"
                        type="tel"
                        inputMode="numeric"
                        placeholder="Mobile no."
                      />
                    </Input.Wrapper>
                  </Input.Root>
                  <Button.Root type="button" variant="neutral" mode="stroke" size="medium">
                    Get OTP
                  </Button.Root>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <Label.Root htmlFor="login-otp">One-time password</Label.Root>
                <Input.Root mono>
                  <Input.Wrapper>
                    <Input.Input
                      id="login-otp"
                      type="text"
                      inputMode="numeric"
                      placeholder="Your OTP number"
                    />
                  </Input.Wrapper>
                </Input.Root>
              </div>

              <div className="flex flex-col gap-1.5">
                <Label.Root htmlFor="login-captcha">Security check</Label.Root>
                <Captcha.Root
                  id="login-captcha"
                  look="striped"
                  defaultCode="ap6b5Y"
                  value={captcha}
                  onChange={setCaptcha}
                />
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <Button.Root type="reset" variant="neutral" mode="stroke" size="medium" fullWidth>
                Clear
              </Button.Root>
              <Button.Root type="submit" variant="primary" mode="filled" size="medium" fullWidth>
                Submit
              </Button.Root>
            </div>

            <Divider.Root variant="dashed" />

            <LinkButton.Root type="button" className="self-start">
              Forgot login ID
            </LinkButton.Root>
          </Card.Body>
        </form>
      </Card.Root>
    </div>
  );
}
