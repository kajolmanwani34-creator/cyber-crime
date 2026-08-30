'use client';

// The interactive half of the reference page — every component in the system,
// in the states a reviewer needs to see.

import * as React from 'react';
import * as Button from '@/components/ui/button';
import * as LinkButton from '@/components/ui/link-button';
import * as CompactButton from '@/components/ui/compact-button';
import * as Badge from '@/components/ui/badge';
import * as Tag from '@/components/ui/tag';
import * as Alert from '@/components/ui/alert';
import * as Card from '@/components/ui/card';
import * as IconTile from '@/components/ui/icon-tile';
import * as Divider from '@/components/ui/divider';
import * as ListRow from '@/components/ui/list-row';
import * as EmptyState from '@/components/ui/empty-state';
import * as StatTile from '@/components/ui/stat-tile';
import * as Tabs from '@/components/ui/tabs';
import * as SegmentedControl from '@/components/ui/segmented-control';
import * as Accordion from '@/components/ui/accordion';
import * as Pagination from '@/components/ui/pagination';
import * as Breadcrumb from '@/components/ui/breadcrumb';
import * as Input from '@/components/ui/input';
import * as Label from '@/components/ui/label';
import * as Hint from '@/components/ui/hint';
import * as Checkbox from '@/components/ui/checkbox';
import * as Select from '@/components/ui/select';
import * as Textarea from '@/components/ui/textarea';
import * as DigitInput from '@/components/ui/digit-input';
import * as Captcha from '@/components/ui/captcha';
import * as FileDrop from '@/components/ui/file-drop';
import { ProgressBar, SegmentedProgress, DotIndicator } from '@/components/ui/progress';
import { Icon } from '@/components/ui/icon';
import { glyph } from '@/components/ui/glyph';

const BUTTON_MODES = ['filled', 'stroke', 'lighter', 'ghost'] as const;
const BUTTON_VARIANTS = ['primary', 'neutral', 'error'] as const;
const BADGE_VARIANTS = ['filled', 'light', 'lighter', 'stroke'] as const;
const ALERT_STATUSES = ['error', 'warning', 'success', 'information', 'feature'] as const;

export function Buttons() {
  return (
    <div className="flex flex-col gap-6">
      {BUTTON_VARIANTS.map((variant) => (
        <div key={variant} className="flex flex-col gap-2">
          <span className="text-subheading-xs uppercase text-text-sub-600">{variant}</span>
          <div className="flex flex-wrap items-center gap-3">
            {BUTTON_MODES.map((mode) => (
              <Button.Root key={mode} variant={variant} mode={mode}>
                <Button.Icon as={Icon} d={glyph.shield} />
                {mode}
              </Button.Root>
            ))}
            <Button.Root variant={variant} disabled>
              disabled
            </Button.Root>
          </div>
        </div>
      ))}

      <div className="flex flex-col gap-2">
        <span className="text-subheading-xs uppercase text-text-sub-600">Sizes</span>
        <div className="flex flex-wrap items-center gap-3">
          <Button.Root size="large">Large</Button.Root>
          <Button.Root size="medium">Medium</Button.Root>
          <Button.Root size="small">Small</Button.Root>
          <Button.Root size="xsmall">Xsmall</Button.Root>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <span className="text-subheading-xs uppercase text-text-sub-600">Link button</span>
        <div className="flex flex-wrap items-center gap-5">
          <LinkButton.Root>
            Open reporting page
            <LinkButton.Icon as={Icon} d={glyph.arrowUpRight} />
          </LinkButton.Root>
          <LinkButton.Root variant="neutral">
            Read advisory
            <LinkButton.Icon as={Icon} d={glyph.chevronRight} />
          </LinkButton.Root>
          <LinkButton.Root variant="error">Withdraw complaint</LinkButton.Root>
          <LinkButton.Root underline>Track complaint</LinkButton.Root>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <span className="text-subheading-xs uppercase text-text-sub-600">Compact button</span>
        <div className="flex flex-wrap items-center gap-3">
          <CompactButton.Root aria-label="Previous" size="large">
            <CompactButton.Icon as={Icon} d={glyph.chevronLeft} />
          </CompactButton.Root>
          <CompactButton.Root aria-label="Refresh" variant="ghost">
            <CompactButton.Icon as={Icon} d={glyph.refresh} />
          </CompactButton.Root>
          <CompactButton.Root aria-label="Pause" size="small">
            <CompactButton.Icon as={Icon} d={glyph.pause} solid />
          </CompactButton.Root>
          <CompactButton.Root aria-label="Send" variant="primary" fullRadius>
            <CompactButton.Icon as={Icon} d={glyph.arrowUp} />
          </CompactButton.Root>
        </div>
      </div>
    </div>
  );
}

