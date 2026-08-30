import type { Metadata } from 'next';
import Gallery from '@/components/Gallery';

export const metadata: Metadata = { title: 'Radio Jingles' };

export default function GalleryPage() {
  return <Gallery kind="radio-jingles" />;
}
