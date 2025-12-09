import React, { useMemo } from 'react';
import { calculateHistogramBins } from '../../utils/statistics';

interface HistogramChartProps {
  values: number[];
  label: string;
  binCount?: number;
  height?: number;
  showTooltips?: boolean;
}

export function HistogramChart({
  values,
  label,
  binCount = 8,
  height = 200,
  showTooltips = true,
}: HistogramChartProps) {
  const bins = useMemo(() => calculateHistogramBins(values, binCount), [values, binCount]);
  const maxCount = useMemo(() => Math.max(...bins.map(b => b.count), 1), [bins]);

  const padding = { top: 20, right: 20, bottom: 40, left: 50 };
  const chartWidth = 400;
  const chartHeight = height;
  const innerWidth = chartWidth - padding.left - padding.right;
  const innerHeight = chartHeight - padding.top - padding.bottom;

  const barWidth = innerWidth / bins.length - 4;

  const [hoveredBin, setHoveredBin] = React.useState<number | null>(null);

  return (
    <div className="histogram-chart">
      <svg
        viewBox={`0 0 ${chartWidth} ${chartHeight}`}
        className="histogram-chart__svg"
        preserveAspectRatio="xMidYMid meet"
      >
        {/* Y-axis */}
        <g className="histogram-chart__axis histogram-chart__axis--y">
          <line
            x1={padding.left}
            y1={padding.top}
            x2={padding.left}
            y2={chartHeight - padding.bottom}
            stroke="currentColor"
            strokeOpacity="0.2"
          />
          {[0, 0.25, 0.5, 0.75, 1].map((tick, i) => {
            const y = padding.top + innerHeight * (1 - tick);
            const value = Math.round(maxCount * tick);
            return (
              <g key={i}>
                <line
                  x1={padding.left - 5}
                  y1={y}
                  x2={padding.left}
                  y2={y}
                  stroke="currentColor"
                  strokeOpacity="0.3"
                />
                <text
                  x={padding.left - 10}
                  y={y}
                  textAnchor="end"
                  dominantBaseline="middle"
                  className="histogram-chart__tick-label"
                >
                  {value}
                </text>
              </g>
            );
          })}
        </g>

        {/* X-axis */}
        <g className="histogram-chart__axis histogram-chart__axis--x">
          <line
            x1={padding.left}
            y1={chartHeight - padding.bottom}
            x2={chartWidth - padding.right}
            y2={chartHeight - padding.bottom}
            stroke="currentColor"
            strokeOpacity="0.2"
          />
          {bins.map((bin, i) => {
            const x = padding.left + (i + 0.5) * (innerWidth / bins.length);
            return (
              <text
                key={i}
                x={x}
                y={chartHeight - padding.bottom + 20}
                textAnchor="middle"
                className="histogram-chart__tick-label"
              >
                {bin.min.toFixed(0)}
              </text>
            );
          })}
        </g>

        {/* Bars */}
        <g className="histogram-chart__bars">
          {bins.map((bin, i) => {
            const barHeight = (bin.count / maxCount) * innerHeight;
            const x = padding.left + i * (innerWidth / bins.length) + 2;
            const y = chartHeight - padding.bottom - barHeight;

            return (
              <g key={i}>
                <rect
                  x={x}
                  y={y}
                  width={barWidth}
                  height={barHeight}
                  className="histogram-chart__bar"
                  style={{ animationDelay: `${i * 0.05}s` }}
                  onMouseEnter={() => showTooltips && setHoveredBin(i)}
                  onMouseLeave={() => setHoveredBin(null)}
                />
                {hoveredBin === i && (
                  <g className="histogram-chart__tooltip">
                    <rect
                      x={x + barWidth / 2 - 30}
                      y={y - 30}
                      width="60"
                      height="24"
                      rx="4"
                      fill="var(--lab-bg-elevated)"
                      stroke="var(--lab-border)"
                    />
                    <text
                      x={x + barWidth / 2}
                      y={y - 14}
                      textAnchor="middle"
                      className="histogram-chart__tooltip-text"
                    >
                      Count: {bin.count}
                    </text>
                  </g>
                )}
              </g>
            );
          })}
        </g>

        {/* Label */}
        <text
          x={chartWidth / 2}
          y={chartHeight - 5}
          textAnchor="middle"
          className="histogram-chart__label"
        >
          {label}
        </text>
      </svg>
    </div>
  );
}
