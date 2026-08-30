'use client';

import { useState } from 'react';
import * as Button from '@/components/ui/button';
import * as Captcha from '@/components/ui/captcha';
import * as Card from '@/components/ui/card';
import * as FileDrop from '@/components/ui/file-drop';
import * as Input from '@/components/ui/input';
import * as Label from '@/components/ui/label';
import * as Select from '@/components/ui/select';
import * as Textarea from '@/components/ui/textarea';
import { SUSPECT_STATES } from '@/data/portal';

const KINDS = [
  'Website URL',
  'WhatsApp / Telegram',
  'Phone number',
  'Email ID',
  'SMS header / number',
  'Social media URL',
  'Deepfake',
  'Mobile app',
];

const DESCRIPTION_MAX = 500;

export default function ReportSuspectForm() {
  const [state, setState] = useState<string | null>(null);
  const [kind, setKind] = useState('Website URL');
  const [description, setDescription] = useState('');
  const [answer, setAnswer] = useState('');

  return (
    <Card.Root asChild>
      <form onSubmit={(e) => e.preventDefault()} className="w-full max-w-form">
        <Card.Header>
          <span className="text-label-md text-text-heading-900">Suspect details</span>
        </Card.Header>

        <Card.Body className="gap-5">
          <div className="flex max-w-sm flex-col gap-1.5">
            <Label.Root htmlFor="suspect-state">
              State of incident <Label.Asterisk />
            </Label.Root>
            <Select.Root
              id="suspect-state"
              value={state}
              onChange={setState}
              options={SUSPECT_STATES}
              placeholder="Select state or UT"
              label="State of incident"
              searchable
            />
          </div>

          <div className="flex max-w-sm flex-col gap-1.5">
            <Label.Root htmlFor="suspect-kind">
              What do you want to report? <Label.Asterisk />
            </Label.Root>
            <Select.Root
              id="suspect-kind"
              value={kind}
              onChange={setKind}
              options={KINDS}
              placeholder="Select"
              label="What do you want to report?"
              maxHeight={260}
            />
          </div>

          <div className="flex max-w-lg flex-col gap-1.5">
            <Label.Root htmlFor="suspect-value">
              {kind} <Label.Asterisk />
            </Label.Root>
            <Input.Root>
              <Input.Wrapper>
                <Input.Input id="suspect-value" type="text" placeholder={`Enter ${kind}`} />
              </Input.Wrapper>
            </Input.Root>
          </div>

          <FileDrop.Root className="max-w-lg" inputProps={{ name: 'evidence' }}>
            <FileDrop.Icon />
            <FileDrop.Body>
              <FileDrop.Title>
                Upload supporting evidence <Label.Asterisk />
              </FileDrop.Title>
              <FileDrop.Sub>File size should not exceed 5 MB</FileDrop.Sub>
            </FileDrop.Body>
          </FileDrop.Root>

          <div className="flex max-w-2xl flex-col gap-1.5">
            <Label.Root htmlFor="suspect-desc">Description</Label.Root>
            <Textarea.Root
              id="suspect-desc"
              placeholder="Describe the suspicious activity"
              maxLength={DESCRIPTION_MAX}
              rows={4}
              value={description}
              onChange={(event) => setDescription(event.target.value)}
            />
            <Textarea.CharCounter current={description.length} max={DESCRIPTION_MAX} />
          </div>

          <Captcha.Root value={answer} onChange={setAnswer} />
        </Card.Body>

        <Card.Footer className="justify-end">
          <Button.Root type="reset" variant="neutral" mode="stroke" size="medium">
            Reset
          </Button.Root>
          <Button.Root type="submit" size="medium">
            Submit report
          </Button.Root>
        </Card.Footer>
      </form>
    </Card.Root>
  );
}
