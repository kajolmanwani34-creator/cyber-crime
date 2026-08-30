'use client';

import { useState } from 'react';
import * as Button from '@/components/ui/button';
import * as Card from '@/components/ui/card';
import * as Divider from '@/components/ui/divider';
import * as IconTile from '@/components/ui/icon-tile';
import * as Input from '@/components/ui/input';
import * as Label from '@/components/ui/label';
import * as LinkButton from '@/components/ui/link-button';
import { Captcha } from '@/components/ui/captcha';
import { DigitInput } from '@/components/ui/digit-input';
import { Icon } from '@/components/ui/icon';

/** A magnifier drawn on the same 24-box as the rest of the glyph set. */
const SEARCH_GLYPH = 'M18 11a7 7 0 10-14 0 7 7 0 0014 0M20 20l-3.6-3.6';

export default function TrackForm() {
  const [otp, setOtp] = useState('');
  const [captchaAnswer, setCaptchaAnswer] = useState('');

  return (
    <Card.Root padding="none">
      <div className="flex items-start gap-3.5 p-6 pb-5">
        <IconTile.Root size="large" tone="primary" shape="square">
          <Icon d={SEARCH_GLYPH} weight={1.5} size={20} />
        </IconTile.Root>
        <div className="flex flex-1 flex-col gap-1">
          <h2 className="text-title-h6 text-text-heading-900">Track a complaint</h2>
          <span className="text-pretty text-paragraph-sm text-text-sub-600">
            Check the current status using your acknowledgement number.
          </span>
        </div>
      </div>

      <Divider.Root variant="dashed" />

      <form
        onSubmit={(e) => e.preventDefault()}
        className="flex flex-col gap-5 p-6"
    >
        <div className="flex flex-col gap-2">
          <Label.Root htmlFor="ack">Acknowledgement number</Label.Root>
          <div className="flex gap-2.5">
            <Input.Root mono className="min-w-0 flex-1">
              <Input.Wrapper>
                <Input.Input
                  id="ack"
                  type="text"
                  inputMode="numeric"
                  placeholder="26082600004411"
                />
              </Input.Wrapper>
            </Input.Root>
            <Button.Root type="button" variant="neutral" mode="lighter" size="medium">
              Track
            </Button.Root>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex items-baseline justify-between gap-2.5">
            <span className="text-label-sm text-text-strong-950">One-time password</span>
            <LinkButton.Root type="button" variant="primary" size="small">
              Send OTP
            </LinkButton.Root>
          </div>
          <DigitInput value={otp} onChange={setOtp} />
        </div>

        <div className="flex flex-col gap-2">
          <Label.Root htmlFor="captcha">Security check</Label.Root>
          <Captcha
            id="captcha"
            look="plain"
            value={captchaAnswer}
            onChange={setCaptchaAnswer}
            defaultCode="9XVSh6"
          />
        </div>

        <Button.Root type="submit" variant="primary" mode="filled" size="large" fullWidth>
          Submit
        </Button.Root>
      </form>
    </Card.Root>
  );
}
