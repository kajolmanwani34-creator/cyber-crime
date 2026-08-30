import type { Metadata } from 'next';
import * as Alert from '@/components/ui/alert';
import * as Button from '@/components/ui/button';
import * as Card from '@/components/ui/card';
import * as IconTile from '@/components/ui/icon-tile';
import * as ListRow from '@/components/ui/list-row';
import * as Page from '@/components/ui/page';
import { Icon } from '@/components/ui/icon';
import { glyph } from '@/components/ui/glyph';
import { VOLUNTEER_ROLES, VOLUNTEER_STEPS, type TileTone } from '@/data/portal';

export const metadata: Metadata = {
  title: 'Register as a Volunteer',
  description:
    'Register as an Unlawful Content Flagger, Cyber Awareness Promoter or Cyber Expert under the Cyber Crime Volunteers Program.',
};

/* The KYC line is coloured text in the design, not a pill. */
const KYC_TONE: Record<TileTone, string> = {
  primary: 'text-primary-base',
  error: 'text-error-base',
  success: 'text-success-base',
  warning: 'text-warning-base',
  information: 'text-information-base',
  feature: 'text-feature-base',
  neutral: 'text-text-sub-600',
};

export default function VolunteerRegisterPage() {
  return (
    <Page.Root width="form">
      <Page.Header eyebrow="Cyber volunteer" title="Register as a Cyber Volunteer" size="small" />

      <div className="flex flex-col gap-4">
        <Card.Root>
          <Card.Body className="gap-2">
            <span className="text-label-sm text-text-heading-900">Preface</span>
            <p className="text-pretty text-paragraph-sm text-text-sub-600">
              For any society to feel safe and secure, citizen support enhances the efficacy of police
              efforts. The Cyber Crime Volunteer Program brings together citizens with a passion to
              serve society in making cyber space clean and safe. Any Indian citizen may associate by
              registering in one of the three categories of Cyber Volunteer below.
            </p>
          </Card.Body>
        </Card.Root>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {VOLUNTEER_ROLES.map((r) => (
            <Card.Root key={r.title} padding="compact">
              <Card.Body className="gap-1.5">
                <IconTile.Root size="small" tone={r.tone}>
                  <Icon d={glyph.shield} weight={1.9} />
                </IconTile.Root>
                <span className="text-label-md text-text-heading-900">{r.title}</span>
                <span className="text-pretty text-paragraph-sm text-text-sub-600">{r.body}</span>
                <span className={`mt-1 text-label-xs ${KYC_TONE[r.tone]}`}>{r.kyc}</span>
              </Card.Body>
            </Card.Root>
          ))}
        </div>

        <Card.Root>
          <Card.Header>
            <span className="text-label-sm text-text-heading-900">Process of registration</span>
          </Card.Header>
          <Card.Body className="p-0 py-1.5">
            {VOLUNTEER_STEPS.map((s) => (
              <ListRow.Root key={s.n} size="compact" className="items-start gap-3 px-6 py-3.5">
                <ListRow.Leading className="w-7 justify-start">
                  <span className="font-mono text-paragraph-xs text-text-sub-600">{s.n}</span>
                </ListRow.Leading>
                <ListRow.Body>
                  <span className="text-pretty text-paragraph-sm text-text-sub-600">{s.text}</span>
                </ListRow.Body>
              </ListRow.Root>
            ))}
          </Card.Body>
          <Card.Footer className="flex-col items-start gap-2">
            <span className="text-label-xs text-text-label-800">Documents to upload</span>
            <span className="text-pretty text-paragraph-sm text-text-sub-600">
              ID proof — Aadhaar card, Indian passport, voter ID, PAN card or driving licence.
              Residence proof — Indian passport, voter ID, electricity bill (not older than three
              months) or domicile certificate with photograph of the addressee.
            </span>
          </Card.Footer>
        </Card.Root>

        <Alert.Root variant="lighter" status="information" size="large">
          <Alert.Content>
            <span className="text-paragraph-sm">
              Ready to join? Registration takes about ten minutes.
            </span>
          </Alert.Content>
          <Alert.Action>
            <Button.Root asChild variant="primary" mode="filled" size="medium">
              <a
                href="https://cybercrime.gov.in/Webform/cyber_volunteer.aspx"
                target="_blank"
                rel="noopener"
              >
                Click here to register
              </a>
            </Button.Root>
          </Alert.Action>
        </Alert.Root>
      </div>
    </Page.Root>
  );
}
