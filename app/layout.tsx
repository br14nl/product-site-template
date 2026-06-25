import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { site } from '../site.config';
import { organizationJsonLd } from '../lib/seo';

// OG + Twitter + canonical are derived from site.config — set once, correct everywhere.
export const metadata: Metadata = {
  metadataBase: new URL(`https://${site.domain}`),
  title: { default: site.name, template: `%s · ${site.name}` },
  description: site.description,
  openGraph: { title: site.name, description: site.description, url: '/', siteName: site.name, type: 'website' },
  twitter: { card: 'summary_large_image', title: site.name, description: site.description },
  alternates: { canonical: '/' },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        {/* Organization JSON-LD — emitted on every page. */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd()) }} />
        {children}
      </body>
    </html>
  );
}
