'use client';

import { useState } from 'react';
import * as Button from '@/components/ui/button';
import * as Captcha from '@/components/ui/captcha';
import * as Card from '@/components/ui/card';
import * as Hint from '@/components/ui/hint';
import * as Input from '@/components/ui/input';
import * as Label from '@/components/ui/label';
import * as Select from '@/components/ui/select';

export default function SuspectSearch({ web }: { web: boolean }) {
  const types = web ? ['Website URL', 'Mobile App'] : ['Mobile', 'E-mail', 'Bank Account Number', 'Social Media', 'UPI ID'];
  const [type, setType] = useState<string>(types[0]);
  const [answer, setAnswer] = useState('');

  return (
    <Card.Root asChild padding="none">
      <form
        onSubmit={(e) => e.preventDefault()}
        className="mx-auto w-full max-w-4xl gap-4 p-5"
      >
        <div className="grid grid-cols-1 items-start gap-3 md:grid-cols-4">
          <div className="flex flex-col gap-1.5">
            <Label.Root asChild size="small">
              <span>Search in</span>
            </Label.Root>
            <Select.Root
              value={type}
              onChange={setType}
              options={types}
              placeholder="Select"
              label="Search in"
            />
          </div>

          <div className="flex flex-col gap-1.5 md:col-span-2">
            <Label.Root size="small" htmlFor="suspect-id">
              {web ? 'Suspect Id' : 'Suspect identifier'}
            </Label.Root>
            <Input.Root>
              <Input.Wrapper>
                <Input.Input id="suspect-id" type="text" placeholder={`Enter ${type}`} />
              </Input.Wrapper>
            </Input.Root>
            <Hint.Root>
              {web
                ? 'Enter the suspect ID — website URL or mobile app name.'
                : 'Do not add +91 with the mobile number.'}
            </Hint.Root>
          </div>

          <div className="flex flex-col gap-1.5">
            {/* Keeps the button on the same line as the fields beside it. */}
            <Label.Root aria-hidden="true" size="small" className="invisible max-md:hidden">
              Search
            </Label.Root>
            <Button.Root type="submit" size="medium">
              Search
            </Button.Root>
          </div>
        </div>

        <Captcha.Root value={answer} onChange={setAnswer} />
      </form>
    </Card.Root>
  );
}
