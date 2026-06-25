import type { MetadataRoute } from 'next';
import { site } from '../site.config';

export default function sitemap(): MetadataRoute.Sitemap {
  return site.routes.map((r) => ({ url: `https://${site.domain}${r}`, lastModified: new Date() }));
}
