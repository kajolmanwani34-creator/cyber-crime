import type { Metadata } from 'next';
import StubPage from '@/components/StubPage';

export const metadata: Metadata = { title: 'Privacy Policy' };

export default function PrivacyPage() {
  return (
    <StubPage
      title="Privacy policy"
      blurb="How personal information submitted with a complaint is collected, stored and shared."
    />
  );
}
