import Link from 'next/link';
import { ServiceStatus } from '@/components/service-status';

const principles = [
  {
    number: '01',
    title: 'Your knowledge stays yours',
    description:
      'Every future retrieval path is designed around verified ownership checks, not client-supplied identity.'
  },
  {
    number: '02',
    title: 'Answers need receipts',
    description:
      'Responses are planned to cite the specific source passages that support them, or say when evidence is missing.'
  },
  {
    number: '03',
    title: 'Small services, clear roles',
    description:
      'A web workspace, API, and Python AI service each own a defined boundary in the system.'
  }
];

export default function HomePage() {
  return (
    <main className="shell">
      <header className="topbar">
        <Link className="brand" href="/" aria-label="Northstar home">
          <span className="brand-mark" aria-hidden="true">N</span>
          <span>northstar<span className="brand-period">.</span></span>
        </Link>
        <span className="phase-label"><span className="status-dot" /> Architecture preview</span>
      </header>

      <section className="hero">
        <p className="eyebrow">KNOWLEDGE, WITH PROVENANCE</p>
        <h1>Make your team&apos;s knowledge <em>answer back.</em></h1>
        <p className="hero-copy">
          A considered foundation for an AI knowledge assistant: private by
          design, grounded in your sources, and built to grow one verified step
          at a time.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#foundation">Explore the foundation <span aria-hidden="true">↘</span></a>
          <a className="text-link" href="https://github.com/muhib01793/Rag-based-system" target="_blank" rel="noreferrer">Project repository <span aria-hidden="true">↗</span></a>
        </div>
        <div className="hero-note">
          <span className="note-line" />
          <span>Phase 1 foundation · Core product capabilities are not yet enabled</span>
        </div>
      </section>

      <section className="status-panel" aria-labelledby="status-title">
        <div>
          <p className="eyebrow">LIVE SERVICE CHECK</p>
          <h2 id="status-title">The foundation, in view.</h2>
        </div>
        <ServiceStatus />
      </section>

      <section className="principles" id="foundation" aria-labelledby="principles-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">BUILT AROUND TRUST</p>
            <h2 id="principles-title">Good answers start with good boundaries.</h2>
          </div>
          <p>These are architectural commitments—not claims that unfinished features are already live.</p>
        </div>
        <div className="principle-grid">
          {principles.map((principle) => (
            <article className="principle-card" key={principle.number}>
              <span className="principle-number">{principle.number}</span>
              <h3>{principle.title}</h3>
              <p>{principle.description}</p>
            </article>
          ))}
        </div>
      </section>

      <footer className="footer">
        <span>Northstar · AI Knowledge Assistant</span>
        <span>Architecture first. Evidence always.</span>
      </footer>
    </main>
  );
}
