import practiceAreas from '../data/practice-areas.json';
import attorneys from '../data/attorneys.json';
import team from '../data/team.json';
import faqs from '../data/faqs.json';
import blog from '../data/blog.json';
import pages from '../data/pages.json';

export const SITE = {
  name: 'Douglass & Runger, PLLC',
  short: 'Douglass & Runger',
  phone: '(901)-388-5805',
  phoneHref: 'tel:9013885805',
  email: 'contact@douglassrunger.com',
  address: '2865 Summer Oaks Dr, Bartlett, TN',
  street: '2865 Summer Oaks Dr',
  city: 'Bartlett',
  region: 'TN',
  hours: 'Mon-Fri 9:00AM - 5:00PM',
  mapUrl: 'https://maps.app.goo.gl/qHmKwpCqFzcy9iDJA',
  facebook: 'https://www.facebook.com/douglassrunger',
  linkedin: 'https://www.linkedin.com/company/douglassrunger/',
  logo: '/wp-content/uploads/2021/12/Douglass-Runger-Logo-White-e1726522160336.png',
  // Analytics / ads — fill in when ready
  ga4: '',
  googleAds: '',
};

export type PracticeArea = (typeof practiceAreas)[number];
export type Attorney = (typeof attorneys)[number];

export const ALL_PRACTICE = practiceAreas as PracticeArea[];
export const ATTORNEYS = attorneys as Attorney[];
export const TEAM = team;
export const FAQS = faqs;
export const BLOG = blog;
export const PAGES = pages as Record<string, { title: string; seo: { title: string; description: string }; body: string }>;

// Display order on the live site
export const ATTORNEY_ORDER = [
  'curtis-a-runger', 'matthew-a-rhoads', 'josh-a-wallis', 'jim-hivner',
  'campbell-h-lewis', 'jonathan-e-collins', 'sarah-e-schnautz', 'jodi-bishop-runger',
];
export const ATTORNEYS_SORTED = ATTORNEY_ORDER.map((s) => ATTORNEYS.find((a) => a.slug === s)!).filter(Boolean);

export const STAFF_ORDER = [
  'dan-ryu', 'heather-kee', 'heather-barrett', 'chris-knudsen', 'crystal-mcdaniel', 'whitney-vinson', 'kacie-dunn',
  'samantha-davis', 'ashley-green', 'ainsley-pettit', 'lindsey-signaigo', 'zach-sigler', 'bridget-lee', 'maddie-wibiral',
  'amy-hill', 'emily-norton', 'cameron-twele', 'angela-porter', 'emilio-suarez', 'andres-chavez', 'lee-clement',
];
export const STAFF_SORTED = [
  ...STAFF_ORDER.map((s) => TEAM.find((t) => t.slug === s)).filter(Boolean),
  ...TEAM.filter((t) => !STAFF_ORDER.includes(t.slug)),
] as typeof TEAM;

export const AREAS = {
  'family-law': { label: 'Family Law', hub: 'family-law', faq: '/family-law-faqs/', icon: '/wp-content/uploads/2023/12/icon-famlaw.svg' },
  'probate-law': { label: 'Probate Law', hub: 'probate-law', faq: '/probate-faqs/', icon: '/wp-content/uploads/2023/12/icon-problaw.svg' },
  'estate-planning': { label: 'Estate Planning', hub: 'estate-planning', faq: '/estate-planning-faqs/', icon: '/wp-content/uploads/2023/12/icon-estplan.svg' },
  'business-law': { label: 'Business Law', hub: 'business-law', faq: '', icon: '' },
  'elder-law': { label: 'Elder Law', hub: 'elder-law', faq: '', icon: '' },
} as const;
export type AreaKey = keyof typeof AREAS;

export const practice = (slug: string) => ALL_PRACTICE.find((p) => p.slug === slug);
export const attorney = (slug: string) => ATTORNEYS.find((a) => a.slug === slug);
export const faq = (slug: string) => FAQS.find((f) => f.slug === slug);

export function primaryArea(p: PracticeArea): AreaKey {
  const a = p.area.filter((x) => x !== 'head' && x !== 'medicaid-planning');
  return (a.find((x) => x in AREAS) as AreaKey) || 'family-law';
}

export function practicesInArea(area: string) {
  return ALL_PRACTICE.filter((p) => p.area.includes(area) && p.slug !== AREAS[area as AreaKey]?.hub).sort((a, b) =>
    a.title.localeCompare(b.title),
  );
}

export function faqsInArea(area: string) {
  return FAQS.filter((f) => f.area.includes(area)).sort((a, b) => a.title.localeCompare(b.title));
}

