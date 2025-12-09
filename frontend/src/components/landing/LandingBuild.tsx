
export function LandingBuild() {
  return (
    <section className="landing-build">
      <div className="landing-build__header">
        <span className="landing-build__label">The Architecture</span>
        <h2 className="landing-build__title">What You'll Build</h2>
        <p className="landing-build__description">
          Three independent microservices, each running in its own Docker container.
          Progress from foundational statistics to advanced analysis.
        </p>
      </div>

      <div className="landing-build__services">
        <ServiceCard
          number={1}
          name="Stats Basic"
          port="8901"
          description="Start here. Learn Docker fundamentals while implementing core statistical functions."
          endpoints={['mean', 'median', 'mode']}
          difficulty="Foundational"
        />
        <ServiceCard
          number={2}
          name="Stats Spread"
          port="8902"
          description="Build on your knowledge. Add spread metrics and deepen container understanding."
          endpoints={['min', 'max', 'range', 'std']}
          difficulty="Intermediate"
        />
        <ServiceCard
          number={3}
          name="Stats Analysis"
          port="8903"
          description="Complete the suite. Implement advanced analysis and master the architecture."
          endpoints={['percentile', 'outliers', 'summary']}
          difficulty="Advanced"
        />
      </div>

      <div className="landing-build__tech">
        <div className="landing-build__tech-item">
          <DockerLogo />
          <span>Docker</span>
        </div>
        <div className="landing-build__tech-connector">+</div>
        <div className="landing-build__tech-item">
          <FastAPILogo />
          <span>FastAPI</span>
        </div>
        <div className="landing-build__tech-connector">+</div>
        <div className="landing-build__tech-item">
          <PythonLogo />
          <span>Python</span>
        </div>
      </div>
    </section>
  );
}

interface ServiceCardProps {
  number: number;
  name: string;
  port: string;
  description: string;
  endpoints: string[];
  difficulty: string;
}

function ServiceCard({ number, name, port, description, endpoints, difficulty }: ServiceCardProps) {
  return (
    <div className="service-card">
      <div className="service-card__header">
        <div className="service-card__number">{number}</div>
        <div className="service-card__meta">
          <h3 className="service-card__name">{name}</h3>
          <span className="service-card__port">Port {port}</span>
        </div>
        <span className="service-card__difficulty" data-level={difficulty.toLowerCase()}>
          {difficulty}
        </span>
      </div>

      <p className="service-card__description">{description}</p>

      <div className="service-card__endpoints">
        <span className="service-card__endpoints-label">Endpoints:</span>
        <div className="service-card__endpoints-list">
          {endpoints.map((endpoint) => (
            <code key={endpoint} className="service-card__endpoint">
              /{endpoint}
            </code>
          ))}
        </div>
      </div>

      <div className="service-card__glow" />
    </div>
  );
}

function DockerLogo() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width="28" height="28">
      <path d="M13.983 11.078h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.119a.185.185 0 00-.185.185v1.888c0 .102.083.185.185.185m-2.954-5.43h2.118a.186.186 0 00.186-.186V3.574a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.186m0 2.716h2.118a.187.187 0 00.186-.186V6.29a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.887c0 .102.082.185.185.186m-2.93 0h2.12a.186.186 0 00.184-.186V6.29a.185.185 0 00-.185-.185H8.1a.185.185 0 00-.185.185v1.887c0 .102.083.185.185.186m-2.964 0h2.119a.186.186 0 00.185-.186V6.29a.185.185 0 00-.185-.185H5.136a.186.186 0 00-.186.185v1.887c0 .102.084.185.186.186m5.893 2.715h2.118a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m-2.93 0h2.12a.185.185 0 00.184-.185V9.006a.185.185 0 00-.184-.186h-2.12a.185.185 0 00-.184.185v1.888c0 .102.083.185.185.185m-2.964 0h2.119a.185.185 0 00.185-.185V9.006a.185.185 0 00-.184-.186h-2.12a.186.186 0 00-.186.186v1.887c0 .102.084.185.186.185m-2.92 0h2.12a.185.185 0 00.184-.185V9.006a.185.185 0 00-.184-.186h-2.12a.185.185 0 00-.184.185v1.888c0 .102.082.185.185.185M23.763 9.89c-.065-.051-.672-.51-1.954-.51-.338.001-.676.03-1.01.087-.248-1.7-1.653-2.53-1.716-2.566l-.344-.199-.226.327c-.284.438-.49.922-.612 1.43-.23.97-.09 1.882.403 2.661-.595.332-1.55.413-1.744.42H.751a.751.751 0 00-.75.748 11.376 11.376 0 00.692 4.062c.545 1.428 1.355 2.48 2.41 3.124 1.18.723 3.1 1.137 5.275 1.137.983.003 1.963-.086 2.93-.266a12.248 12.248 0 003.823-1.389c.98-.567 1.86-1.288 2.61-2.136 1.252-1.418 1.998-2.997 2.553-4.4h.221c1.372 0 2.215-.549 2.68-1.009.309-.293.55-.65.707-1.046l.098-.288Z"/>
    </svg>
  );
}

