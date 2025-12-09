import { useState, useMemo, useCallback } from 'react';
import { useApp } from '../../contexts/AppContext';
import {
  getColumnValues,
  type NumericColumn,
} from '../../data/office-dataset';
import { SERVICE_CONFIGS } from '../../services/api';
import type { ServiceName, EndpointStatus } from '../../types';
import { EndpointCard } from './EndpointCard';
import { FullTableModal } from './FullTableModal';
import './ShowcasePage.css';

// Default columns chosen for each endpoint to showcase interesting data
const DEFAULT_COLUMNS: Record<string, NumericColumn> = {
  mean: 'coffee_cups_per_day',
  median: 'age',
  mode: 'plant_count',
  min: 'keyboard_wpm',
  max: 'meetings_survived',
  range: 'dad_jokes_told',
  std: 'height_cm',
  percentile: 'age',
  outliers: 'meetings_survived',
  summary: 'coffee_cups_per_day',
};

// Endpoint descriptions for locked state
const ENDPOINT_DESCRIPTIONS: Record<string, string> = {
  mean: 'Average value calculation',
  median: 'Middle value finder',
  mode: 'Most frequent value',
  min: 'Minimum value',
  max: 'Maximum value',
  range: 'Data spread (max - min)',
  std: 'Standard deviation',
  percentile: 'Value ranking',
  outliers: 'Unusual values',
  summary: 'Complete statistics',
};

interface ServiceGroup {
  name: ServiceName;
  displayName: string;
  endpoints: string[];
}

const SERVICE_GROUPS: ServiceGroup[] = [
  {
    name: 'stats-basic',
    displayName: 'Stats Basic',
    endpoints: ['mean', 'median', 'mode'],
  },
  {
    name: 'stats-spread',
    displayName: 'Stats Spread',
    endpoints: ['min', 'max', 'range', 'std'],
  },
  {
    name: 'stats-analysis',
    displayName: 'Stats Analysis',
    endpoints: ['percentile', 'outliers', 'summary'],
  },
];

