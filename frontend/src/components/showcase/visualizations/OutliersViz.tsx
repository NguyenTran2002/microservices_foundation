import { useMemo } from 'react';
import { calculateQuartiles } from '../../../utils/statistics';

interface OutliersVizProps {
  values: number[];
  columnLabel: string;
  isPreview: boolean;
  result: number[];
}

export function OutliersViz({ values, columnLabel: _columnLabel, isPreview, result }: OutliersVizProps) {
  const min = Math.min(...values);
  const max = Math.max(...values);
  const { q1, q3 } = calculateQuartiles(values);
  const iqr = q3 - q1;
  const lowerBound = q1 - 1.5 * iqr;
  const upperBound = q3 + 1.5 * iqr;

  const width = 200;
  const height = 75;
  const padding = { top: 18, right: 15, bottom: 18, left: 15 };
  const chartWidth = width - padding.left - padding.right;
  const centerY = height / 2;

  // Position dots
  const dots = useMemo(() => {
    // Jitter dots vertically to avoid overlap
    const jitterMap = new Map<number, number>();
    return values.map((v) => {
      const key = Math.round(v * 10);
      const count = jitterMap.get(key) || 0;
      jitterMap.set(key, count + 1);

      return {
        value: v,
        x: padding.left + ((v - min) / (max - min)) * chartWidth,
        y: centerY + (count % 3 - 1) * 6,
        isOutlier: result.includes(v),
      };
    });
  }, [values, result, min, max, chartWidth]);

  // Calculate bound positions
  const lowerBoundX = padding.left + Math.max(0, ((lowerBound - min) / (max - min))) * chartWidth;
  const upperBoundX = padding.left + Math.min(1, ((upperBound - min) / (max - min))) * chartWidth;

  return (
    <div className={`viz viz--outliers ${isPreview ? 'viz--preview' : ''}`}>
      <svg viewBox={`0 0 ${width} ${height}`} className="viz__svg">
        {/* Normal range background */}
        <rect
          x={lowerBoundX}
          y={centerY - 15}
          width={upperBoundX - lowerBoundX}
          height={30}
          rx="4"
          className="viz__outliers-normal-range"
        />

        {/* Axis */}
        <line
          x1={padding.left}
          y1={centerY}
          x2={padding.left + chartWidth}
          y2={centerY}
          className="viz__axis"
        />

        {/* Bounds markers */}
        {lowerBound >= min && (
          <line
            x1={lowerBoundX}
            y1={centerY - 18}
            x2={lowerBoundX}
            y2={centerY + 18}
            className="viz__bound-line"
            strokeDasharray="3 2"
          />
        )}
        {upperBound <= max && (
          <line
            x1={upperBoundX}
            y1={centerY - 18}
            x2={upperBoundX}
            y2={centerY + 18}
            className="viz__bound-line"
            strokeDasharray="3 2"
          />
        )}

        {/* Data points */}
        {dots.map((dot, i) => (
          <circle
            key={i}
            cx={dot.x}
            cy={dot.y}
            r={dot.isOutlier ? 5 : 3}
            className={`viz__dot ${dot.isOutlier ? 'viz__dot--outlier' : ''}`}
            style={{ animationDelay: `${i * 0.02}s` }}
          />
        ))}

        {/* Outlier labels */}
        {result.length > 0 && (
          <text
            x={width / 2}
            y={height - 3}
            className="viz__label"
            textAnchor="middle"
          >
            {result.length} outlier{result.length !== 1 ? 's' : ''} detected
          </text>
        )}
        {result.length === 0 && (
          <text
            x={width / 2}
            y={height - 3}
            className="viz__label viz__label--success"
            textAnchor="middle"
          >
            No outliers
          </text>
        )}
      </svg>
    </div>
  );
}
