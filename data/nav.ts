// Navigation model. In the design canvas every screen was one `nav` state
// value; here each becomes a real route.

export type MenuChild = { label: string; href: string; external?: boolean };
export type MenuEntry = {
  label: string;
  href?: string;
  external?: boolean;
  children?: MenuChild[];
};
export type NavItem = { label: string; href: string; menu?: MenuEntry[] };

export const NAV: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Report Crime', href: '/report-crime' },
  { label: 'Track Complaint', href: '/track-complaint' },
  {
    label: 'Suspect',
    href: '/suspect',
    menu: [
      {
        label: 'Suspect Repository',
        children: [
          { label: 'Check Suspect (mobile, email, etc.)', href: '/suspect/check' },
          { label: 'Check Suspect (Website/App)', href: '/suspect/check-website' },
        ],
      },
      {
        label: 'Report Suspect',
        children: [
          { label: 'Report Suspect to I4C', href: '/suspect/report' },
          { label: 'Report Abuse to Social Media', href: '/suspect/report-abuse' },
          {
            label: 'Know your Mobile connections - TAFCOP',
            href: 'https://tafcop.sancharsaathi.gov.in/telecomUser/',
            external: true,
          },
        ],
      },
      { label: 'File an Appeal with GAC', href: 'https://gac.gov.in/', external: true },
    ],
  },
  { label: 'AI Fraud', href: '/ai-fraud' },
  {
    label: 'Resources',
    href: '/resources',
    menu: [
      { label: 'FAQ', href: '/resources/faq' },
      { label: 'Advisories', href: '/resources/advisories' },
      { label: 'AI Fraud Analysis', href: '/ai-fraud' },
      { label: 'Cyber Safety Tips', href: '/resources/cyber-safety-tips' },
      { label: 'Cyber Awareness', href: '/resources/cyber-awareness' },
      {
        label: 'Media Gallery',
        children: [
          { label: 'Photo Gallery', href: '/resources/gallery/photos' },
          { label: 'Video Gallery', href: '/resources/gallery/videos' },
          { label: 'Radio Jingles', href: '/resources/gallery/radio-jingles' },
        ],
      },
      { label: 'Daily Digest', href: '/resources/daily-digest' },
      { label: 'Training Resources', href: '/resources/training' },
      { label: 'Screen Reader', href: 'https://www.nvaccess.org/download/', external: true },
      {
        label: 'RTI Public Notices',
        href: 'https://cybercrime.gov.in/UploadMedia/PublicNotice.pdf',
        external: true,
      },
      {
        label: 'CPGRAMS Public Notices',
        href: 'https://cybercrime.gov.in/UploadMedia/PublicNotice_CPGRAMS.pdf',
        external: true,
      },
    ],
  },
  {
    label: 'Cyber Volunteer',
    href: '/cyber-volunteer',
    menu: [
      { label: 'Cyber Volunteer Concept', href: '/cyber-volunteer' },
      { label: 'Terms & Conditions', href: '/cyber-volunteer/terms' },
      { label: 'Register as a volunteer', href: '/cyber-volunteer/register' },
      { label: 'What is Unlawful Content', href: '/cyber-volunteer/unlawful-content' },
      { label: 'Login', href: '/cyber-volunteer/login' },
    ],
  },
  { label: 'Contact Us', href: '/contact-us' },
];

/** Section hubs list every leaf under a menu. */
export type HubLink = { label: string; group: string; href: string; external: boolean };

export function hubLinks(sectionHref: string): HubLink[] {
  const item = NAV.find((n) => n.href === sectionHref);
  const out: HubLink[] = [];
  (item?.menu ?? []).forEach((entry) => {
    if (entry.children) {
      entry.children.forEach((c) =>
        out.push({ label: c.label, group: entry.label, href: c.href, external: !!c.external }),
      );
      return;
    }
    out.push({
      label: entry.label,
      group: '',
      href: entry.href ?? sectionHref,
      external: !!entry.external,
    });
  });
  return out;
}

