import { useMemo } from 'react';
import {
  NUMERIC_COLUMNS,
  COLUMN_LABELS,
  type NumericColumn,
} from '../../data/office-dataset';
import type { EndpointStatus } from '../../types';
import {
  calculateMean,
  calculateMedian,
  calculateMode,
  calculateStd,
  calculatePercentile,
  calculateOutliers,
} from '../../utils/statistics';
import { LockedPlaceholder } from './LockedPlaceholder';
import { MeanViz } from './visualizations/MeanViz';
import { MedianViz } from './visualizations/MedianViz';
import { ModeViz } from './visualizations/ModeViz';
import { MinViz } from './visualizations/MinViz';
import { MaxViz } from './visualizations/MaxViz';
import { RangeViz } from './visualizations/RangeViz';
import { StdViz } from './visualizations/StdViz';
import { PercentileViz } from './visualizations/PercentileViz';
import { OutliersViz } from './visualizations/OutliersViz';
import { SummaryViz } from './visualizations/SummaryViz';

interface EndpointCardProps {
  endpoint: string;
  isWorking: boolean;
  status: EndpointStatus;
  previewMode: boolean;
  selectedColumn: NumericColumn;
  onColumnChange: (column: NumericColumn) => void;
  values: number[];
  description: string;
  animationDelay: number;
}

export function EndpointCard({
  endpoint,
  isWorking,
  status: _status,
  previewMode,
  selectedColumn,
  onColumnChange,
  values,
  description,
  animationDelay,
}: EndpointCardProps) {
  // Determine display mode
  const showVisualization = isWorking || previewMode;
  const isPreview = !isWorking && previewMode;

  // Calculate the stat value for display
  const statValue = useMemo(() => {
    if (!showVisualization) return null;

    switch (endpoint) {
      case 'mean':
        return calculateMean(values);
      case 'median':
        return calculateMedian(values);
      case 'mode':
        return calculateMode(values);
      case 'min':
        return Math.min(...values);
      case 'max':
        return Math.max(...values);
      case 'range':
        return Math.max(...values) - Math.min(...values);
      case 'std':
        return calculateStd(values);
      case 'percentile':
        return calculatePercentile(values, 50); // Default to 50th percentile
      case 'outliers':
        return calculateOutliers(values);
      case 'summary':
        return {
          count: values.length,
          min: Math.min(...values),
          max: Math.max(...values),
          mean: calculateMean(values),
          std: calculateStd(values),
        };
      default:
        return null;
    }
  }, [endpoint, values, showVisualization]);

  // Render the appropriate visualization
  const renderVisualization = () => {
    if (!showVisualization) {
      return <LockedPlaceholder endpoint={endpoint} description={description} />;
    }

    const vizProps = {
      values,
      columnLabel: COLUMN_LABELS[selectedColumn],
      isPreview,
    };

    switch (endpoint) {
      case 'mean':
        return <MeanViz {...vizProps} result={statValue as number} />;
      case 'median':
        return <MedianViz {...vizProps} result={statValue as number} />;
      case 'mode':
        return <ModeViz {...vizProps} result={statValue as number | number[]} />;
      case 'min':
        return <MinViz {...vizProps} result={statValue as number} />;
      case 'max':
        return <MaxViz {...vizProps} result={statValue as number} />;
      case 'range':
        return <RangeViz {...vizProps} result={statValue as number} />;
      case 'std':
        return <StdViz {...vizProps} result={statValue as number} />;
      case 'percentile':
        return <PercentileViz {...vizProps} result={statValue as number} />;
      case 'outliers':
        return <OutliersViz {...vizProps} result={statValue as number[]} />;
      case 'summary':
        return <SummaryViz {...vizProps} result={statValue as { count: number; min: number; max: number; mean: number; std: number }} />;
      default:
        return null;
    }
  };

  // Format the stat value for display
  const formatStatValue = () => {
    if (statValue === null) return '—';

    if (Array.isArray(statValue)) {
      if (statValue.length === 0) return 'None';
      if (statValue.length > 3) return `[${statValue.length} values]`;
      return statValue.map(v => typeof v === 'number' ? v.toFixed(1) : v).join(', ');
    }

    if (typeof statValue === 'object') {
      return 'Summary';
    }

    if (typeof statValue === 'number') {
      return Number.isInteger(statValue) ? statValue.toString() : statValue.toFixed(2);
    }

    return String(statValue);
  };

  return (
    <article
      className={`endpoint-card ${
        isWorking ? 'endpoint-card--live' : ''
      } ${isPreview ? 'endpoint-card--preview' : ''} ${
        !showVisualization ? 'endpoint-card--locked' : ''
      }`}
      style={{ animationDelay: `${animationDelay}s` }}
    >
      {/* Card Header */}
      <header className="endpoint-card__header">
        <div className="endpoint-card__title-row">
          <code className="endpoint-card__endpoint">/{endpoint}</code>
          {isWorking && (
            <span className="endpoint-card__live-badge">
              <span className="endpoint-card__live-dot" />
              LIVE
            </span>
          )}
          {isPreview && (
            <span className="endpoint-card__preview-badge">PREVIEW</span>
          )}
        </div>

        {showVisualization && (
          <div className="endpoint-card__result">
            <span className="endpoint-card__result-value">{formatStatValue()}</span>
          </div>
        )}
      </header>

      {/* Visualization Area */}
      <div className="endpoint-card__viz">
        {renderVisualization()}
      </div>

      {/* Column Selector (only when showing visualization) */}
      {showVisualization && (
        <footer className="endpoint-card__footer">
          <select
            className="endpoint-card__column-select"
            value={selectedColumn}
            onChange={(e) => onColumnChange(e.target.value as NumericColumn)}
          >
            {NUMERIC_COLUMNS.map((col) => (
              <option key={col} value={col}>
                {COLUMN_LABELS[col]}
              </option>
            ))}
          </select>
        </footer>
      )}
    </article>
  );
}
