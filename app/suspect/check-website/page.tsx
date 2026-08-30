import type { Metadata } from 'next';
import SuspectSearchPage from '@/components/SuspectSearchPage';

export const metadata: Metadata = {
  title: 'Check Suspect — Website or App',
  description: 'Search a website URL or mobile app name against the suspect repository.',
};

export default function CheckSuspectWebPage() {
  return <SuspectSearchPage web />;
}
