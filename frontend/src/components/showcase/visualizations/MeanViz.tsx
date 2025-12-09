import { useMemo } from 'react';
import { calculateHistogramBins } from '../../../utils/statistics';

interface MeanVizProps {
  values: number[];
  columnLabel: string;
  isPreview: boolean;
  result: number;
}

export function MeanViz({ values, columnLabel: _columnLabel, isPreview, result }: MeanVizProps) {
  const bins = useMemo(() => calculateHistogramBins(values, 8), [values]);
  const maxCount = Math.max(...bins.map(b => b.count));
  const min = Math.min(...values);
  const max = Math.max(...values);

  // Calculate mean position as percentage
  const meanPercent = ((result - min) / (max - min)) * 100;

  const width = 200;
  const height = 80;
  const padding = { top: 10, right: 15, bottom: 20, left: 15 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;
  const barWidth = chartWidth / bins.length - 2;

  return (
    <div className={`viz viz--mean ${isPreview ? 'viz--preview' : ''}`}>
      <svg viewBox={`0 0 ${width} ${height}`} className="viz__svg">
        {/* Bars */}
        {bins.map((bin, i) => {
          const barHeight = (bin.count / maxCount) * chartHeight;
          const x = padding.left + i * (chartWidth / bins.length) + 1;
          const y = padding.top + chartHeight - barHeight;

          return (
            <rect
              key={i}
              x={x}
              y={y}
              width={barWidth}
              height={barHeight}
              className="viz__bar"
              style={{ animationDelay: `${i * 0.05}s` }}
            />
          );
        })}

        {/* Mean line */}
        <line
          x1={padding.left + (meanPercent / 100) * chartWidth}
          y1={padding.top - 5}
          x2={padding.left + (meanPercent / 100) * chartWidth}
          y2={padding.top + chartHeight + 5}
          className="viz__mean-line"
        />

        {/* Mean marker */}
        <circle
          cx={padding.left + (meanPercent / 100) * chartWidth}
          cy={padding.top - 5}
          r="4"
          className="viz__mean-marker"
        />

        {/* Mean label */}
        <text
          x={padding.left + (meanPercent / 100) * chartWidth}
          y={height - 2}
          className="viz__label"
          textAnchor="middle"
        >
          μ = {result.toFixed(1)}
        </text>
      </svg>
    </div>
  );
}
