import { useCallback, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { SERVICE_CONFIGS, getErrorMessage } from '../../services/api';
import type { ServiceName, EndpointState } from '../../types';
import './ErrorDetailsModal.css';

interface ErrorDetailsModalProps {
  endpointName: string;
  serviceName: ServiceName;
  endpointState: EndpointState;
  onClose: () => void;
}

export function ErrorDetailsModal({
  endpointName,
  serviceName,
  endpointState,
  onClose,
}: ErrorDetailsModalProps) {
  const serviceConfig = SERVICE_CONFIGS[serviceName];
  const endpointConfig = serviceConfig.endpoints[endpointName];

  // Close on escape key
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    },
    [onClose]
  );

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [handleKeyDown]);

  // Close on backdrop click
  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const statusLabel = getStatusLabel(endpointState.status);
  const errorMessage = getErrorMessage(endpointState.status, endpointState.error);
  const testInput = endpointConfig?.testInput;
  const expectedResult = endpointConfig?.expectedResult;
  const actualResult = endpointState.lastResult;
  const requestUrl = `http://localhost:${serviceConfig.port}/${endpointName}`;

  const formatValue = (value: unknown): string => {
    if (value === undefined || value === null) return 'No response';
    if (typeof value === 'number') {
      return Number.isInteger(value) ? String(value) : value.toFixed(4);
    }
    return JSON.stringify(value, null, 2);
  };

  const formatTimestamp = (date?: Date): string => {
    if (!date) return 'Never';
    return date.toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  };

  return createPortal(
    <div className="error-modal__backdrop" onClick={handleBackdropClick}>
      <div className="error-modal" role="dialog" aria-labelledby="error-modal-title">
        {/* Header */}
        <div className="error-modal__header">
          <div className="error-modal__header-content">
            <div className="error-modal__title-row">
              <span className="error-modal__endpoint-badge">/{endpointName}</span>
              <span className={`error-modal__status error-modal__status--${endpointState.status}`}>
                {statusLabel}
              </span>
            </div>
            <p className="error-modal__subtitle">
              {serviceConfig.displayName} <span className="error-modal__port">:{serviceConfig.port}</span>
            </p>
          </div>
          <button
            className="error-modal__close"
            onClick={onClose}
            aria-label="Close"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="error-modal__content">
          {/* Error Message Section */}
          <section className="error-modal__section error-modal__section--error">
            <div className="error-modal__error-icon">
              <DiagnosticIcon status={endpointState.status} />
            </div>
            <div className="error-modal__error-content">
              <h4 className="error-modal__error-title">Diagnostic</h4>
              <p className="error-modal__error-message">{errorMessage}</p>
            </div>
          </section>

          {/* Request Section */}
          <section className="error-modal__section">
            <h4 className="error-modal__section-title">
              <RequestIcon />
              Request
            </h4>
            <div className="error-modal__request-info">
              <div className="error-modal__url-row">
                <span className="error-modal__method">POST</span>
                <code className="error-modal__url">{requestUrl}</code>
              </div>
              {testInput && (
                <div className="error-modal__code-block">
                  <div className="error-modal__code-header">
                    <span>Request Body</span>
                    <span className="error-modal__code-lang">JSON</span>
                  </div>
                  <pre className="error-modal__code">{JSON.stringify(testInput, null, 2)}</pre>
                </div>
              )}
            </div>
          </section>

          {/* Comparison Section */}
          {(expectedResult !== undefined || actualResult !== undefined) && (
            <section className="error-modal__section">
              <h4 className="error-modal__section-title">
                <CompareIcon />
                Response Comparison
              </h4>
              <div className="error-modal__comparison">
                <div className="error-modal__comparison-col">
                  <span className="error-modal__comparison-label">Expected</span>
                  <div className="error-modal__comparison-value error-modal__comparison-value--expected">
                    <pre>{formatValue(expectedResult)}</pre>
                  </div>
                </div>
                <div className="error-modal__comparison-divider">
                  <span className="error-modal__comparison-vs">vs</span>
                </div>
                <div className="error-modal__comparison-col">
                  <span className="error-modal__comparison-label">Your Response</span>
                  <div className={`error-modal__comparison-value error-modal__comparison-value--actual error-modal__comparison-value--${endpointState.status}`}>
                    <pre>{formatValue(actualResult)}</pre>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* Metadata */}
          <div className="error-modal__metadata">
            <div className="error-modal__metadata-item">
              <ClockIcon />
              <span>Last checked: {formatTimestamp(endpointState.lastChecked)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}

function getStatusLabel(status: EndpointState['status']): string {
  switch (status) {
    case 'missing':
      return 'Not Found';
    case 'error':
      return 'Error';
    case 'wrong-format':
      return 'Wrong Format';
    case 'wrong-result':
      return 'Wrong Result';
    default:
      return status;
  }
}

// Icons
function DiagnosticIcon({ status }: { status: EndpointState['status'] }) {
  if (status === 'wrong-result' || status === 'wrong-format') {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8" x2="12" y2="12" />
        <line x1="12" y1="16" x2="12.01" y2="16" />
      </svg>
    );
  }
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <line x1="15" y1="9" x2="9" y2="15" />
      <line x1="9" y1="9" x2="15" y2="15" />
    </svg>
  );
}

function RequestIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
    </svg>
  );
}

function CompareIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="20" x2="18" y2="10" />
      <line x1="12" y1="20" x2="12" y2="4" />
      <line x1="6" y1="20" x2="6" y2="14" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}
