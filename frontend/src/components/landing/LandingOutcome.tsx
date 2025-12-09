interface LandingOutcomeProps {
  onStartTutorial: () => void;
  onViewShowcase: () => void;
  hasProgress?: boolean;
}

export function LandingOutcome({ onStartTutorial, onViewShowcase, hasProgress }: LandingOutcomeProps) {
  return (
    <section className="landing-outcome">
      <div className="landing-outcome__preview">
        <div className="landing-outcome__preview-header">
          <span className="landing-outcome__label">The Result</span>
          <h2 className="landing-outcome__title">See Your APIs in Action</h2>
          <p className="landing-outcome__description">
            Your microservices will power real-time data visualizations.
            Watch statistics come alive as your code processes the dataset.
          </p>
        </div>

        <div className="landing-outcome__visualizations">
          <div className="landing-outcome__viz landing-outcome__viz--histogram">
            <div className="landing-outcome__viz-label">Histogram</div>
            <svg viewBox="0 0 200 100" className="landing-outcome__viz-chart">
              <rect x="10" y="60" width="20" height="30" className="landing-outcome__bar" style={{ animationDelay: '0s' }} />
              <rect x="35" y="40" width="20" height="50" className="landing-outcome__bar" style={{ animationDelay: '0.1s' }} />
              <rect x="60" y="20" width="20" height="70" className="landing-outcome__bar" style={{ animationDelay: '0.2s' }} />
              <rect x="85" y="10" width="20" height="80" className="landing-outcome__bar" style={{ animationDelay: '0.3s' }} />
              <rect x="110" y="25" width="20" height="65" className="landing-outcome__bar" style={{ animationDelay: '0.4s' }} />
              <rect x="135" y="45" width="20" height="45" className="landing-outcome__bar" style={{ animationDelay: '0.5s' }} />
              <rect x="160" y="65" width="20" height="25" className="landing-outcome__bar" style={{ animationDelay: '0.6s' }} />
              <line x1="5" y1="90" x2="195" y2="90" stroke="currentColor" strokeOpacity="0.3" />
            </svg>
          </div>

          <div className="landing-outcome__viz landing-outcome__viz--boxplot">
            <div className="landing-outcome__viz-label">Box Plot</div>
            <svg viewBox="0 0 200 100" className="landing-outcome__viz-chart">
              <line x1="30" y1="50" x2="60" y2="50" stroke="currentColor" strokeWidth="2" />
              <rect x="60" y="30" width="80" height="40" fill="none" stroke="currentColor" strokeWidth="2" className="landing-outcome__box" />
              <line x1="100" y1="30" x2="100" y2="70" stroke="currentColor" strokeWidth="3" />
              <line x1="140" y1="50" x2="170" y2="50" stroke="currentColor" strokeWidth="2" />
              <circle cx="20" cy="50" r="4" className="landing-outcome__outlier" />
              <circle cx="185" cy="50" r="4" className="landing-outcome__outlier" />
            </svg>
          </div>

          <div className="landing-outcome__viz landing-outcome__viz--summary">
            <div className="landing-outcome__viz-label">Summary Stats</div>
            <div className="landing-outcome__stats">
              <div className="landing-outcome__stat">
                <span className="landing-outcome__stat-value">34.2</span>
                <span className="landing-outcome__stat-label">Mean</span>
              </div>
              <div className="landing-outcome__stat">
                <span className="landing-outcome__stat-value">32.5</span>
                <span className="landing-outcome__stat-label">Median</span>
              </div>
              <div className="landing-outcome__stat">
                <span className="landing-outcome__stat-value">8.7</span>
                <span className="landing-outcome__stat-label">Std Dev</span>
              </div>
            </div>
          </div>
        </div>

        <div className="landing-outcome__showcase-cta">
          <button className="landing-outcome__showcase-btn" onClick={onViewShowcase}>
            <span className="landing-outcome__showcase-btn-text">Explore the Showcase</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="landing-outcome__showcase-btn-icon">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      <div className="landing-outcome__cta">
        <div className="landing-outcome__cta-content">
          <h3 className="landing-outcome__cta-title">
            {hasProgress ? 'Ready to Continue?' : 'Ready to Start Building?'}
          </h3>
          <p className="landing-outcome__cta-text">
            No installation required. Everything runs in Docker containers.
            Just follow the step-by-step tutorial and watch your services come online.
          </p>
          <button className="landing-outcome__button" onClick={onStartTutorial}>
            {hasProgress ? 'Continue the Tutorial' : 'Begin the Tutorial'}
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        <div className="landing-outcome__checklist">
          <div className="landing-outcome__check">
            <CheckIcon />
            <span>Build 3 working microservices</span>
          </div>
          <div className="landing-outcome__check">
            <CheckIcon />
            <span>Master Docker fundamentals</span>
          </div>
          <div className="landing-outcome__check">
            <CheckIcon />
            <span>Create production-ready APIs</span>
          </div>
          <div className="landing-outcome__check">
            <CheckIcon />
            <span>Understand service architecture</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}
