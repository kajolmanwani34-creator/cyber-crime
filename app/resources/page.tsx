import type { Metadata } from 'next';
import SectionHub from '@/components/SectionHub';

export const metadata: Metadata = { title: 'Resources' };

export default function ResourcesHubPage() {
  return <SectionHub title="Resources" href="/resources" eyebrow="Resources" />;
}
