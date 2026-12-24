import type { Metadata } from 'next';
import { ORGANIZATION_ID, SITE_URL, pageMetadata } from '@/lib/seo';
import { SERVICES_HUB_PATH } from '@/lib/services/content';

/**
 * Metadata and JSON-LD shared by every service page. Each page passes its
 * own values (from the content document); the shapes stay identical.
 */

type ServiceSeo = {
  /** e.g. "/services/portfolio-curation" (no trailing slash; Next adds it on Pages). */
  path: string;
  name: string;
  pageTitle: string;
  metaDescription: string;
};

/** Title, description, https canonical, Open Graph and Twitter for a service page. */
export function serviceMetadata({ path, pageTitle, metaDescription }: ServiceSeo): Metadata {
  const base = pageMetadata(path);
  return {
    title: pageTitle,
    description: metaDescription,
    ...base,
    openGraph: { ...base.openGraph, title: pageTitle, description: metaDescription },
    twitter: { ...base.twitter, title: pageTitle, description: metaDescription },
  };
}

type SchemaInput = ServiceSeo & {
  serviceType: string;
  /** A sentence the page shows, describing what the service is. */
  description: string;
  areaServed: { '@type': string; name: string }[];
  faqs: { q: string; a: string }[];
};

/** JSON for a <script> tag; "<" escaped so it can never close the tag early. */
const ldJson = (data: object) => JSON.stringify(data).replace(/</g, '\\u003c');

/**
 * Service, FAQPage and BreadcrumbList JSON-LD for a service page.
 *  - Service.provider points at the one business entity (lib/entities.ts).
 *  - FAQPage is built from the same FAQ list the page renders, so markup and
 *    visible text always match exactly.
 *  - Breadcrumb matches the visible one; "Services" is included only once it
 *    has a page (SERVICES_HUB_PATH), as Google rejects a middle step without a URL.
 * URLs carry the trailing slash, as the live canonical does.
 */
export function ServiceJsonLd({ path, name, serviceType, description, areaServed, faqs }: SchemaInput) {
  const url = `${SITE_URL}${path}/`;

  const service = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}#service`,
    name,
    serviceType,
    description,
    url,
    provider: { '@type': 'FinancialService', '@id': ORGANIZATION_ID, name: 'Aslot Wealth Advisor', url: SITE_URL },
    areaServed,
  };

  const faq = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${url}#faq`,
    url,
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  const crumbs = [
    { name: 'Home', url: `${SITE_URL}/` },
    ...(SERVICES_HUB_PATH ? [{ name: 'Services', url: `${SITE_URL}${SERVICES_HUB_PATH.replace(/\/?$/, '/')}` }] : []),
    { name, url },
  ];
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    '@id': `${url}#breadcrumb`,
    itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: c.url })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(service) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(breadcrumb) }} />
    </>
  );
}