export function Badges() {
  return (
    <div className="flex flex-col gap-6">
      {BADGE_VARIANTS.map((variant) => (
        <div key={variant} className="flex flex-col gap-2">
          <span className="text-subheading-xs uppercase text-text-sub-600">{variant}</span>
          <div className="flex flex-wrap items-center gap-2">
            <Badge.Root variant={variant} color="neutral">Draft</Badge.Root>
            <Badge.Root variant={variant} color="primary">Under review</Badge.Root>
            <Badge.Root variant={variant} color="error">FIR filed</Badge.Root>
            <Badge.Root variant={variant} color="success">Funds held</Badge.Root>
            <Badge.Root variant={variant} color="warning">Pending</Badge.Root>
            <Badge.Root variant={variant} color="feature">AI-linked</Badge.Root>
          </div>
        </div>
      ))}
      <div className="flex flex-wrap items-center gap-3">
        <Badge.Root color="error" variant="lighter" className="uppercase">New</Badge.Root>
        <Badge.Root square color="primary">9</Badge.Root>
        <Badge.Root color="success" variant="light">
          <Badge.Dot />
          Online
        </Badge.Root>
        <Tag.Root>
          Financial fraud
          <Tag.DismissButton aria-label="Remove filter">
            <Icon d={glyph.close} size={12} />
          </Tag.DismissButton>
        </Tag.Root>
      </div>
    </div>
  );
}

export function Alerts() {
  return (
    <div className="flex flex-col gap-3">
      {ALERT_STATUSES.map((status) => (
        <Alert.Root key={status} status={status} variant="lighter">
          <Alert.Icon as={Icon} d={glyph.info} />
          <Alert.Content>
            Please contact local police in case of an emergency. National police helpline 112 ·
            National women helpline 181 · Cyber Crime helpline 1930.
          </Alert.Content>
        </Alert.Root>
      ))}
      <Alert.Root status="error" variant="lighter" size="large">
        <Alert.Content>
          Platform reporting does not replace a police complaint. If a crime has been committed,
          also file a complaint on this portal or call 1930.
        </Alert.Content>
        <Alert.Action>
          <Button.Root variant="error" size="small">File a complaint</Button.Root>
        </Alert.Action>
      </Alert.Root>
    </div>
  );
}

