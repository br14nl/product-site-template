// The ONE file you edit when forking this template for a new product.
// Everything downstream — schema, OG tags, robots.txt, sitemap.xml — is generated from it,
// so a new product is GEO-correct by default (no per-site SEO retrofitting needed).

export interface SiteConfig {
  name: string;
  domain: string; // bare host, e.g. "acme.com"
  description: string; // one line — feeds <meta description> + Open Graph
  category: string; // e.g. "AI video tool" — feeds SoftwareApplication schema
  logoPath: string; // e.g. "/logo.png" (relative to the domain)
  sameAs: string[]; // brand-OWNED profile URLs (LinkedIn, X, Crunchbase…)
  privatePaths: string[]; // kept out of search (robots + should also be auth-gated)
  blockTrainingBots: boolean; // opt out of GPTBot/ClaudeBot/Google-Extended training
  routes: string[]; // paths included in sitemap.xml
}

export const site: SiteConfig = {
  name: 'Acme',
  domain: 'acme.com',
  description: 'Acme — the simplest way to do the thing.',
  category: 'SaaS',
  logoPath: '/logo.png',
  sameAs: [],
  privatePaths: ['/admin/', '/account/', '/login/', '/dashboard/'],
  blockTrainingBots: true,
  routes: ['/'],
};
