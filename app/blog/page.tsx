import Link from 'next/link';
import { posts } from '../../content/posts';

export const metadata = { title: 'Blog' };

export default function BlogIndex() {
  return (
    <>
      <h1>Blog</h1>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {posts.map((p) => (
          <li key={p.slug} style={{ margin: '18px 0' }}>
            <Link href={`/blog/${p.slug}`} style={{ fontSize: 18 }}>{p.title}</Link>
            <div style={{ color: '#777', fontSize: 14 }}>{p.date} · {p.excerpt}</div>
          </li>
        ))}
      </ul>
    </>
  );
}
