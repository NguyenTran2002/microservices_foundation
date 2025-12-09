import { useMemo } from 'react';
import { calculateBoxPlotData } from '../../utils/statistics';

interface BoxPlotChartProps {
  values: number[];
  label: string;
  height?: number;
}

export function BoxPlotChart({
  values,
  label,
  height = 160,
}: BoxPlotChartProps) {
  const boxPlotData = useMemo(() => calculateBoxPlotData(values), [values]);

  const padding = { top: 30, right: 30, bottom: 40, left: 30 };
  const chartWidth = 400;
  const chartHeight = height;
  const innerWidth = chartWidth - padding.left - padding.right;
  const innerHeight = chartHeight - padding.top - padding.bottom;

  // Calculate the full data range including outliers
  const allValues = [...values];
  const dataMin = Math.min(...allValues);
  const dataMax = Math.max(...allValues);
  const range = dataMax - dataMin || 1;

  // Scale function
  const scale = (value: number) => {
    return padding.left + ((value - dataMin) / range) * innerWidth;
  };

  const centerY = padding.top + innerHeight / 2;
  const boxHeight = 40;

  return (
    <div className="boxplot-chart">
      <svg
        viewBox={`0 0 ${chartWidth} ${chartHeight}`}
        className="boxplot-chart__svg"
        preserveAspectRatio="xMidYMid meet"
      >
        {/* Axis line */}
        <line
          x1={padding.left}
          y1={chartHeight - padding.bottom}
          x2={chartWidth - padding.right}
          y2={chartHeight - padding.bottom}
          stroke="currentColor"
          strokeOpacity="0.2"
        />

        {/* Axis ticks */}
        {[0, 0.25, 0.5, 0.75, 1].map((tick, i) => {
          const value = dataMin + tick * range;
          const x = scale(value);
          return (
            <g key={i}>
              <line
                x1={x}
                y1={chartHeight - padding.bottom}
                x2={x}
                y2={chartHeight - padding.bottom + 5}
                stroke="currentColor"
                strokeOpacity="0.3"
              />
              <text
                x={x}
                y={chartHeight - padding.bottom + 20}
                textAnchor="middle"
                className="boxplot-chart__tick-label"
              >
                {value.toFixed(0)}
              </text>
            </g>
          );
        })}

        {/* Whisker lines */}
        <line
          x1={scale(boxPlotData.min)}
          y1={centerY}
          x2={scale(boxPlotData.q1)}
          y2={centerY}
          className="boxplot-chart__whisker"
        />
        <line
          x1={scale(boxPlotData.q3)}
          y1={centerY}
          x2={scale(boxPlotData.max)}
          y2={centerY}
          className="boxplot-chart__whisker"
        />

        {/* Whisker caps */}
        <line
          x1={scale(boxPlotData.min)}
          y1={centerY - 10}
          x2={scale(boxPlotData.min)}
          y2={centerY + 10}
          className="boxplot-chart__whisker-cap"
        />
        <line
          x1={scale(boxPlotData.max)}
          y1={centerY - 10}
          x2={scale(boxPlotData.max)}
          y2={centerY + 10}
          className="boxplot-chart__whisker-cap"
        />

        {/* Box (IQR) */}
        <rect
          x={scale(boxPlotData.q1)}
          y={centerY - boxHeight / 2}
          width={scale(boxPlotData.q3) - scale(boxPlotData.q1)}
          height={boxHeight}
          className="boxplot-chart__box"
        />

        {/* Median line */}
        <line
          x1={scale(boxPlotData.median)}
          y1={centerY - boxHeight / 2}
          x2={scale(boxPlotData.median)}
          y2={centerY + boxHeight / 2}
          className="boxplot-chart__median"
        />

        {/* Outliers */}
        {boxPlotData.outliers.map((outlier, i) => (
          <circle
            key={i}
            cx={scale(outlier)}
            cy={centerY}
            r="5"
            className="boxplot-chart__outlier"
          />
        ))}

        {/* Labels */}
        <g className="boxplot-chart__labels">
          <text
            x={scale(boxPlotData.q1)}
            y={centerY - boxHeight / 2 - 8}
            textAnchor="middle"
            className="boxplot-chart__value-label"
          >
            Q1: {boxPlotData.q1.toFixed(1)}
          </text>
          <text
            x={scale(boxPlotData.median)}
            y={centerY - boxHeight / 2 - 8}
            textAnchor="middle"
            className="boxplot-chart__value-label boxplot-chart__value-label--median"
          >
            Med: {boxPlotData.median.toFixed(1)}
          </text>
          <text
            x={scale(boxPlotData.q3)}
            y={centerY - boxHeight / 2 - 8}
            textAnchor="middle"
            className="boxplot-chart__value-label"
          >
            Q3: {boxPlotData.q3.toFixed(1)}
          </text>
        </g>

        {/* Chart label */}
        <text
          x={chartWidth / 2}
          y={chartHeight - 5}
          textAnchor="middle"
          className="boxplot-chart__label"
        >
          {label}
        </text>
      </svg>

      {boxPlotData.outliers.length > 0 && (
        <div className="boxplot-chart__outlier-note">
          {boxPlotData.outliers.length} outlier{boxPlotData.outliers.length > 1 ? 's' : ''} detected
        </div>
      )}
    </div>
  );
}
