import { useMemo } from 'react';
import { calculateMean } from '../../../utils/statistics';

interface MedianVizProps {
  values: number[];
  columnLabel: string;
  isPreview: boolean;
  result: number;
}

export function MedianViz({ values, columnLabel: _columnLabel, isPreview, result }: MedianVizProps) {
  const sortedValues = useMemo(() => [...values].sort((a, b) => a - b), [values]);
  const min = sortedValues[0];
  const max = sortedValues[sortedValues.length - 1];
  const mean = calculateMean(values);

  // Calculate positions as percentages
  const medianPercent = ((result - min) / (max - min)) * 100;
  const meanPercent = ((mean - min) / (max - min)) * 100;

  const width = 200;
  const height = 80;
  const padding = { top: 15, right: 15, bottom: 20, left: 15 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;

  // Create a density estimate (simplified)
  const createCurvePath = () => {
    const points: string[] = [];
    const numPoints = 50;

    for (let i = 0; i <= numPoints; i++) {
      const x = padding.left + (i / numPoints) * chartWidth;
      const valueAtPoint = min + (i / numPoints) * (max - min);

      // Count values near this point (kernel density estimate)
      let density = 0;
      const bandwidth = (max - min) / 10;
      for (const v of values) {
        const dist = Math.abs(v - valueAtPoint);
        if (dist < bandwidth) {
          density += (1 - dist / bandwidth);
        }
      }

      const y = padding.top + chartHeight - (density / values.length) * chartHeight * 3;
      points.push(`${i === 0 ? 'M' : 'L'} ${x} ${y}`);
    }

    // Close the path
    points.push(`L ${padding.left + chartWidth} ${padding.top + chartHeight}`);
    points.push(`L ${padding.left} ${padding.top + chartHeight}`);
    points.push('Z');

    return points.join(' ');
  };

  return (
    <div className={`viz viz--median ${isPreview ? 'viz--preview' : ''}`}>
      <svg viewBox={`0 0 ${width} ${height}`} className="viz__svg">
        {/* Distribution curve */}
        <path
          d={createCurvePath()}
          className="viz__distribution"
        />

        {/* Mean line (for comparison) */}
        <line
          x1={padding.left + (meanPercent / 100) * chartWidth}
          y1={padding.top}
          x2={padding.left + (meanPercent / 100) * chartWidth}
          y2={padding.top + chartHeight}
          className="viz__mean-line viz__mean-line--secondary"
          strokeDasharray="3 3"
        />

        {/* Median line */}
        <line
          x1={padding.left + (medianPercent / 100) * chartWidth}
          y1={padding.top - 5}
          x2={padding.left + (medianPercent / 100) * chartWidth}
          y2={padding.top + chartHeight}
          className="viz__median-line"
        />

        {/* Median marker */}
        <polygon
          points={`
            ${padding.left + (medianPercent / 100) * chartWidth},${padding.top - 8}
            ${padding.left + (medianPercent / 100) * chartWidth - 5},${padding.top - 15}
            ${padding.left + (medianPercent / 100) * chartWidth + 5},${padding.top - 15}
          `}
          className="viz__median-marker"
        />

        {/* Axis */}
        <line
          x1={padding.left}
          y1={padding.top + chartHeight}
          x2={padding.left + chartWidth}
          y2={padding.top + chartHeight}
          className="viz__axis"
        />

        {/* Labels */}
        <text
          x={padding.left + (medianPercent / 100) * chartWidth}
          y={height - 2}
          className="viz__label"
          textAnchor="middle"
        >
          Med: {result.toFixed(1)}
        </text>
      </svg>
    </div>
  );
}
