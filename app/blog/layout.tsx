import type { ReactNode } from 'react';

export default function BlogLayout({ children }: { children: ReactNode }) {
  return (
    <article style={{ maxWidth: 720, margin: '0 auto', padding: '56px 24px', fontFamily: 'system-ui, sans-serif', lineHeight: 1.65 }}>
      {children}
    </article>
  );
}
