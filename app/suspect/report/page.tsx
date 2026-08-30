import type { Metadata } from 'next';
import ReportSuspectForm from './ReportSuspectForm';
import * as Alert from '@/components/ui/alert';
import * as Page from '@/components/ui/page';
import { Icon } from '@/components/ui/icon';
import { glyph } from '@/components/ui/glyph';

export const metadata: Metadata = {
  title: 'Report a Suspect to I4C',
  description:
    'Report suspicious website URLs, WhatsApp numbers, phone numbers, email IDs, SMS headers and social media URLs to the Indian Cyber Crime Coordination Centre.',
};

export default function ReportSuspectPage() {
  return (
    <Page.Root width="form">
      <Page.Header
        title="Report a suspect to I4C"
        blurb="For quick reporting of attempts to commit cyber crime using suspicious website URLs, WhatsApp numbers, Telegram handles, phone numbers, email IDs, SMS headers and social media URLs. Reports build a repository for analysis and monitoring."
      />

      <Alert.Root status="error" variant="lighter" size="large">
        <Alert.Icon as={Icon} d={glyph.warning} />
        <Alert.Content>
          <span className="text-pretty">
            If you have become a victim of cyber crime, report it immediately as a complaint or call
            the national helpline 1930.
          </span>
        </Alert.Content>
      </Alert.Root>

      <ReportSuspectForm />
    </Page.Root>
  );
}