export const HUB_BLURB: Record<string, string> = {
  '/suspect':
    'Check an identifier against the suspect repository, or report a suspect, website, app or social-media account to I4C.',
  '/resources':
    'Advisories, safety tips, awareness material, daily digests and training resources published on the portal.',
  '/cyber-volunteer':
    'Join the Cyber Crime Volunteers Program — read the concept note, terms and conditions, and register or sign in.',
};

/** The "What's New" marquee above the fold on the home page. */
export const TICKER: { label: string; href: string }[] = [
  { label: 'NEW — CPGRAMS Public Notices', href: '/resources/advisories' },
  { label: 'NEW — Public Notice regarding RTI', href: '/resources/advisories' },
  {
    label:
      'I4C and IndiaAI invite innovators, researchers and entrepreneurs to the CyberGuard AI Hackathon',
    href: '/resources/cyber-awareness',
  },
  {
    label: 'Suspect Repository — search identifiers of cyber criminals on NCRP',
    href: '/suspect/check',
  },
  {
    label:
      'Report Suspect — report website URLs, WhatsApp numbers, phone numbers, email IDs and social media URLs',
    href: '/suspect/report',
  },
  {
    label:
      'Important alert: fake mails impersonating officials of I4C, Intelligence Bureau and Delhi Police are FAKE',
    href: '/resources/advisories',
  },
];

export const FOOTER_COLUMNS: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: 'Report',
    links: [
      { label: 'Report Crime', href: '/report-crime' },
      { label: 'Track Complaint', href: '/track-complaint' },
      { label: 'Report a Suspect', href: '/suspect/report' },
      { label: 'Report Abuse', href: '/suspect/report-abuse' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'FAQ', href: '/resources/faq' },
      { label: 'Advisories', href: '/resources/advisories' },
      { label: 'AI Fraud Analysis', href: '/ai-fraud' },
      { label: 'Cyber Safety Tips', href: '/resources/cyber-safety-tips' },
      { label: 'Daily Digest', href: '/resources/daily-digest' },
    ],
  },
  {
    title: 'Portal',
    links: [
      { label: 'Contact Us', href: '/contact-us' },
      { label: 'Cyber Volunteer', href: '/cyber-volunteer' },
      { label: 'Website Policies', href: '/policies' },
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Disclaimer', href: '/disclaimer' },
    ],
  },
];

export const FOOTER_SOCIALS = [
  { name: 'X', key: 'x', href: 'https://x.com/Cyberdost' },
  { name: 'Facebook', key: 'facebook', href: 'https://www.facebook.com/CyberDostI4C' },
  { name: 'YouTube', key: 'youtube', href: 'https://www.youtube.com/@cyberdosti4c' },
  { name: 'Instagram', key: 'instagram', href: 'https://www.instagram.com/cyberdosti4c' },
  { name: 'LinkedIn', key: 'linkedin', href: 'https://www.linkedin.com/company/cyberdosti4c' },
] as const;

export const PARTNER_LOGOS = [
  { key: 'cert-in', name: 'CERT-In' },
  { key: 'india-gov', name: 'india.gov.in' },
  { key: 'cyber-dost', name: 'Cyber Dost' },
  { key: 'cytrain', name: 'CyTrain — NCRB' },
  { key: 'isea', name: 'ISEA Phase II' },
  { key: 'karmayogi', name: 'Karmayogi Bharat' },
].map((l) => ({ name: l.name, id: 'logo-' + l.key, altId: 'logo-' + l.key + '-b' }));

export const LANGS = [
  { code: 'EN', key: 'en', native: 'English', english: 'English', dev: false },
  { code: 'HI', key: 'hi', native: 'हिन्दी', english: 'Hindi', dev: true },
];

export const LAST_UPDATED = '24 August 2026, 16:30 IST';
