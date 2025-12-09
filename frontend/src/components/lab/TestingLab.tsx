import { useState } from 'react';
import { Button, Card, CodeBlock } from '../shared';
import { useApp } from '../../contexts/AppContext';
import { runCalculation, SERVICE_CONFIGS } from '../../services/api';
import { getColumnValues, COLUMN_LABELS, type NumericColumn } from '../../data/office-dataset';
import { OfficeDataTable } from './OfficeDataTable';
import { ColumnPicker } from './ColumnPicker';
import {
  calculateMean,
  calculateMedian,
  calculateMode,
  calculateStd,
  calculateOutliers,
  calculatePercentile,
} from '../../utils/statistics';
import type { ServiceName } from '../../types';
import './TestingLab.css';

// Mapping from endpoint to calculation function
type ExpectedValue = number | number[] | { count: number; min: number; max: number; mean: number; std: number };

function calculateExpectedValue(endpoint: string, values: number[], percentileValue?: number): ExpectedValue | null {
  switch (endpoint) {
    case 'mean':
      return calculateMean(values);
    case 'median':
      return calculateMedian(values);
    case 'mode':
      return calculateMode(values);
    case 'min':
      return values.length > 0 ? Math.min(...values) : 0;
    case 'max':
      return values.length > 0 ? Math.max(...values) : 0;
    case 'range':
      return values.length > 0 ? Math.max(...values) - Math.min(...values) : 0;
    case 'std':
      return calculateStd(values);
    case 'percentile':
      return calculatePercentile(values, percentileValue ?? 50);
    case 'outliers':
      return calculateOutliers(values);
    case 'summary':
      return {
        count: values.length,
        min: values.length > 0 ? Math.min(...values) : 0,
        max: values.length > 0 ? Math.max(...values) : 0,
        mean: calculateMean(values),
        std: calculateStd(values),
      };
    default:
      return null;
  }
}

// Compare two values with tolerance for floats
function compareValues(expected: ExpectedValue, actual: unknown, tolerance = 0.001): boolean {
  if (typeof expected === 'number' && typeof actual === 'number') {
    return Math.abs(expected - actual) < tolerance;
  }
  if (Array.isArray(expected) && Array.isArray(actual)) {
    if (expected.length !== actual.length) return false;
    const sortedExpected = [...expected].sort((a, b) => a - b);
    const sortedActual = [...(actual as number[])].sort((a, b) => a - b);
    return sortedExpected.every((val, idx) => Math.abs(val - sortedActual[idx]) < tolerance);
  }
  if (typeof expected === 'object' && expected !== null && typeof actual === 'object' && actual !== null) {
    const expObj = expected as Record<string, number>;
    const actObj = actual as Record<string, number>;
    return Object.keys(expObj).every(key => {
      if (typeof expObj[key] === 'number' && typeof actObj[key] === 'number') {
        return Math.abs(expObj[key] - actObj[key]) < tolerance;
      }
      return expObj[key] === actObj[key];
    });
  }
  return expected === actual;
}

function formatExpectedValue(value: ExpectedValue): string {
  if (typeof value === 'number') {
    return Number.isInteger(value) ? String(value) : value.toFixed(4);
  }
  return JSON.stringify(value, null, 2);
}

