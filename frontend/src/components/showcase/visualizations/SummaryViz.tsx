interface SummaryVizProps {
  values: number[];
  columnLabel: string;
  isPreview: boolean;
  result: {
    count: number;
    min: number;
    max: number;
    mean: number;
    std: number;
  };
}

export function SummaryViz({ values: _values, columnLabel: _columnLabel, isPreview, result }: SummaryVizProps) {
  const stats = [
    { label: 'Count', value: result.count, format: (v: number) => v.toString() },
    { label: 'Min', value: result.min, format: (v: number) => v.toFixed(1) },
    { label: 'Max', value: result.max, format: (v: number) => v.toFixed(1) },
    { label: 'Mean', value: result.mean, format: (v: number) => v.toFixed(2) },
    { label: 'Std', value: result.std, format: (v: number) => v.toFixed(2) },
  ];

  return (
    <div className={`viz viz--summary ${isPreview ? 'viz--preview' : ''}`}>
      <div className="viz__summary-grid">
        {stats.map((stat, i) => (
          <div
            key={stat.label}
            className="viz__summary-stat"
            style={{ animationDelay: `${i * 0.05}s` }}
          >
            <span className="viz__summary-value">{stat.format(stat.value)}</span>
            <span className="viz__summary-label">{stat.label}</span>
          </div>
        ))}
      </div>

      {/* Mini sparkline */}
      <div className="viz__summary-sparkline">
        <svg viewBox="0 0 100 20" preserveAspectRatio="none">
          {/* Range bar */}
          <rect
            x="0"
            y="8"
            width="100"
            height="4"
            rx="2"
            className="viz__summary-range-bg"
          />
          {/* Mean indicator */}
          <circle
            cx={((result.mean - result.min) / (result.max - result.min)) * 100}
            cy="10"
            r="4"
            className="viz__summary-mean-dot"
          />
          {/* Std range */}
          <rect
            x={Math.max(0, ((result.mean - result.std - result.min) / (result.max - result.min)) * 100)}
            y="6"
            width={Math.min(100, (result.std * 2 / (result.max - result.min)) * 100)}
            height="8"
            rx="2"
            className="viz__summary-std-range"
          />
        </svg>
      </div>
    </div>
  );
}
