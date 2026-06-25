import type { MDXComponents } from 'mdx/types';
import { TLDR, StatCallout, ComparisonTable, ArticleMeta } from './components/answer-first';

// Makes the answer-first kit available to every .mdx file without per-file imports,
// and gives base elements readable defaults.
export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h1: (props) => <h1 style={{ fontSize: 30, lineHeight: 1.2 }} {...props} />,
    h2: (props) => <h2 style={{ fontSize: 22, marginTop: 32 }} {...props} />,
    p: (props) => <p style={{ margin: '14px 0' }} {...props} />,
    TLDR,
    StatCallout,
    ComparisonTable,
    ArticleMeta,
    ...components,
  };
}
