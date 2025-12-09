interface MaxVizProps {
  values: number[];
  columnLabel: string;
  isPreview: boolean;
  result: number;
}

export function MaxViz({ values, columnLabel: _columnLabel, isPreview, result }: MaxVizProps) {
  const min = Math.min(...values);
  const max = Math.max(...values);

  const width = 200;
  const height = 70;
  const padding = { top: 20, right: 15, bottom: 20, left: 15 };
  const chartWidth = width - padding.left - padding.right;
  const centerY = height / 2;

  // Create dot positions
  const dotPositions = values.map(v => ({
    value: v,
    x: padding.left + ((v - min) / (max - min)) * chartWidth,
    isMax: v === result,
  }));

  return (
    <div className={`viz viz--max ${isPreview ? 'viz--preview' : ''}`}>
      <svg viewBox={`0 0 ${width} ${height}`} className="viz__svg">
        {/* Axis line */}
        <line
          x1={padding.left}
          y1={centerY}
          x2={padding.left + chartWidth}
          y2={centerY}
          className="viz__axis"
        />

        {/* Tick marks */}
        {[0, 0.25, 0.5, 0.75, 1].map((p, i) => (
          <g key={i}>
            <line
              x1={padding.left + p * chartWidth}
              y1={centerY - 4}
              x2={padding.left + p * chartWidth}
              y2={centerY + 4}
              className="viz__tick"
            />
            <text
              x={padding.left + p * chartWidth}
              y={centerY + 16}
              className="viz__tick-label"
              textAnchor="middle"
            >
              {(min + p * (max - min)).toFixed(0)}
            </text>
          </g>
        ))}

        {/* Data points */}
        {dotPositions.map((dot, i) => (
          <circle
            key={i}
            cx={dot.x}
            cy={centerY + (Math.random() - 0.5) * 6}
            r={dot.isMax ? 0 : 3}
            className="viz__dot"
            style={{ animationDelay: `${i * 0.02}s` }}
          />
        ))}

        {/* Maximum highlight */}
        <g className="viz__max-highlight">
          <circle
            cx={padding.left + chartWidth}
            cy={centerY}
            r="8"
            className="viz__max-circle"
          />
          <line
            x1={padding.left + chartWidth}
            y1={centerY - 15}
            x2={padding.left + chartWidth}
            y2={centerY + 15}
            className="viz__max-line"
          />
          <text
            x={padding.left + chartWidth}
            y={padding.top - 5}
            className="viz__value-label"
            textAnchor="middle"
          >
            MAX: {result}
          </text>
        </g>
      </svg>
    </div>
  );
}
