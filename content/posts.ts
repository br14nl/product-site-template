// Blog post registry. Add an entry here when you add app/blog/<slug>/page.mdx —
// the index and sitemap read from this list.
export interface Post {
  slug: string;
  title: string;
  date: string; // YYYY-MM-DD
  excerpt: string;
}

export const posts: Post[] = [
  {
    slug: 'ai-ugc-playbook',
    title: 'The AI-UGC Ad Playbook (2026)',
    date: '2026-06-26',
    excerpt: 'What AI-UGC is, when it beats studio UGC, and the creative levers that move ROAS.',
  },
];