export function ShowcasePage() {
  const { state } = useApp();
  const [previewMode, setPreviewMode] = useState(false);
  const [showTableModal, setShowTableModal] = useState(false);
  const [selectedColumns, setSelectedColumns] = useState<Record<string, NumericColumn>>(DEFAULT_COLUMNS);

  // Count working endpoints
  const endpointStats = useMemo(() => {
    let working = 0;
    let total = 0;

    SERVICE_GROUPS.forEach(group => {
      group.endpoints.forEach(endpoint => {
        total++;
        const endpointState = state.services[group.name].endpoints[endpoint];
        if (endpointState?.status === 'working') {
          working++;
        }
      });
    });

    return { working, total };
  }, [state.services]);

  // Check if an endpoint is working
  const isEndpointWorking = useCallback((service: ServiceName, endpoint: string): boolean => {
    const endpointState = state.services[service].endpoints[endpoint];
    return endpointState?.status === 'working';
  }, [state.services]);

  // Get endpoint status
  const getEndpointStatus = useCallback((service: ServiceName, endpoint: string): EndpointStatus => {
    const endpointState = state.services[service].endpoints[endpoint];
    return endpointState?.status || 'unknown';
  }, [state.services]);

  // Count working endpoints per service
  const getServiceProgress = useCallback((service: ServiceName): { working: number; total: number } => {
    const endpoints = SERVICE_CONFIGS[service].endpoints;
    const endpointNames = Object.keys(endpoints).filter(e => e !== 'health');
    let working = 0;

    endpointNames.forEach(ep => {
      if (isEndpointWorking(service, ep)) working++;
    });

    return { working, total: endpointNames.length };
  }, [isEndpointWorking]);

  // Handle column change for an endpoint
  const handleColumnChange = useCallback((endpoint: string, column: NumericColumn) => {
    setSelectedColumns(prev => ({ ...prev, [endpoint]: column }));
  }, []);

  // Get values for an endpoint's selected column
  const getValuesForEndpoint = useCallback((endpoint: string): number[] => {
    const column = selectedColumns[endpoint] || DEFAULT_COLUMNS[endpoint];
    return getColumnValues(column);
  }, [selectedColumns]);

  return (
    <div className="scoreboard">
      {/* Header */}
      <header className="scoreboard__header">
        <div className="scoreboard__header-top">
          <div className="scoreboard__title-area">
            <div className="scoreboard__title-badge">PROGRESS SCOREBOARD</div>
            <h1 className="scoreboard__title">Your Microservices in Action</h1>
            <p className="scoreboard__subtitle">
              Each endpoint you implement unlocks a new visualization
            </p>
          </div>

          <div className="scoreboard__controls">
            <div className="scoreboard__progress-ring">
              <svg viewBox="0 0 36 36" className="scoreboard__progress-svg">
                <path
                  className="scoreboard__progress-bg"
                  d="M18 2.0845
                    a 15.9155 15.9155 0 0 1 0 31.831
                    a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className="scoreboard__progress-fill"
                  strokeDasharray={`${(endpointStats.working / endpointStats.total) * 100}, 100`}
                  d="M18 2.0845
                    a 15.9155 15.9155 0 0 1 0 31.831
                    a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <div className="scoreboard__progress-text">
                <span className="scoreboard__progress-num">{endpointStats.working}</span>
                <span className="scoreboard__progress-sep">/</span>
                <span className="scoreboard__progress-total">{endpointStats.total}</span>
              </div>
            </div>

            <div className="scoreboard__buttons">
              <button
                className={`scoreboard__mode-btn ${previewMode ? 'scoreboard__mode-btn--active' : ''}`}
                onClick={() => setPreviewMode(!previewMode)}
              >
                <span className="scoreboard__mode-icon">
                  {previewMode ? '◉' : '○'}
                </span>
                {previewMode ? 'Show Live Result' : 'Show All Previews'}
              </button>
              <button
                className="scoreboard__table-btn"
                onClick={() => setShowTableModal(true)}
              >
                <span className="scoreboard__table-icon">▦</span>
                View Full Dataset
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Service Groups */}
      <main className="scoreboard__main">
        {SERVICE_GROUPS.map((group, groupIndex) => {
          const progress = getServiceProgress(group.name);
          const serviceStatus = state.services[group.name].status;

          return (
            <section
              key={group.name}
              className="scoreboard__service"
              style={{ animationDelay: `${groupIndex * 0.1}s` }}
            >
              {/* Service Header */}
              <div className="scoreboard__service-header">
                <div className="scoreboard__service-info">
                  <div className={`scoreboard__service-status scoreboard__service-status--${serviceStatus}`} />
                  <h2 className="scoreboard__service-name">{group.displayName}</h2>
                  <code className="scoreboard__service-port">:{SERVICE_CONFIGS[group.name].port}</code>
                </div>
                <div className="scoreboard__service-progress">
                  {Array.from({ length: progress.total }).map((_, i) => (
                    <span
                      key={i}
                      className={`scoreboard__progress-dot ${
                        i < progress.working ? 'scoreboard__progress-dot--filled' : ''
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Endpoint Cards */}
              <div className="scoreboard__cards">
                {group.endpoints.map((endpoint, endpointIndex) => {
                  const isWorking = isEndpointWorking(group.name, endpoint);
                  const status = getEndpointStatus(group.name, endpoint);
                  const selectedColumn = selectedColumns[endpoint] || DEFAULT_COLUMNS[endpoint];
                  const values = getValuesForEndpoint(endpoint);

                  return (
                    <EndpointCard
                      key={endpoint}
                      endpoint={endpoint}
                      isWorking={isWorking}
                      status={status}
                      previewMode={previewMode}
                      selectedColumn={selectedColumn}
                      onColumnChange={(col) => handleColumnChange(endpoint, col)}
                      values={values}
                      description={ENDPOINT_DESCRIPTIONS[endpoint]}
                      animationDelay={groupIndex * 0.1 + endpointIndex * 0.05}
                    />
                  );
                })}
              </div>
            </section>
          );
        })}
      </main>

      {/* Full Table Modal */}
      {showTableModal && (
        <FullTableModal onClose={() => setShowTableModal(false)} />
      )}
    </div>
  );
}
