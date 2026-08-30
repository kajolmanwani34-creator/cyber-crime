import type { Metadata } from 'next';
import StubPage from '@/components/StubPage';

export const metadata: Metadata = { title: 'Website Policies' };

export default function PoliciesPage() {
  return (
    <StubPage
      title="Website policies"
      blurb="Terms of use, copyright, hyperlinking and content-review policies for the portal."
    />
  );
}
