import { useState } from 'react';
import { calculatePercentile } from '../../../utils/statistics';

interface PercentileVizProps {
  values: number[];
  columnLabel: string;
  isPreview: boolean;
  result: number;
}

export function PercentileViz({ values, columnLabel: _columnLabel, isPreview, result: _result }: PercentileVizProps) {
  const [percentile, setPercentile] = useState(50);
  const currentValue = calculatePercentile(values, percentile);

  const width = 200;
  const height = 75;
  const padding = { top: 20, right: 15, bottom: 25, left: 15 };
  const chartWidth = width - padding.left - padding.right;
  const barHeight = 20;
  const centerY = height / 2;

  // Calculate fill width based on percentile
  const fillWidth = (percentile / 100) * chartWidth;
  const markerX = padding.left + fillWidth;

  return (
    <div className={`viz viz--percentile ${isPreview ? 'viz--preview' : ''}`}>
      <svg viewBox={`0 0 ${width} ${height}`} className="viz__svg">
        {/* Background track */}
        <rect
          x={padding.left}
          y={centerY - barHeight / 2}
          width={chartWidth}
          height={barHeight}
          rx="4"
          className="viz__percentile-track"
        />

        {/* Fill */}
        <rect
          x={padding.left}
          y={centerY - barHeight / 2}
          width={fillWidth}
          height={barHeight}
          rx="4"
          className="viz__percentile-fill"
        />

        {/* Tick marks */}
        {[0, 25, 50, 75, 100].map((p) => {
          const x = padding.left + (p / 100) * chartWidth;
          return (
            <g key={p}>
              <line
                x1={x}
                y1={centerY - barHeight / 2 - 3}
                x2={x}
                y2={centerY + barHeight / 2 + 3}
                className="viz__percentile-tick"
              />
              <text
                x={x}
                y={height - 5}
                className="viz__tick-label"
                textAnchor="middle"
              >
                {p}%
              </text>
            </g>
          );
        })}

        {/* Marker */}
        <g className="viz__percentile-marker">
          <polygon
            points={`${markerX},${centerY - barHeight / 2 - 2} ${markerX - 6},${centerY - barHeight / 2 - 12} ${markerX + 6},${centerY - barHeight / 2 - 12}`}
            className="viz__percentile-arrow"
          />
          <text
            x={markerX}
            y={padding.top - 8}
            className="viz__value-label"
            textAnchor="middle"
          >
            P{percentile}: {currentValue.toFixed(1)}
          </text>
        </g>
      </svg>

      {/* Interactive slider */}
      <div className="viz__percentile-control">
        <input
          type="range"
          min="0"
          max="100"
          value={percentile}
          onChange={(e) => setPercentile(Number(e.target.value))}
          className="viz__percentile-slider"
        />
      </div>
    </div>
  );
}
