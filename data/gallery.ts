export type GalleryKind = 'photos' | 'videos' | 'radio-jingles';

export const GALLERY_TABS: { key: GalleryKind; label: string; href: string }[] = [
  { key: 'photos', label: 'Photos', href: '/resources/gallery/photos' },
  { key: 'videos', label: 'Videos', href: '/resources/gallery/videos' },
  { key: 'radio-jingles', label: 'Radio jingles', href: '/resources/gallery/radio-jingles' },
];

export const GALLERY_META: Record<GalleryKind, { title: string; subtitle: string }> = {
  photos: {
    title: 'Photo gallery',
    subtitle: 'Photographs published by I4C on the National Cyber Crime Reporting Portal.',
  },
  videos: {
    title: 'Video gallery',
    subtitle: 'Awareness videos published by I4C on the National Cyber Crime Reporting Portal.',
  },
  'radio-jingles': {
    title: 'Radio jingles',
    subtitle: 'Radio jingles published by I4C on the National Cyber Crime Reporting Portal.',
  },
};

export const PHOTOS = [
  {
    slotId: 'pho-1',
    src: 'https://cybercrime.gov.in/images/photoGallery/img5.png',
    title: 'Online Workshop with all States/UTs, conducted by I4C.',
  },
  {
    slotId: 'pho-2',
    src: 'https://cybercrime.gov.in/images/photoGallery/img6.jpg',
    title: 'Meeting with the LEA & Banks, conducted by I4C.',
  },
  {
    slotId: 'pho-3',
    src: 'https://cybercrime.gov.in/images/photoGallery/img7.jpg',
    title: 'Cyber aweness book launch by Union Home Secretary.',
  },
];

export const VIDEOS = [
  { slotId: 'vid-1', title: 'How digital arrest scams work', meta: '2:40' },
  { slotId: 'vid-2', title: 'Golden hour — why 1930 matters', meta: '1:55' },
  { slotId: 'vid-3', title: 'Spotting a fake investment app', meta: '3:20' },
  { slotId: 'vid-4', title: 'Protecting children online', meta: '3:10' },
  { slotId: 'vid-5', title: 'Safe social media settings', meta: '2:05' },
  { slotId: 'vid-6', title: 'Recognising phishing messages', meta: '2:30' },
  { slotId: 'vid-7', title: 'Mule accounts explained', meta: '4:00' },
  { slotId: 'vid-8', title: 'Reporting a suspect to I4C', meta: '1:40' },
];

export const JINGLES = [
  { title: 'Never share your OTP', meta: 'Hindi · All India Radio', length: '0:45' },
  { title: 'Report fraud on 1930', meta: 'English · FM network', length: '0:30' },
  { title: 'Safe UPI habits', meta: 'Marathi · Regional', length: '0:45' },
  { title: 'Beware of fake job offers', meta: 'Tamil · Regional', length: '0:50' },
  { title: 'Digital arrest is a scam', meta: 'Bengali · Regional', length: '1:00' },
  { title: 'Protecting children online', meta: 'Hindi · All India Radio', length: '0:55' },
];
