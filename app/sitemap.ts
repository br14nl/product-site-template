import type { MetadataRoute } from 'next';
import { site } from '../site.config';
import { posts } from '../content/posts';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = site.routes.map((r) => ({ url: `https://${site.domain}${r}`, lastModified: new Date() }));
  const blogRoutes = posts.map((p) => ({ url: `https://${site.domain}/blog/${p.slug}`, lastModified: new Date(p.date) }));
  return [...staticRoutes, { url: `https://${site.domain}/blog`, lastModified: new Date() }, ...blogRoutes];
}
