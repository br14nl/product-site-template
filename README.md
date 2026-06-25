# product-site-template

The forkable Next.js starter for DTG product sites + blogs. **GEO-correct by default** — every
new product gets clean structured data, social tags, robots, and sitemap with no SEO retrofitting.

## Use it
1. Fork/copy this folder for a new product.
2. Edit **`site.config.ts`** (the only file you must touch): name, domain, description, category,
   logo, `sameAs` profiles, private paths, sitemap routes.
3. `npm install && npm run dev`.

Everything else is generated from that config:
- **Organization JSON-LD** on every page (`app/layout.tsx` + `lib/seo.ts`) — the core entity signal.
- **Open Graph + Twitter + canonical** metadata (`app/layout.tsx`).
- **Safe `robots.txt`** (`app/robots.ts`) — private paths Disallowed in the `*` group; training bots in
  self-contained groups; **no bare `Allow:/` inheritance bug**.
- **`sitemap.xml`** (`app/sitemap.ts`) from `routes`.

## Conventions baked in
- **Answer-first content** — open each section with a declarative, self-contained sentence (the strongest
  AI-citation lever), then elaborate. See `app/page.tsx`.
- Server-rendered (the first screen renders without JS — required for crawler/AI reachability).

## Relationship to the Launch Engine
Sites built from this template are robots/sitemap/schema-correct from day one, so the engine's
audit (T04) passes and its deploy recipes (T03/T05) find nothing to fix. The engine's recipes exist to
**retrofit existing/legacy sites** that weren't built from this template.

> TODO (follow-up): MDX blog with answer-first components (TL;DR, question-H2, comparison-table,
> stat-callout) + OG image route.
