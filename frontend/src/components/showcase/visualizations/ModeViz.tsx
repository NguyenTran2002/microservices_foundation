import { useMemo } from 'react';

interface ModeVizProps {
  values: number[];
  columnLabel: string;
  isPreview: boolean;
  result: number | number[];
}

export function ModeViz({ values, columnLabel: _columnLabel, isPreview, result }: ModeVizProps) {
  // Count frequency of each value
  const frequencyData = useMemo(() => {
    const freq: Record<number, number> = {};
    for (const v of values) {
      freq[v] = (freq[v] || 0) + 1;
    }

    // Sort by value and take top values
    const entries = Object.entries(freq)
      .map(([val, count]) => ({ value: Number(val), count }))
      .sort((a, b) => a.value - b.value);

    // Group into bins if too many unique values
    if (entries.length > 10) {
      const min = Math.min(...values);
      const max = Math.max(...values);
      const binCount = 8;
      const binWidth = (max - min) / binCount;

      const bins: { label: string; count: number; isMode: boolean }[] = [];
      for (let i = 0; i < binCount; i++) {
        const binMin = min + i * binWidth;
        const binMax = binMin + binWidth;
        const count = values.filter(v => v >= binMin && v < (i === binCount - 1 ? binMax + 1 : binMax)).length;
        bins.push({
          label: `${binMin.toFixed(0)}`,
          count,
          isMode: false,
        });
      }

      // Mark mode bins
      const modes = Array.isArray(result) ? result : [result];
      for (const mode of modes) {
        const binIndex = Math.min(Math.floor((mode - min) / binWidth), binCount - 1);
        if (bins[binIndex]) bins[binIndex].isMode = true;
      }

      return bins;
    }

    // Mark mode values
    const modes = Array.isArray(result) ? result : [result];
    return entries.map(({ value, count }) => ({
      label: value.toString(),
      count,
      isMode: modes.includes(value),
    }));
  }, [values, result]);

  const maxCount = Math.max(...frequencyData.map(d => d.count));

  const width = 200;
  const height = 80;
  const padding = { top: 10, right: 10, bottom: 22, left: 10 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;
  const barWidth = Math.min(chartWidth / frequencyData.length - 3, 20);
  const totalBarsWidth = frequencyData.length * (barWidth + 3);
  const startX = padding.left + (chartWidth - totalBarsWidth) / 2;

  return (
    <div className={`viz viz--mode ${isPreview ? 'viz--preview' : ''}`}>
      <svg viewBox={`0 0 ${width} ${height}`} className="viz__svg">
        {frequencyData.map((d, i) => {
          const barHeight = (d.count / maxCount) * chartHeight;
          const x = startX + i * (barWidth + 3);
          const y = padding.top + chartHeight - barHeight;

          return (
            <g key={i}>
              <rect
                x={x}
                y={y}
                width={barWidth}
                height={barHeight}
                className={`viz__bar ${d.isMode ? 'viz__bar--mode' : ''}`}
                style={{ animationDelay: `${i * 0.03}s` }}
              />
              {d.isMode && (
                <polygon
                  points={`${x + barWidth / 2},${y - 8} ${x + barWidth / 2 - 4},${y - 3} ${x + barWidth / 2 + 4},${y - 3}`}
                  className="viz__mode-marker"
                />
              )}
              {frequencyData.length <= 8 && (
                <text
                  x={x + barWidth / 2}
                  y={height - 4}
                  className="viz__tick-label"
                  textAnchor="middle"
                >
                  {d.label}
                </text>
              )}
            </g>
          );
        })}

        {/* Axis */}
        <line
          x1={padding.left}
          y1={padding.top + chartHeight}
          x2={padding.left + chartWidth}
          y2={padding.top + chartHeight}
          className="viz__axis"
        />
      </svg>
    </div>
  );
}
