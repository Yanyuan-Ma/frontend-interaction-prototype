import { PortraitReveal } from "./PortraitReveal";

export default function Home() {
  return (
    <main className="site-shell">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="George Russell home">
          <span className="brand-mark" aria-hidden="true">
            GR
          </span>
          <span className="brand-name">George Russell</span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          <a href="#profile">Profile</a>
          <a href="#focus">Focus</a>
          <a href="#contact">Contact</a>
        </nav>

        <a className="nav-cta" href="#contact">
          Start a project
          <span aria-hidden="true">↗</span>
        </a>
      </header>

      <section className="hero" id="top" aria-labelledby="hero-title">
        <div className="hero-copy" id="profile">
          <p className="eyebrow">
            <span aria-hidden="true" />
            Racing portfolio / 2026
          </p>

          <h1 id="hero-title">
            <span>George</span>
            <span>Russell</span>
          </h1>

          <p className="role">
            Racing driver
            <span aria-hidden="true">·</span>
            Brand partner
            <span aria-hidden="true">·</span>
            Creative collaborator
          </p>

          <a className="primary-link" href="#focus">
            Explore the profile
            <span className="link-arrow" aria-hidden="true">
              ↘
            </span>
          </a>
        </div>

        <PortraitReveal />

        <aside className="hero-details" id="focus" aria-label="Profile details">
          <div className="intro-block">
            <span className="section-index">01—03</span>
            <p>
              Performance is a design language. Every line, decision and
              millisecond is intentional.
            </p>
          </div>

          <dl className="fact-grid">
            <div className="fact-card">
              <dt>Discipline</dt>
              <dd>Formula 1</dd>
              <span aria-hidden="true">01</span>
            </div>
            <div className="fact-card">
              <dt>Focus</dt>
              <dd>Performance</dd>
              <span aria-hidden="true">02</span>
            </div>
            <div className="fact-card">
              <dt>Approach</dt>
              <dd>Precision</dd>
              <span aria-hidden="true">03</span>
            </div>
            <div className="fact-card contact-card" id="contact">
              <dt>Partnerships</dt>
              <dd>Worldwide</dd>
              <span className="status-dot" aria-label="Available" />
            </div>
          </dl>

          <div className="detail-footer">
            <span>United Kingdom</span>
            <span>Available worldwide</span>
          </div>
        </aside>

        <div className="side-note" aria-hidden="true">
          <span>Scroll to discover</span>
          <i />
        </div>
      </section>
    </main>
  );
}
