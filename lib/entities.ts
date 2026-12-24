import { EMAIL } from '@/lib/site';
import { ORGANIZATION_ID, SITE_URL } from '@/lib/seo';
import pragneshImage from '@/assets/services/team-pragnesh.jpg';
import seemaImage from '@/assets/services/team-seema.jpg';
import ishanImage from '@/assets/services/team-ishan.jpg';

/**
 * Who is behind the site, as one JSON-LD graph: the business plus the three
 * people. Rendered once in app/layout.tsx, so every page carries the same
 * entity; page schema (Service, etc.) points at it by @id.
 *
 * Keep every value equal to what the site shows:
 *  - phone, email, address: ContactSection and the footer
 *  - ARN-126127: footer badge, Regulatory Information page
 *  - names, roles and credentials: "Meet Our Team" (AboutSection) and the
 *    service pages' "The people" panel
 *  - LIC agent code: the service pages' disclosure
 */

const abs = (src: string) => (src.startsWith('http') ? src : `${SITE_URL}${src}`);

export const PERSON_IDS = {
  pragnesh: `${SITE_URL}/#pragnesh-aslot`,
  seema: `${SITE_URL}/#seema-aslot`,
  ishan: `${SITE_URL}/#ishan-aslot`,
} as const;

const organization = {
  '@type': 'FinancialService',
  '@id': ORGANIZATION_ID,
  name: 'Aslot Wealth Advisor',
  alternateName: 'Aslot Wealth',
  description:
    'Personalised investment management and wealth advisory services in Surat, practising since 1989.',
  url: SITE_URL,
  logo: {
    '@type': 'ImageObject',
    url: `${SITE_URL}/web-app-manifest-512x512.png`,
    width: 512,
    height: 512,
  },
  image: `${SITE_URL}/web-app-manifest-512x512.png`,
  telephone: '+91-9328826939',
  email: EMAIL,
  address: {
    '@type': 'PostalAddress',
    streetAddress:
      '9, Gr. Floor, West Side, Vishwakarma Society, b/h Vishwakarma Temple, Nr. ITC Building, Majura Gate',
    addressLocality: 'Surat',
    addressRegion: 'Gujarat',
    postalCode: '395002',
    addressCountry: 'IN',
  },
  geo: { '@type': 'GeoCoordinates', latitude: 21.1817, longitude: 72.8195 },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '10:30',
      closes: '19:00',
    },
  ],
  /* AMFI registration, as shown in the footer badge. */
  identifier: {
    '@type': 'PropertyValue',
    propertyID: 'AMFI ARN',
    name: 'AMFI-registered Mutual Fund Distributor',
    value: 'ARN-126127',
  },
  priceRange: '₹₹₹',
  foundingDate: '1989',
  founder: { '@id': PERSON_IDS.pragnesh },
  employee: [{ '@id': PERSON_IDS.pragnesh }, { '@id': PERSON_IDS.seema }, { '@id': PERSON_IDS.ishan }],
  areaServed: { '@type': 'State', name: 'Gujarat' },
  /* The business's own profiles only (personal profiles sit on the Person). */
  sameAs: ['https://www.instagram.com/aslotwealth'],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Wealth Management Services',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Goal-Aligned Portfolio Planning',
          description: 'Asset allocation based on life and business objectives',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Long-Term Investment Management',
          description: 'Disciplined compounding and tax-efficient strategies',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Risk Management',
          description: 'Portfolio monitoring, rebalancing, and transparent reporting',
        },
      },
    ],
  },
};

const people = [
  {
    '@type': 'Person',
    '@id': PERSON_IDS.pragnesh,
    name: 'Pragnesh Aslot',
    givenName: 'Pragnesh',
    familyName: 'Aslot',
    jobTitle: 'Founder',
    image: abs(pragneshImage.src),
    worksFor: { '@id': ORGANIZATION_ID },
  },
  {
    '@type': 'Person',
    '@id': PERSON_IDS.seema,
    name: 'Seema Aslot',
    givenName: 'Seema',
    familyName: 'Aslot',
    jobTitle: 'Risk & Protection',
    description: 'Insurance desk since 1991',
    image: abs(seemaImage.src),
    worksFor: { '@id': ORGANIZATION_ID },
    identifier: { '@type': 'PropertyValue', propertyID: 'LIC agent code', value: 'LIC070752863' },
  },
  {
    '@type': 'Person',
    '@id': PERSON_IDS.ishan,
    name: 'Ishan Aslot',
    givenName: 'Ishan',
    familyName: 'Aslot',
    description: 'Steering the legacy to new age tech driven wealth management',
    image: abs(ishanImage.src),
    worksFor: { '@id': ORGANIZATION_ID },
    sameAs: ['https://www.linkedin.com/in/ishan-aslot/'],
  },
];

/** The whole entity graph, ready for a <script type="application/ld+json">. */
export const entityJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [organization, ...people],
};
