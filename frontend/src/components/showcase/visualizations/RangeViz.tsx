interface RangeVizProps {
  values: number[];
  columnLabel: string;
  isPreview: boolean;
  result: number;
}

export function RangeViz({ values, columnLabel: _columnLabel, isPreview, result }: RangeVizProps) {
  const min = Math.min(...values);
  const max = Math.max(...values);

  const width = 200;
  const height = 70;
  const padding = { top: 25, right: 15, bottom: 18, left: 15 };
  const chartWidth = width - padding.left - padding.right;
  const centerY = height / 2 + 5;
  const barHeight = 16;

  return (
    <div className={`viz viz--range ${isPreview ? 'viz--preview' : ''}`}>
      <svg viewBox={`0 0 ${width} ${height}`} className="viz__svg">
        {/* Background track */}
        <rect
          x={padding.left}
          y={centerY - barHeight / 2}
          width={chartWidth}
          height={barHeight}
          rx={barHeight / 2}
          className="viz__range-track"
        />

        {/* Range bar */}
        <rect
          x={padding.left}
          y={centerY - barHeight / 2}
          width={chartWidth}
          height={barHeight}
          rx={barHeight / 2}
          className="viz__range-bar"
        />

        {/* Min endpoint */}
        <g className="viz__range-endpoint viz__range-endpoint--min">
          <circle
            cx={padding.left}
            cy={centerY}
            r="6"
            className="viz__range-dot"
          />
          <text
            x={padding.left}
            y={centerY + barHeight / 2 + 12}
            className="viz__tick-label"
            textAnchor="middle"
          >
            {min}
          </text>
        </g>

        {/* Max endpoint */}
        <g className="viz__range-endpoint viz__range-endpoint--max">
          <circle
            cx={padding.left + chartWidth}
            cy={centerY}
            r="6"
            className="viz__range-dot"
          />
          <text
            x={padding.left + chartWidth}
            y={centerY + barHeight / 2 + 12}
            className="viz__tick-label"
            textAnchor="middle"
          >
            {max}
          </text>
        </g>

        {/* Range value label */}
        <g className="viz__range-label">
          <rect
            x={width / 2 - 30}
            y={padding.top - 18}
            width="60"
            height="18"
            rx="4"
            className="viz__range-value-bg"
          />
          <text
            x={width / 2}
            y={padding.top - 6}
            className="viz__range-value"
            textAnchor="middle"
          >
            Range: {result}
          </text>
        </g>

        {/* Arrows indicating span */}
        <g className="viz__range-arrows">
          <path
            d={`M${padding.left + 15} ${centerY} L${padding.left + 25} ${centerY - 4} L${padding.left + 25} ${centerY + 4} Z`}
            className="viz__range-arrow"
          />
          <path
            d={`M${padding.left + chartWidth - 15} ${centerY} L${padding.left + chartWidth - 25} ${centerY - 4} L${padding.left + chartWidth - 25} ${centerY + 4} Z`}
            className="viz__range-arrow"
          />
          <line
            x1={padding.left + 25}
            y1={centerY}
            x2={padding.left + chartWidth - 25}
            y2={centerY}
            className="viz__range-span-line"
            strokeDasharray="4 2"
          />
        </g>
      </svg>
    </div>
  );
}
