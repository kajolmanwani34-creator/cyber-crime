import type { Metadata } from 'next';
import LoginPanel from './LoginPanel';
import PartnerBand from '@/components/PartnerBand';

export const metadata: Metadata = {
  title: 'Volunteer Login',
  description: 'Sign in to the Cyber Crime Volunteers Program.',
};

export default function VolunteerLoginPage() {
  return (
    <>
      <div className="flex flex-col items-start gap-5 px-6 pt-9 pb-15">
        <LoginPanel />
      </div>
      <PartnerBand />
    </>
  );
}
