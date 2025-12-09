import { useState } from 'react';
import { Card, StatusBadge, Button } from '../shared';
import { ProgressBeaker } from './ProgressBeaker';
import { ErrorDetailsModal } from './ErrorDetailsModal';
import { useApp } from '../../contexts/AppContext';
import { getServiceCompletion, getErrorMessage } from '../../services/api';
import type { ServiceName, EndpointState } from '../../types';
import './ServiceCard.css';

interface ServiceCardProps {
  service: ServiceName;
  onStartTutorial?: () => void;
}

export function ServiceCard({ service, onStartTutorial }: ServiceCardProps) {
  const { state, checkService } = useApp(); // TEMP: removed isServiceUnlocked
  const serviceState = state.services[service];
  // TEMP: isUnlocked disabled - all services shown
  // const isUnlocked = isServiceUnlocked(service);
  const completion = getServiceCompletion(serviceState.endpoints);
  const isHealthy = serviceState.status === 'healthy';
  const isComplete = completion === 1;

  // Modal state for error details
  const [modalEndpoint, setModalEndpoint] = useState<string | null>(null);

  const handleRefresh = () => {
    checkService(service);
  };

  // TEMPORARILY DISABLED: Show all services regardless of unlock status
  // if (!isUnlocked) {
  //   return (
  //     <Card className="service-card service-card--locked" variant="outlined">
  //       <div className="service-card__locked-content">
  //         <LockIcon />
  //         <h3 className="service-card__locked-title">{serviceState.displayName}</h3>
  //         <p className="service-card__locked-message">
  //           Complete the previous service to unlock
  //         </p>
  //       </div>
  //     </Card>
  //   );
  // }

  return (
    <Card
      className={`service-card ${isComplete ? 'service-card--complete' : ''}`}
      glow={isComplete ? 'success' : isHealthy ? 'accent' : 'none'}
    >
      <div className="service-card__header">
        <div className="service-card__title-section">
          <h3 className="service-card__title">{serviceState.displayName}</h3>
          <StatusBadge status={serviceState.status} size="sm" />
        </div>
        <ProgressBeaker
          progress={completion}
          isHealthy={isHealthy}
          size="md"
        />
      </div>

      <div className="service-card__port">
        <span className="service-card__port-label">Port:</span>
        <code className="service-card__port-value">{serviceState.port}</code>
      </div>

      <div className="service-card__endpoints">
        <h4 className="service-card__endpoints-title">Endpoints</h4>
        {Object.entries(serviceState.endpoints)
          .filter(([name]) => name !== 'health')
          .map(([name, endpoint]) => (
            <EndpointRow
              key={name}
              name={name}
              state={endpoint}
              onViewDetails={() => setModalEndpoint(name)}
            />
          ))}
      </div>

      <div className="service-card__actions">
        <Button
          variant="ghost"
          size="sm"
          onClick={handleRefresh}
          icon={<RefreshIcon />}
        >
          Refresh
        </Button>
        {onStartTutorial && !isComplete && (
          <Button variant="primary" size="sm" onClick={onStartTutorial}>
            {completion > 0 || isHealthy ? 'Continue' : 'Start'} Tutorial
          </Button>
        )}
        {isComplete && (
          <span className="service-card__complete-badge">
            <CheckIcon /> Complete
          </span>
        )}
      </div>

      {/* Error Details Modal */}
      {modalEndpoint && (
        <ErrorDetailsModal
          endpointName={modalEndpoint}
          serviceName={service}
          endpointState={serviceState.endpoints[modalEndpoint]}
          onClose={() => setModalEndpoint(null)}
        />
      )}
    </Card>
  );
}

interface EndpointRowProps {
  name: string;
  state: EndpointState;
  onViewDetails?: () => void;
}

function EndpointRow({ name, state, onViewDetails }: EndpointRowProps) {
  const statusIcon = getStatusIcon(state.status);
  const message = getErrorMessage(state.status, state.error);
  const showDetailsButton = ['missing', 'error', 'wrong-format', 'wrong-result'].includes(state.status);

  return (
    <div className={`endpoint-row endpoint-row--${state.status}`}>
      <div className="endpoint-row__main">
        <span className="endpoint-row__icon">{statusIcon}</span>
        <code className="endpoint-row__name">/{name}</code>
        {showDetailsButton && onViewDetails && (
          <button
            className="endpoint-row__details-btn"
            onClick={onViewDetails}
            aria-label="View error details"
            title="View details"
          >
            <InfoIcon />
          </button>
        )}
      </div>
      {state.status !== 'working' && state.status !== 'unknown' && (
        <p className="endpoint-row__message">{message}</p>
      )}
    </div>
  );
}

function getStatusIcon(status: EndpointState['status']) {
  switch (status) {
    case 'working':
      return <CheckCircleIcon />;
    case 'checking':
      return <SpinnerIcon />;
    case 'missing':
    case 'error':
      return <XCircleIcon />;
    case 'wrong-format':
    case 'wrong-result':
      return <AlertCircleIcon />;
    default:
      return <CircleIcon />;
  }
}

// Icons
// TEMP: LockIcon commented out (not used when all services unlocked)
// function LockIcon() {
//   return (
//     <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
//       <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
//       <path d="M7 11V7a5 5 0 0110 0v4" />
//     </svg>
//   );
// }

function RefreshIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {/* Top arrow (pointing right) */}
      <path d="M20 8 A8 8 0 0 0 6.5 6" />
      <polyline points="20 3 20 8 15 8" />
      {/* Bottom arrow (pointing left) */}
      <path d="M4 16 A8 8 0 0 0 17.5 18" />
      <polyline points="4 21 4 16 9 16" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function CheckCircleIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--lab-success)" strokeWidth="2">
      <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  );
}

function XCircleIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--lab-error)" strokeWidth="2">
      <circle cx="12" cy="12" r="10" />
      <line x1="15" y1="9" x2="9" y2="15" />
      <line x1="9" y1="9" x2="15" y2="15" />
    </svg>
  );
}

function AlertCircleIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--lab-warning)" strokeWidth="2">
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="8" x2="12" y2="12" />
      <line x1="12" y1="16" x2="12.01" y2="16" />
    </svg>
  );
}

function CircleIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--lab-text-muted)" strokeWidth="2">
      <circle cx="12" cy="12" r="10" />
    </svg>
  );
}

function SpinnerIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--lab-accent)" strokeWidth="2" className="animate-spin">
      <circle cx="12" cy="12" r="10" opacity="0.25" />
      <path d="M12 2a10 10 0 0110 10" />
    </svg>
  );
}

function InfoIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="16" x2="12" y2="12" />
      <line x1="12" y1="8" x2="12.01" y2="8" />
    </svg>
  );
}
