// Answer-first content kit — the GEO/AI-citation building blocks. Use these in blog MDX
// so every post leads with a self-contained answer, surfaces sourced stats, and emits
// Article schema with an honest "last updated" date.
import type { ReactNode } from 'react';

export function TLDR({ children }: { children: ReactNode }) {
  return (
    <aside style={{ borderLeft: '4px solid #4338ca', background: '#f5f5ff', padding: '12px 16px', borderRadius: 8, margin: '18px 0' }}>
      <strong style={{ color: '#4338ca' }}>TL;DR </strong>
      {children}
    </aside>
  );
}

export function StatCallout({ stat, source }: { stat: string; source: string }) {
  return (
    <p style={{ fontSize: 18, margin: '18px 0', padding: '10px 0', borderTop: '1px solid #eee', borderBottom: '1px solid #eee' }}>
      <b>{stat}</b> <span style={{ color: '#777', fontSize: 13 }}>— {source}</span>
    </p>
  );
}

export function ComparisonTable({ headers, rows }: { headers: string[]; rows: string[][] }) {
  return (
    <table style={{ borderCollapse: 'collapse', width: '100%', margin: '18px 0', fontSize: 14 }}>
      <thead>
        <tr>{headers.map((h, i) => <th key={i} style={{ textAlign: 'left', borderBottom: '2px solid #ddd', padding: '8px 10px' }}>{h}</th>)}</tr>
      </thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={i}>{r.map((c, j) => <td key={j} style={{ borderBottom: '1px solid #eee', padding: '8px 10px' }}>{c}</td>)}</tr>
        ))}
      </tbody>
    </table>
  );
}

export function ArticleMeta({ title, datePublished, dateModified, author }: { title: string; datePublished: string; dateModified?: string; author?: string }) {
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    datePublished,
    dateModified: dateModified ?? datePublished,
    ...(author ? { author: { '@type': 'Person', name: author } } : {}),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <p style={{ color: '#777', fontSize: 13 }}>Last updated {dateModified ?? datePublished}</p>
    </>
  );
}
