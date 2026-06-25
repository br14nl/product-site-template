import { site } from '../site.config';

const base = () => `https://${site.domain}`;

/** Organization entity — the core signal that resolves the brand for Google + LLMs. */
export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: site.name,
    url: base(),
    ...(site.logoPath ? { logo: base() + site.logoPath } : {}),
    ...(site.sameAs.length ? { sameAs: site.sameAs } : {}),
  };
}

/** SoftwareApplication — for SaaS product/pricing pages. */
export function softwareApplicationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: site.name,
    description: site.description,
    applicationCategory: site.category,
    url: base(),
  };
}
