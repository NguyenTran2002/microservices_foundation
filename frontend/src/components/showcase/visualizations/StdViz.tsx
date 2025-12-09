import { calculateMean } from '../../../utils/statistics';

interface StdVizProps {
  values: number[];
  columnLabel: string;
  isPreview: boolean;
  result: number;
}

export function StdViz({ values, columnLabel: _columnLabel, isPreview, result }: StdVizProps) {
  const mean = calculateMean(values);
  const min = Math.min(...values);
  const max = Math.max(...values);

  const width = 200;
  const height = 80;
  const padding = { top: 15, right: 15, bottom: 18, left: 15 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;

  // Calculate positions
  const meanX = padding.left + ((mean - min) / (max - min)) * chartWidth;
  const stdWidth = (result / (max - min)) * chartWidth;

  // Create bell curve path
  const createBellCurve = () => {
    const points: string[] = [];
    const numPoints = 50;

    for (let i = 0; i <= numPoints; i++) {
      const t = i / numPoints;
      const x = padding.left + t * chartWidth;
      const valueAtX = min + t * (max - min);

      // Gaussian function
      const exponent = -Math.pow(valueAtX - mean, 2) / (2 * Math.pow(result, 2));
      const y = padding.top + chartHeight - Math.exp(exponent) * chartHeight * 0.9;

      points.push(`${i === 0 ? 'M' : 'L'} ${x} ${y}`);
    }

    return points.join(' ');
  };

  return (
    <div className={`viz viz--std ${isPreview ? 'viz--preview' : ''}`}>
      <svg viewBox={`0 0 ${width} ${height}`} className="viz__svg">
        {/* ±1 std band */}
        <rect
          x={Math.max(padding.left, meanX - stdWidth)}
          y={padding.top}
          width={Math.min(stdWidth * 2, chartWidth)}
          height={chartHeight}
          className="viz__std-band"
        />

        {/* ±2 std band (lighter) */}
        <rect
          x={Math.max(padding.left, meanX - stdWidth * 2)}
          y={padding.top}
          width={Math.min(stdWidth * 4, chartWidth)}
          height={chartHeight}
          className="viz__std-band viz__std-band--outer"
        />

        {/* Bell curve */}
        <path
          d={createBellCurve()}
          className="viz__bell-curve"
          fill="none"
        />

        {/* Mean line */}
        <line
          x1={meanX}
          y1={padding.top}
          x2={meanX}
          y2={padding.top + chartHeight}
          className="viz__mean-line"
        />

        {/* Std deviation markers */}
        <g className="viz__std-markers">
          {/* -1 std */}
          {meanX - stdWidth >= padding.left && (
            <line
              x1={meanX - stdWidth}
              y1={padding.top + chartHeight - 10}
              x2={meanX - stdWidth}
              y2={padding.top + chartHeight + 5}
              className="viz__std-marker"
            />
          )}
          {/* +1 std */}
          {meanX + stdWidth <= padding.left + chartWidth && (
            <line
              x1={meanX + stdWidth}
              y1={padding.top + chartHeight - 10}
              x2={meanX + stdWidth}
              y2={padding.top + chartHeight + 5}
              className="viz__std-marker"
            />
          )}
        </g>

        {/* Axis */}
        <line
          x1={padding.left}
          y1={padding.top + chartHeight}
          x2={padding.left + chartWidth}
          y2={padding.top + chartHeight}
          className="viz__axis"
        />

        {/* Label */}
        <text
          x={width / 2}
          y={height - 2}
          className="viz__label"
          textAnchor="middle"
        >
          σ = {result.toFixed(2)}
        </text>
      </svg>
    </div>
  );
}