function FastAPILogo() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width="28" height="28">
      <path d="M12 0C5.375 0 0 5.375 0 12c0 6.627 5.375 12 12 12 6.626 0 12-5.373 12-12 0-6.625-5.373-12-12-12zm-.624 21.62v-7.528H7.19L13.203 2.38v7.528h4.029L11.376 21.62z"/>
    </svg>
  );
}

function PythonLogo() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width="28" height="28">
      <path d="M14.25.18l.9.2.73.26.59.3.45.32.34.34.25.34.16.33.1.3.04.26.02.2-.01.13V8.5l-.05.63-.13.55-.21.46-.26.38-.3.31-.33.25-.35.19-.35.14-.33.1-.3.07-.26.04-.21.02H8.77l-.69.05-.59.14-.5.22-.41.27-.33.32-.27.35-.2.36-.15.37-.1.35-.07.32-.04.27-.02.21v3.06H3.17l-.21-.03-.28-.07-.32-.12-.35-.18-.36-.26-.36-.36-.35-.46-.32-.59-.28-.73-.21-.88-.14-1.05-.05-1.23.06-1.22.16-1.04.24-.87.32-.71.36-.57.4-.44.42-.33.42-.24.4-.16.36-.1.32-.05.24-.01h.16l.06.01h8.16v-.83H6.18l-.01-2.75-.02-.37.05-.34.11-.31.17-.28.25-.26.31-.23.38-.2.44-.18.51-.15.58-.12.64-.1.71-.06.77-.04.84-.02 1.27.05zm-6.3 1.98l-.23.33-.08.41.08.41.23.34.33.22.41.09.41-.09.33-.22.23-.34.08-.41-.08-.41-.23-.33-.33-.22-.41-.09-.41.09zm13.09 3.95l.28.06.32.12.35.18.36.27.36.35.35.47.32.59.28.73.21.88.14 1.04.05 1.23-.06 1.23-.16 1.04-.24.86-.32.71-.36.57-.4.45-.42.33-.42.24-.4.16-.36.09-.32.05-.24.02-.16-.01h-8.22v.82h5.84l.01 2.76.02.36-.05.34-.11.31-.17.29-.25.25-.31.24-.38.2-.44.17-.51.15-.58.13-.64.09-.71.07-.77.04-.84.01-1.27-.04-1.07-.14-.9-.2-.73-.25-.59-.3-.45-.33-.34-.34-.25-.34-.16-.33-.1-.3-.04-.25-.02-.2.01-.13v-5.34l.05-.64.13-.54.21-.46.26-.38.3-.32.33-.24.35-.2.35-.14.33-.1.3-.06.26-.04.21-.02.13-.01h5.84l.69-.05.59-.14.5-.21.41-.28.33-.32.27-.35.2-.36.15-.36.1-.35.07-.32.04-.28.02-.21V6.07h2.09l.14.01zm-6.47 14.25l-.23.33-.08.41.08.41.23.33.33.23.41.08.41-.08.33-.23.23-.33.08-.41-.08-.41-.23-.33-.33-.23-.41-.08-.41.08z"/>
    </svg>
  );
}