export function Surfaces() {
  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-4 md:grid-cols-3">
        <Card.Root>
          <Card.Header>
            <span className="text-label-md text-text-heading-900">Suspect details</span>
          </Card.Header>
          <Card.Body>
            <p className="text-paragraph-sm text-text-sub-600">
              A panel card: header strip, body, and a tinted footer bar for its actions.
            </p>
          </Card.Body>
          <Card.Footer>
            <Button.Root variant="neutral" mode="stroke" size="small">Reset</Button.Root>
            <Button.Root size="small">Submit report</Button.Root>
          </Card.Footer>
        </Card.Root>

        <Card.Root interactive asChild>
          <a href="#surfaces">
            <Card.Body>
              <div className="flex flex-col gap-2">
                <IconTile.Root tone="primary" size="medium">
                  <Icon d={glyph.shield} size={20} />
                </IconTile.Root>
                <span className="text-label-md text-text-heading-900">Interactive card</span>
                <p className="text-paragraph-sm text-text-sub-600">
                  Lifts on hover and takes a focus ring — the whole card is the link.
                </p>
              </div>
            </Card.Body>
          </a>
        </Card.Root>

        <Card.Root variant="tinted" padding="roomy">
          <span className="text-label-md text-text-heading-900">Roomy tinted panel</span>
          <p className="mt-2 text-paragraph-sm text-text-sub-600">
            The dashboard surface, replacing the AI-fraud page&apos;s private card system.
          </p>
        </Card.Root>
      </div>

      <div className="flex flex-wrap items-end gap-4">
        {(['xsmall', 'small', 'medium', 'large'] as const).map((size) => (
          <div key={size} className="flex flex-col items-center gap-2">
            <IconTile.Root size={size} tone="primary">
              <Icon d={glyph.shield} size={20} />
            </IconTile.Root>
            <span className="text-label-2xs text-text-soft-400">{size}</span>
          </div>
        ))}
        {(['error', 'success', 'warning', 'feature', 'neutral'] as const).map((tone) => (
          <IconTile.Root key={tone} tone={tone} shape="circle">
            <Icon d={glyph.spark} size={18} />
          </IconTile.Root>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="overflow-hidden rounded-12 bg-bg-white-0 ring-1 ring-inset ring-stroke-soft-200">
          <ListRow.Root interactive>
            <ListRow.Leading>
              <IconTile.Root tone="error" size="small">
                <Icon d={glyph.video} size={16} />
              </IconTile.Root>
            </ListRow.Leading>
            <ListRow.Body>
              <ListRow.Title>Deepfake call impersonating a bank official</ListRow.Title>
              <ListRow.Description>Maharashtra · 2 hours ago</ListRow.Description>
            </ListRow.Body>
            <ListRow.Trailing align="column">
              <span className="font-mono text-label-sm text-text-heading-900">₹4.2 L</span>
              <Badge.Root size="small" color="error" variant="lighter">Under review</Badge.Root>
            </ListRow.Trailing>
          </ListRow.Root>
          <ListRow.Root interactive>
            <ListRow.Leading>
              <IconTile.Root tone="primary" size="small">
                <Icon d={glyph.mic} size={16} />
              </IconTile.Root>
            </ListRow.Leading>
            <ListRow.Body>
              <ListRow.Title>Cloned voice of a family member</ListRow.Title>
              <ListRow.Description>Delhi · 5 hours ago</ListRow.Description>
            </ListRow.Body>
            <ListRow.Trailing align="column">
              <span className="font-mono text-label-sm text-text-heading-900">₹85,000</span>
              <Badge.Root size="small" color="success" variant="lighter">Funds held</Badge.Root>
            </ListRow.Trailing>
          </ListRow.Root>
        </div>

        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-3">
            <StatTile.Root
              value="4,168"
              label="Complaints with an identified AI element"
              note="NCRP, Jan–Aug 2026"
              tone="primary"
              icon={<Icon d={glyph.document} size={18} />}
            />
            <StatTile.Root
              value="₹742 Cr"
              label="Amount at risk in AI-linked cases"
              note="₹118 Cr held or reversed"
              tone="error"
              icon={<Icon d={glyph.rupee} size={18} />}
            />
          </div>
          <EmptyState.Root
            icon={<Icon d={glyph.documentPlain} size={20} />}
            title="No digests match that search"
            description="Try a different date range or clear the filter."
            action={<Button.Root variant="neutral" mode="stroke" size="small">Clear filter</Button.Root>}
          />
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <Divider.Root />
        <Divider.Root variant="dashed" />
        <Divider.Root variant="text">or</Divider.Root>
      </div>
    </div>
  );
}

export function Navigation() {
  const [tab, setTab] = React.useState('parents');
  const [segment, setSegment] = React.useState('cards');
  const [page, setPage] = React.useState(3);
  const step = 1; // the segmented progress demo sits at step 2 of 4
  const [dot, setDot] = React.useState(0);

  return (
    <div className="flex flex-col gap-8">
      <Breadcrumb.Root>
        <Breadcrumb.Item asChild>
          <a href="#navigation">Home</a>
        </Breadcrumb.Item>
        <Breadcrumb.Separator />
        <Breadcrumb.Item asChild>
          <a href="#navigation">Resources</a>
        </Breadcrumb.Item>
        <Breadcrumb.Separator />
        <Breadcrumb.Item active>Citizen manual</Breadcrumb.Item>
      </Breadcrumb.Root>

      <Tabs.Root value={tab} onValueChange={setTab}>
        <Tabs.List>
          <Tabs.Trigger value="parents">
            Parents
            <Tabs.Count>9</Tabs.Count>
          </Tabs.Trigger>
          <Tabs.Trigger value="teens">
            Teens and young adults
            <Tabs.Count>13</Tabs.Count>
          </Tabs.Trigger>
          <Tabs.Trigger value="orgs">
            Organisations
            <Tabs.Count>5</Tabs.Count>
          </Tabs.Trigger>
        </Tabs.List>
        <Tabs.Content value="parents">
          <p className="text-paragraph-sm text-text-sub-600">
            Talk to your children about grooming, bullying and stalking, and set clear guidelines
            for internet use.
          </p>
        </Tabs.Content>
        <Tabs.Content value="teens">
          <p className="text-paragraph-sm text-text-sub-600">
            Secure your online presence: privacy settings, content-sharing filters, and logging out.
          </p>
        </Tabs.Content>
        <Tabs.Content value="orgs">
          <p className="text-paragraph-sm text-text-sub-600">
            Clear HR policy on obscene content, and rules for organisation-issued devices.
          </p>
        </Tabs.Content>
      </Tabs.Root>

      <SegmentedControl.Root value={segment} onValueChange={setSegment}>
        <SegmentedControl.Item value="cards">Cards</SegmentedControl.Item>
        <SegmentedControl.Item value="rows">Rows</SegmentedControl.Item>
        <SegmentedControl.Item value="table">Table</SegmentedControl.Item>
      </SegmentedControl.Root>

      <Accordion.Root type="single" collapsible defaultValue={['q1']}>
        <Accordion.Item value="q1">
          <Accordion.Trigger>
            What is the purpose of the National Cyber Crime Reporting Portal?
            <Accordion.Arrow />
          </Accordion.Trigger>
          <Accordion.Content>
            <p className="text-paragraph-sm text-text-label-800">
              This portal is an initiative of the Government of India to facilitate victims and
              complainants to report cyber crime complaints online.
            </p>
          </Accordion.Content>
        </Accordion.Item>
        <Accordion.Item value="q2">
          <Accordion.Trigger>
            What is considered evidence while filing a complaint?
            <Accordion.Arrow />
          </Accordion.Trigger>
          <Accordion.Content>
            <p className="text-paragraph-sm text-text-label-800">
              Credit card receipts, bank statements, copies of email, webpage URLs, chat
              transcripts, screenshots and any other relevant document.
            </p>
          </Accordion.Content>
        </Accordion.Item>
      </Accordion.Root>

      <Pagination.Root>
        <Pagination.PrevButton onClick={() => setPage((p) => Math.max(1, p - 1))} />
        {usePaginationRange(page).map((item, i) =>
          item === 'ellipsis' ? (
            <Pagination.Ellipsis key={`e${i}`} />
          ) : (
            <Pagination.Item key={item} current={item === page} onClick={() => setPage(item)}>
              {item}
            </Pagination.Item>
          ),
        )}
        <Pagination.NextButton onClick={() => setPage((p) => Math.min(12, p + 1))} />
      </Pagination.Root>

      <div className="flex flex-col gap-5">
        <SegmentedProgress total={4} current={step + 1} />
        <ProgressBar value={68} />
        <DotIndicator total={3} current={dot} onSelect={setDot} />
      </div>
    </div>
  );
}

function usePaginationRange(page: number) {
  return React.useMemo(() => {
    const total = 12;
    const out: (number | 'ellipsis')[] = [];
    for (let n = 1; n <= total; n++) {
      if (n === 1 || n === total || Math.abs(n - page) <= 1) out.push(n);
      else if (out[out.length - 1] !== 'ellipsis') out.push('ellipsis');
    }
    return out;
  }, [page]);
}

const STATES = ['Andhra Pradesh', 'Assam', 'Bihar', 'Delhi', 'Gujarat', 'Karnataka', 'Kerala'];

export function Forms() {
  const [state, setState] = React.useState<string | null>(null);
  const [accepted, setAccepted] = React.useState(false);
  const [otp, setOtp] = React.useState('');
  const [captcha, setCaptcha] = React.useState('');

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-1.5">
          <Label.Root htmlFor="ds-ack">
            Acknowledgement number
            <Label.Asterisk />
          </Label.Root>
          <Input.Root mono>
            <Input.Wrapper>
              <Input.Input id="ds-ack" placeholder="26082600004411" />
            </Input.Wrapper>
          </Input.Root>
          <Hint.Root>The 14-digit number from your receipt.</Hint.Root>
        </div>

        <div className="flex flex-col gap-1.5">
          <Label.Root htmlFor="ds-mobile">Mobile number</Label.Root>
          <div className="flex items-center gap-2.5">
            <Input.Affix>+91</Input.Affix>
            <Input.Root mono className="flex-1">
              <Input.Wrapper>
                <Input.Input id="ds-mobile" placeholder="Mobile no." inputMode="numeric" />
              </Input.Wrapper>
            </Input.Root>
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <Label.Root>State / UT</Label.Root>
          <Select.Root
            value={state}
            onChange={setState}
            options={STATES}
            placeholder="Select state / UT"
            label="State or union territory"
            searchable
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label.Root htmlFor="ds-error">With an error</Label.Root>
          <Input.Root hasError>
            <Input.Wrapper>
              <Input.Input id="ds-error" defaultValue="not-an-email" />
            </Input.Wrapper>
          </Input.Root>
          <Hint.Root hasError>Enter a valid email address.</Hint.Root>
        </div>

        <div className="flex flex-col gap-1.5">
          <Label.Root htmlFor="ds-desc">Description</Label.Root>
          <Textarea.Root
            id="ds-desc"
            className="min-h-28"
            placeholder="Describe the suspicious activity"
            maxLength={500}
          />
          <Textarea.CharCounter current={0} max={500} />
        </div>
      </div>

      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-1.5">
          <Label.Root>One-time password</Label.Root>
          <DigitInput.Root value={otp} onChange={setOtp} label="One-time password" />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label.Root>Security check</Label.Root>
          <Captcha.Root value={captcha} onChange={setCaptcha} />
        </div>

        <FileDrop.Root>
          <FileDrop.Icon />
          <FileDrop.Body>
            <FileDrop.Title>
              Upload supporting evidence
              <Label.Asterisk />
            </FileDrop.Title>
            <FileDrop.Sub>File size should not exceed 5 MB</FileDrop.Sub>
          </FileDrop.Body>
        </FileDrop.Root>

        <Checkbox.Card>
          <Checkbox.Root checked={accepted} onCheckedChange={setAccepted} />
          <Checkbox.CardLabel>
            I have read and understood the above information, and the details I provide will be true
            to the best of my knowledge.
          </Checkbox.CardLabel>
        </Checkbox.Card>

        <Label.Subheading>Nodal officer</Label.Subheading>
      </div>
    </div>
  );
}
