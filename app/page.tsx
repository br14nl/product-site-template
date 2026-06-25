import { site } from '../site.config';

// Answer-first by convention: open each section with a declarative, self-contained
// statement (the strongest GEO/AI-citation lever), then elaborate.
export default function Home() {
  return (
    <main style={{ maxWidth: 720, margin: '0 auto', padding: '64px 24px', fontFamily: 'system-ui, sans-serif', lineHeight: 1.6 }}>
      <h1>{site.name}</h1>
      <p>{site.description}</p>
      <h2>What is {site.name}?</h2>
      <p>
        {site.name} is a {site.category.toLowerCase()} that helps you do the thing faster. Replace this with a
        declarative, entity-complete opening sentence, then elaborate below.
      </p>
    </main>
  );
}
