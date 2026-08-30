import type { Metadata } from 'next';
import ContactDirectory from './ContactDirectory';
import * as Page from '@/components/ui/page';

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'State and Union Territory nodal cyber cell and grievance officers, with the national cyber-fraud helpline 1930.',
};

export default function ContactUsPage() {
  return (
    <Page.Root gap="loose">
      <ContactDirectory />
    </Page.Root>
  );
}
