import { useApp, useUI } from '../../contexts/AppContext';
import { getServiceCompletion } from '../../services/api';
import type { ServiceName, ActiveTab } from '../../types';
import './Header.css';

const TABS: { id: ActiveTab; label: string }[] = [
  { id: 'welcome', label: 'Home' },
  { id: 'tutorial', label: 'Tutorial' },
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'showcase', label: 'Showcase' },
  { id: 'lab', label: 'Testing Lab' },
];

export function Header() {
  const { state } = useApp();
  const { activeTab, setActiveTab } = useUI();

  return (
    <header className="header">
      <div className="header__left">
        <div className="header__logo">
          <BeakerIcon />
          <span className="header__title">
            Microservices Foundation
            <span className="header__subtitle"> via Stats Playground</span>
          </span>
        </div>
      </div>

      <nav className="header__nav">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            className={`header__nav-item ${activeTab === tab.id ? 'header__nav-item--active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      <div className="header__right">
        <ServiceMiniStatus
          services={['stats-basic', 'stats-spread', 'stats-analysis']}
          serviceStates={state.services}
        />
      </div>
    </header>
  );
}

interface ServiceMiniStatusProps {
  services: ServiceName[];
  serviceStates: Record<ServiceName, { status: string; endpoints: Record<string, unknown> }>;
}

function ServiceMiniStatus({ services, serviceStates }: ServiceMiniStatusProps) {
  return (
    <div className="service-mini-status">
      {services.map((service) => {
        const state = serviceStates[service];
        const endpoints = state.endpoints as Record<string, { status: string }>;
        const completion = getServiceCompletion(endpoints);
        const isHealthy = state.status === 'healthy';

        return (
          <div
            key={service}
            className="service-mini-status__item"
            title={`${service}: ${completion === 1 ? 'Complete' : isHealthy ? `${Math.round(completion * 100)}%` : 'Disconnected'}`}
          >
            <MiniBeaker completion={completion} status={state.status} />
          </div>
        );
      })}
    </div>
  );
}

function MiniBeaker({ completion, status }: { completion: number; status: string }) {
  const isComplete = completion === 1;
  const isHealthy = status === 'healthy';

  // Test tube dimensions
  const width = 12;
  const height = 24;
  const tubeWidth = 6;
  const tubeLeft = (width - tubeWidth) / 2;
  const tubeRight = tubeLeft + tubeWidth;
  const tubeTop = 4;
  const tubeBottom = 20;
  const fillableHeight = tubeBottom - tubeTop;
  const fillHeight = fillableHeight * completion;
  const fillTop = tubeBottom - fillHeight;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className={`mini-beaker ${isComplete ? 'mini-beaker--complete' : ''}`}
    >
      {/* Test tube background */}
      <path
        d={`M ${tubeLeft} ${tubeTop} L ${tubeLeft} ${tubeBottom - 3} A 3 3 0 0 0 ${tubeRight} ${tubeBottom - 3} L ${tubeRight} ${tubeTop}`}
        fill="var(--lab-bg-dark)"
        stroke={isHealthy ? 'var(--lab-text-muted)' : 'var(--lab-error)'}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Liquid fill */}
      {isHealthy && completion > 0 && (
        <clipPath id="miniTubeClip">
          <path d={`M ${tubeLeft + 1} ${tubeTop} L ${tubeLeft + 1} ${tubeBottom - 3} A 2 2 0 0 0 ${tubeRight - 1} ${tubeBottom - 3} L ${tubeRight - 1} ${tubeTop} Z`} />
        </clipPath>
      )}
      {isHealthy && completion > 0 && (
        <rect
          x={tubeLeft + 1}
          y={fillTop}
          width={tubeWidth - 2}
          height={fillHeight + 4}
          fill={isComplete ? 'var(--lab-success)' : 'var(--lab-accent)'}
          opacity={isComplete ? 1 : 0.8}
          clipPath="url(#miniTubeClip)"
        />
      )}
      {/* Rim at top */}
      <rect
        x={tubeLeft - 1}
        y={2}
        width={tubeWidth + 2}
        height={2}
        rx={1}
        fill={isHealthy ? 'var(--lab-text-muted)' : 'var(--lab-error)'}
      />
    </svg>
  );
}

function BeakerIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" className="header__logo-icon">
      <defs>
        <linearGradient id="flaskGradient" x1="8" y1="28" x2="24" y2="8" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="var(--lab-accent)" />
          <stop offset="100%" stopColor="#f4c45a" />
        </linearGradient>
      </defs>

      {/* Flask body - Erlenmeyer shape */}
      <path
        d="M13 5h6M14 5v7c0 0.5-0.2 1-0.5 1.4L8.5 21C7.5 22.5 8.5 25 10.5 25h11c2 0 3-2.5 2-4l-5-7.6c-0.3-0.4-0.5-0.9-0.5-1.4V5"
        stroke="url(#flaskGradient)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Flask rim */}
      <rect x="12.5" y="4" width="7" height="1.5" rx="0.75" fill="url(#flaskGradient)" />
    </svg>
  );
}