export function blogsInArea(area: string, n = 9) {
  return BLOG.filter((b) => b.area.includes(area)).slice(0, n);
}

export function practicesForAttorney(slug: string) {
  return ALL_PRACTICE.filter((p) => p.attorneys.includes(slug)).sort((a, b) => a.title.localeCompare(b.title));
}

export function excerpt(s: string, n = 120) {
  const t = (s || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
  return t.length > n ? t.slice(0, n).replace(/\s+\S*$/, '') + '...' : t;
}

export function fmtDate(d: string) {
  return new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}

export const TESTIMONIALS = [
  {
    quote:
      'If I could give a million stars, I surely would. The Douglass & Runger staff was courteous and very prompt…When I needed them, they were very responsive, whether by phone or email. I told the team I wanted to be divorced before my 41st birthday, and they made it happen a month and 1 day before.',
    name: 'Clive S',
  },
  { quote: 'Knowledgeable, honest, and fair in the way they treated me.', name: 'Kristin M.' },
  { quote: 'I was very impressed with Campbell Lewis and our strategy session. Definitely signing up!', name: 'Olivia' },
];

export const ACCOLADES = [
  {
    title: 'Douglass & Runger, PLLC Named to 2025 Inc. 5000 List',
    href: '/blog/douglass-runger-pllc-named-to-2025-inc-5000-list/',
    img: '/wp-content/uploads/2025/08/inc-5000-color-medallion-logo-300x300.png',
    alt: 'inc 5000 medallion',
    text: '',
  },
  {
    title: '2025 Quality Business Award – Best Estate Planning Lawyer Bartlett Tennessee',
    href: '/blog/2025-quality-business-award/',
    img: '/wp-content/uploads/2025/03/2025-Quality-business-awards-logo-300x293.png',
    alt: '2025 Quality business awards logo',
    text: 'At Douglass & Runger, PLLC, we’ve always prioritized one thing above all else: delivering exceptional service to our clients.',
  },
  {
    title: 'Douglass & Runger, PLLC – Bartlett’s Best Family Law Attorneys Honored with 2025 Quality Business Award',
    href: '/blog/bartletts-best-family-law-attorneys-2025-business-award/',
    img: '/wp-content/uploads/2025/03/2025-Quality-business-awards-logo-300x293.png',
    alt: '2025 Quality business awards logo',
    text: 'Douglass & Runger, PLLC, earns the 2025 Quality Business Award as Bartlett, Tennessee’s top family law attorneys. Discover why their expertise, compassion, and commitment to excellence make them the trusted choice for divorce, custody, and family legal matters.',
  },
  {
    title: 'Awarded 14th Fastest-Growing Law Firm in 2023',
    href: '/blog/fastest-growing-law-firm-2023/',
    img: '/wp-content/uploads/2023/12/2023_lf500_winner_seal_sized-227x300-1.webp',
    alt: 'douglass runger 2023 law firm 500 winner logo, fastest growing law firm',
    text: 'We are proud to announce that Douglass & Runger, PLLC has been honored by Law Firm 500 as the 14th fastest growing law firm in the nation for 2023. This prestigious accolade is a testament to our unwavering commitment to our clients in the domains of family law, probate, and estate planning over the past three years.',
  },
];

export const DISCLAIMER =
  'DISCLAIMER: Douglass & Runger, PLLC is a law firm serving family law, probate, estate planning and business clients in the greater Memphis area, including Arlington, Bartlett, Collierville, Cordova, Germantown, Lakeland, in addition to the surrounding counties, including, but not limited to, Chester County, Fayette County, Hardin County, Hardemann County, Lauderdale County, Madison County and Tipton County Tennessee. The information contained herein is for informational purposes only and should not be construed as legal or tax advice. The transmission or receipt of any information on this website is not intended to, nor does it create an attorney-client relationship. If you have any questions or would like to set up a case evaluation to discuss your matter, please contact us at help@douglassrunger.com. All rights reserved.';

const SHORT: Record<string, string> = {
  'curtis-a-runger': 'Curtis Runger', 'matthew-a-rhoads': 'Matthew Rhoads', 'josh-a-wallis': 'Josh Wallis', 'jim-hivner': 'Jim Hivner',
  'campbell-h-lewis': 'Campbell Lewis', 'jonathan-e-collins': 'Jonathan Collins', 'sarah-e-schnautz': 'Sarah Schnautz', 'jodi-bishop-runger': 'Jodi Bishop-Runger',
};
export const shortName = (a: { slug: string; name: string }) => SHORT[a.slug] || a.name;
