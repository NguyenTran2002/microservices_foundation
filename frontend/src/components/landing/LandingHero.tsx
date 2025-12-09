interface LandingHeroProps {
  onStartTutorial: () => void;
  hasProgress?: boolean;
}

export function LandingHero({ onStartTutorial, hasProgress }: LandingHeroProps) {
  return (
    <section className="landing-hero">
      <div className="landing-hero__content">
        <div className="landing-hero__badge">
          <span className="landing-hero__badge-dot" />
          Interactive Learning Environment
        </div>

        <h1 className="landing-hero__title">
          Learn Docker &amp; Microservices
          <span className="landing-hero__title-accent">by Building Real APIs</span>
        </h1>

        <p className="landing-hero__subtitle">
          Master containerization, FastAPI, and statistical analysis through hands-on practice.
          Build three microservices that process real data, with instant visual feedback
          as you progress.
        </p>

        <div className="landing-hero__cta">
          <button className="landing-hero__button" onClick={onStartTutorial}>
            {hasProgress ? 'Continue the Tutorial' : 'Start the Tutorial'}
            <svg className="landing-hero__button-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
          <span className="landing-hero__cta-hint">No setup required</span>
        </div>
      </div>

      <div className="landing-hero__visual">
        <div className="landing-hero__diagram">
          <div className="landing-hero__diagram-node landing-hero__diagram-node--data">
            <div className="landing-hero__diagram-icon">
              <DatasetIcon />
            </div>
            <span>Dataset</span>
          </div>

          <div className="landing-hero__diagram-flow">
            <div className="landing-hero__diagram-line" />
            <div className="landing-hero__diagram-line" />
            <div className="landing-hero__diagram-line" />
          </div>

          <div className="landing-hero__diagram-services">
            <div className="landing-hero__diagram-node landing-hero__diagram-node--service">
              <div className="landing-hero__diagram-icon landing-hero__diagram-icon--beaker">
                <BeakerIcon />
              </div>
              <span>Basic</span>
            </div>
            <div className="landing-hero__diagram-node landing-hero__diagram-node--service">
              <div className="landing-hero__diagram-icon landing-hero__diagram-icon--beaker">
                <BeakerIcon />
              </div>
              <span>Spread</span>
            </div>
            <div className="landing-hero__diagram-node landing-hero__diagram-node--service">
              <div className="landing-hero__diagram-icon landing-hero__diagram-icon--beaker">
                <BeakerIcon />
              </div>
              <span>Analysis</span>
            </div>
          </div>

          <div className="landing-hero__diagram-flow">
            <div className="landing-hero__diagram-line landing-hero__diagram-line--reverse" />
          </div>

          <div className="landing-hero__diagram-node landing-hero__diagram-node--result">
            <div className="landing-hero__diagram-icon">
              <ChartIcon />
            </div>
            <span>Insights</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function DatasetIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <line x1="3" y1="9" x2="21" y2="9" />
      <line x1="9" y1="3" x2="9" y2="21" />
    </svg>
  );
}

function BeakerIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M9 3h6M10 3v6.5L6 20a1 1 0 001 1h10a1 1 0 001-1l-4-10.5V3" />
      <path d="M8 14h8" strokeDasharray="2 2" />
    </svg>
  );
}

function ChartIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M3 3v18h18" />
      <path d="M7 14l4-4 4 4 5-6" />
    </svg>
  );
}
