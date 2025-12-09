import { ServiceCard } from './ServiceCard';
import { useApp } from '../../contexts/AppContext';
import './Dashboard.css';

export function Dashboard() {
  const { navigateToTutorial } = useApp();

  return (
    <div className="dashboard">
      <div className="dashboard__header">
        <h1 className="dashboard__title">Service Dashboard</h1>
        <p className="dashboard__subtitle">
          Build the backend services that will analyze The Unusual Office data.
          The test tubes fill as you implement each endpoint.
        </p>
      </div>

      <div className="dashboard__grid">
        <ServiceCard
          service="stats-basic"
          onStartTutorial={() => navigateToTutorial('stats-basic')}
        />
        <ServiceCard
          service="stats-spread"
          onStartTutorial={() => navigateToTutorial('stats-spread')}
        />
        <ServiceCard
          service="stats-analysis"
          onStartTutorial={() => navigateToTutorial('stats-analysis')}
        />
      </div>

      <div className="dashboard__info">
        <InfoCard
          icon={<TerminalIcon />}
          title="How it works"
          description="The dashboard polls each service's /health endpoint to check if it's running. When a service is healthy, it tests each endpoint with sample data."
        />
        <InfoCard
          icon={<TestTubeIcon />}
          title="Progress tracking"
          description="The test tubes fill up as you implement each endpoint. Complete all endpoints in a service to unlock the next one."
        />
        <InfoCard
          icon={<RefreshIcon />}
          title="Auto-refresh"
          description="Services are checked automatically every few seconds. Click refresh on any card to check immediately."
        />
      </div>
    </div>
  );
}

interface InfoCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

function InfoCard({ icon, title, description }: InfoCardProps) {
  return (
    <div className="info-card">
      <div className="info-card__icon">{icon}</div>
      <h3 className="info-card__title">{title}</h3>
      <p className="info-card__description">{description}</p>
    </div>
  );
}

function TerminalIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polyline points="4 17 10 11 4 5" />
      <line x1="12" y1="19" x2="20" y2="19" />
    </svg>
  );
}

function TestTubeIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {/* Rim at top */}
      <rect x="8" y="2" width="8" height="2" rx="1" fill="currentColor" stroke="none" />
      {/* Test tube body */}
      <path d="M9 4 L9 18 A3 3 0 0 0 15 18 L15 4" />
      {/* Measurement lines inside the tube */}
      <line x1="10" y1="8" x2="13" y2="8" strokeWidth="1.5" opacity="0.5" />
      <line x1="10" y1="12" x2="13" y2="12" strokeWidth="1.5" opacity="0.5" />
      <line x1="10" y1="16" x2="13" y2="16" strokeWidth="1.5" opacity="0.5" />
    </svg>
  );
}

function RefreshIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {/* Top arrow (pointing right) */}
      <path d="M20 8 A8 8 0 0 0 6.5 6" />
      <polyline points="20 3 20 8 15 8" />
      {/* Bottom arrow (pointing left) */}
      <path d="M4 16 A8 8 0 0 0 17.5 18" />
      <polyline points="4 21 4 16 9 16" />
    </svg>
  );
}
