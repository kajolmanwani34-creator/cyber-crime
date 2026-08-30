import type { Metadata } from 'next';
import Gallery from '@/components/Gallery';

export const metadata: Metadata = { title: 'Photo Gallery' };

export default function GalleryPage() {
  return <Gallery kind="photos" />;
}
