import type { MetadataRoute } from 'next';
import { site } from '../site.config';

// Generates a SAFE robots.txt from config: private paths Disallowed in the * group,
// training bots opted out in self-contained groups (no bare "Allow: /" inheritance bug).
export default function robots(): MetadataRoute.Robots {
  const rules: MetadataRoute.Robots['rules'] = [{ userAgent: '*', disallow: site.privatePaths }];
  if (site.blockTrainingBots) {
    for (const bot of ['GPTBot', 'ClaudeBot', 'Google-Extended']) rules.push({ userAgent: bot, disallow: '/' });
  }
  return { rules, sitemap: `https://${site.domain}/sitemap.xml` };
}
