import type { Metadata } from 'next';
import Gallery from '@/components/Gallery';

export const metadata: Metadata = { title: 'Video Gallery' };

export default function GalleryPage() {
  return <Gallery kind="videos" />;
}