export function TestingLab() {
  const { state } = useApp();
  const [selectedService, setSelectedService] = useState<ServiceName>('stats-basic');
  const [selectedEndpoint, setSelectedEndpoint] = useState('mean');
  const [selectedColumn, setSelectedColumn] = useState<NumericColumn>('coffee_cups_per_day');
  const [customValues, setCustomValues] = useState('');
  const [percentile, setPercentile] = useState(50);
  const [result, setResult] = useState<{ success: boolean; data?: unknown; error?: string } | null>(null);
  const [loading, setLoading] = useState(false);

  const serviceState = state.services[selectedService];
  const isServiceHealthy = serviceState.status === 'healthy';

  const endpoints = Object.keys(SERVICE_CONFIGS[selectedService].endpoints).filter(e => e !== 'health');

  const getValues = (): number[] => {
    if (customValues.trim()) {
      return customValues.split(',').map(v => parseFloat(v.trim())).filter(v => !isNaN(v));
    }
    return getColumnValues(selectedColumn);
  };

  const handleRun = async () => {
    setLoading(true);
    setResult(null);

    const values = getValues();
    const extraParams = selectedEndpoint === 'percentile' ? { p: percentile } : undefined;

    const response = await runCalculation(selectedService, selectedEndpoint, values, extraParams);

    setResult({
      success: response.success,
      data: response.result,
      error: response.error,
    });
    setLoading(false);
  };

  const handleColumnSelect = (column: NumericColumn) => {
    setSelectedColumn(column);
    setCustomValues('');
    setResult(null);
  };

  const requestBody = selectedEndpoint === 'percentile'
    ? { values: getValues(), p: percentile }
    : { values: getValues() };

  const dataSource = customValues.trim() ? 'Custom values' : COLUMN_LABELS[selectedColumn];

  return (
    <div className="testing-lab">
      <div className="testing-lab__header">
        <h1 className="testing-lab__title">The Unusual Office - Testing Lab</h1>
        <p className="testing-lab__subtitle">
          Analyze your quirky coworkers' data with your microservices
        </p>
      </div>

      <div className="testing-lab__data-section">
        <OfficeDataTable
          selectedColumn={selectedColumn}
          onColumnSelect={handleColumnSelect}
        />
      </div>

      <div className="testing-lab__grid">
        <Card className="testing-lab__config">
          <h3>Configuration</h3>

          <ColumnPicker
            selected={selectedColumn}
            onChange={handleColumnSelect}
          />

          <div className="testing-lab__field">
            <label>Service</label>
            <select
              value={selectedService}
              onChange={(e) => {
                setSelectedService(e.target.value as ServiceName);
                setSelectedEndpoint('mean');
                setResult(null);
              }}
            >
              <option value="stats-basic">Stats Basic (:8901)</option>
              <option value="stats-spread">Stats Spread (:8902)</option>
              <option value="stats-analysis">Stats Analysis (:8903)</option>
            </select>
            {!isServiceHealthy && (
              <span className="testing-lab__warning">Service not connected</span>
            )}
          </div>

          <div className="testing-lab__field">
            <label>Endpoint</label>
            <select
              value={selectedEndpoint}
              onChange={(e) => {
                setSelectedEndpoint(e.target.value);
                setResult(null);
              }}
            >
              {endpoints.map(ep => (
                <option key={ep} value={ep}>/{ep}</option>
              ))}
            </select>
          </div>

          <div className="testing-lab__field">
            <label>Or enter custom values (comma-separated)</label>
            <input
              type="text"
              value={customValues}
              onChange={(e) => setCustomValues(e.target.value)}
              placeholder="1, 2, 3, 4, 5"
            />
          </div>

          {selectedEndpoint === 'percentile' && (
            <div className="testing-lab__field">
              <label>Percentile (0-100)</label>
              <input
                type="number"
                min="0"
                max="100"
                value={percentile}
                onChange={(e) => setPercentile(Number(e.target.value))}
              />
            </div>
          )}

          <Button
            variant="primary"
            onClick={handleRun}
            loading={loading}
            disabled={!isServiceHealthy}
          >
            Run Calculation
          </Button>
        </Card>

        <div className="testing-lab__results">
          <Card className="testing-lab__request">
            <h3>Request</h3>
            <div className="testing-lab__endpoint-badge">
              <span className="testing-lab__method">POST</span>
              <code>http://localhost:{SERVICE_CONFIGS[selectedService].port}/{selectedEndpoint}</code>
            </div>
            <div className="testing-lab__data-source">
              Data: <strong>{dataSource}</strong> ({getValues().length} values)
            </div>
            <CodeBlock
              code={JSON.stringify(requestBody, null, 2)}
              language="json"
              filename="Request Body"
              maxHeight="300px"
            />
          </Card>

          <Card className="testing-lab__response" glow={result?.success ? 'success' : result?.error ? 'error' : 'none'}>
            <h3>Response Comparison</h3>
            {(() => {
              const values = getValues();
              const expected = calculateExpectedValue(selectedEndpoint, values, percentile);

              if (result) {
                if (result.success && result.data !== undefined) {
                  // Extract the result value - API returns { result: value } or { result: value, ... }
                  const actualValue = typeof result.data === 'object' && result.data !== null && 'result' in result.data
                    ? (result.data as { result: unknown }).result
                    : result.data;
                  const isMatch = expected !== null && compareValues(expected, actualValue);

                  return (
                    <div className="testing-lab__comparison">
                      <div className={`testing-lab__comparison-row ${isMatch ? 'testing-lab__comparison-row--match' : 'testing-lab__comparison-row--mismatch'}`}>
                        <div className="testing-lab__comparison-item">
                          <span className="testing-lab__comparison-label">Expected</span>
                          <pre className="testing-lab__comparison-value">
                            {expected !== null ? formatExpectedValue(expected) : 'N/A'}
                          </pre>
                        </div>
                        <div className="testing-lab__comparison-item">
                          <span className="testing-lab__comparison-label">Your API Response</span>
                          <pre className="testing-lab__comparison-value">
                            {JSON.stringify(actualValue, null, 2)}
                          </pre>
                        </div>
                        <div className="testing-lab__comparison-status">
                          {isMatch ? (
                            <span className="testing-lab__status-badge testing-lab__status-badge--match">
                              ✓ Match
                            </span>
                          ) : (
                            <span className="testing-lab__status-badge testing-lab__status-badge--mismatch">
                              ✗ Mismatch
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                } else {
                  // Error state - show error AND expected value
                  return (
                    <div className="testing-lab__comparison">
                      <div className="testing-lab__error">
                        <span className="testing-lab__error-icon">!</span>
                        <p>{result.error}</p>
                      </div>
                      {expected !== null && (
                        <div className="testing-lab__expected-hint">
                          <span className="testing-lab__expected-hint-label">Expected result:</span>
                          <pre className="testing-lab__expected-hint-value">
                            {formatExpectedValue(expected)}
                          </pre>
                        </div>
                      )}
                    </div>
                  );
                }
              } else {
                // No result yet - show placeholder with expected value hint
                return (
                  <div className="testing-lab__comparison">
                    <p className="testing-lab__placeholder">
                      Click "Run Calculation" to see the response
                    </p>
                    {expected !== null && (
                      <div className="testing-lab__expected-hint">
                        <span className="testing-lab__expected-hint-label">Expected result:</span>
                        <pre className="testing-lab__expected-hint-value">
                          {formatExpectedValue(expected)}
                        </pre>
                      </div>
                    )}
                  </div>
                );
              }
            })()}
          </Card>
        </div>
      </div>

      <Card className="testing-lab__tips">
        <h3>Tips for The Unusual Office</h3>
        <ul>
          <li>Make sure your service is running with <code>docker compose up --build</code></li>
          <li>Try <code>/outliers</code> on "Dad Jokes Told" - someone is an outlier!</li>
          <li>Compare "Meetings Survived" across the team with <code>/mean</code> and <code>/std</code></li>
          <li>Use <code>/percentile</code> to find who drinks more coffee than 90% of the office</li>
          <li>The <code>/summary</code> endpoint returns multiple statistics at once</li>
        </ul>
      </Card>
    </div>
  );
}
