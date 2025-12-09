import './StatusBadge.css';
import type { ServiceStatus, EndpointStatus } from '../../types';

interface StatusBadgeProps {
  status: ServiceStatus | EndpointStatus;
  label?: string;
  showDot?: boolean;
  size?: 'sm' | 'md';
}

const STATUS_CONFIG: Record<
  ServiceStatus | EndpointStatus,
  { color: string; label: string; animate?: boolean }
> = {
  unknown: { color: 'muted', label: 'Unknown' },
  checking: { color: 'accent', label: 'Checking...', animate: true },
  disconnected: { color: 'error', label: 'Disconnected' },
  unhealthy: { color: 'warning', label: 'Unhealthy' },
  healthy: { color: 'success', label: 'Healthy', animate: true },
  missing: { color: 'error', label: 'Not Found' },
  error: { color: 'error', label: 'Error' },
  'wrong-format': { color: 'warning', label: 'Wrong Format' },
  'wrong-result': { color: 'warning', label: 'Wrong Result' },
  working: { color: 'success', label: 'Working', animate: true },
};

export function StatusBadge({
  status,
  label,
  showDot = true,
  size = 'md',
}: StatusBadgeProps) {
  const config = STATUS_CONFIG[status];
  const displayLabel = label || config.label;

  return (
    <span className={`status-badge status-badge--${size}`}>
      {showDot && (
        <span
          className={`status-badge__dot status-badge__dot--${config.color} ${
            config.animate ? 'status-badge__dot--animate' : ''
          }`}
        />
      )}
      <span className={`status-badge__label status-badge__label--${config.color}`}>
        {displayLabel}
      </span>
    </span>
  );
}

interface StatusDotProps {
  status: ServiceStatus | EndpointStatus;
  size?: 'sm' | 'md' | 'lg';
}

export function StatusDot({ status, size = 'md' }: StatusDotProps) {
  const config = STATUS_CONFIG[status];

  return (
    <span
      className={`status-dot status-dot--${size} status-dot--${config.color} ${
        config.animate ? 'status-dot--animate' : ''
      }`}
      title={config.label}
    />
  );
}
