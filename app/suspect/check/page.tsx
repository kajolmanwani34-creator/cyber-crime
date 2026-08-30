import type { Metadata } from 'next';
import SuspectSearchPage from '@/components/SuspectSearchPage';

export const metadata: Metadata = {
  title: 'Check Suspect',
  description:
    'Search a mobile number, e-mail, bank account, social media handle or UPI ID against the suspect repository.',
};

export default function CheckSuspectPage() {
  return <SuspectSearchPage web={false} />;
}
