import type { Metadata } from 'next';
import StubPage from '@/components/StubPage';

export const metadata: Metadata = { title: 'Disclaimer' };

export default function DisclaimerPage() {
  return (
    <StubPage
      title="Disclaimer"
      blurb="The basis on which information published on this portal may be relied upon."
    />
  );
}
