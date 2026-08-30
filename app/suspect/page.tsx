import type { Metadata } from 'next';
import SectionHub from '@/components/SectionHub';

export const metadata: Metadata = { title: 'Suspect' };

export default function SuspectHubPage() {
  return <SectionHub title="Suspect" href="/suspect" eyebrow="Suspect repository" />;
}
