import './ProgressBeaker.css';

interface ProgressBeakerProps {
  progress: number; // 0 to 1
  isHealthy: boolean;
  size?: 'sm' | 'md' | 'lg';
  animate?: boolean;
}

export function ProgressBeaker({
  progress,
  isHealthy,
  size = 'md',
  animate = true,
}: ProgressBeakerProps) {
  const isComplete = progress === 1;
  const fillPercent = Math.max(0, Math.min(1, progress)) * 100;

  // Test tube dimensions - taller and narrower
  const dimensions = {
    sm: { width: 24, height: 56, stroke: 1.5 },
    md: { width: 32, height: 76, stroke: 2 },
    lg: { width: 42, height: 100, stroke: 2.5 },
  };

  const { width, height, stroke } = dimensions[size];

  // Test tube geometry
  const tubeWidth = width * 0.5;
  const tubeLeft = (width - tubeWidth) / 2;
  const rimY = height * 0.08;
  const tubeTop = height * 0.12;
  const tubeBodyBottom = height * 0.82;
  const roundRadius = tubeWidth / 2;

  // Fill calculations
  const fillableHeight = tubeBodyBottom - tubeTop;
  const fillHeight = (fillableHeight * fillPercent) / 100;
  const fillTop = tubeBodyBottom - fillHeight;

  // Unique IDs for this instance
  const clipId = `tubeClip-${size}-${Math.random().toString(36).substr(2, 9)}`;
  const gradientId = `liquidGradient-${size}-${Math.random().toString(36).substr(2, 9)}`;

  return (
    <div className={`progress-beaker progress-beaker--${size} ${isComplete ? 'progress-beaker--complete' : ''}`}>
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        className="progress-beaker__svg"
      >
        <defs>
          {/* Glow filter for complete state */}
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Liquid gradient */}
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={isComplete ? 'var(--lab-success-light)' : 'var(--lab-accent-light)'} />
            <stop offset="100%" stopColor={isComplete ? 'var(--lab-success)' : 'var(--lab-accent)'} />
          </linearGradient>

          {/* Clip path for liquid inside tube */}
          <clipPath id={clipId}>
            <path d={getTestTubeClipPath(width, height)} />
          </clipPath>
        </defs>

        {/* Test tube background fill */}
        <path
          d={getTestTubePath(width, height)}
          fill="var(--lab-bg-dark)"
          stroke="none"
        />

        {/* Liquid fill - always render for smooth transitions */}
        {isHealthy && (
          <g clipPath={`url(#${clipId})`}>
            {/* Main liquid body */}
            <rect
              x={tubeLeft + stroke}
              y={fillTop}
              width={tubeWidth - stroke * 2}
              height={fillHeight + roundRadius + 10}
              fill={`url(#${gradientId})`}
              className={animate ? 'progress-beaker__liquid' : ''}
              style={{ opacity: progress > 0 ? 1 : 0 }}
            />
            {/* Wave effect on top of liquid */}
            {animate && (
              <ellipse
                cx={width / 2}
                cy={fillTop}
                rx={(tubeWidth - stroke * 2) / 2 - 1}
                ry={2}
                fill={isComplete ? 'var(--lab-success-light)' : 'var(--lab-accent-light)'}
                className="progress-beaker__wave"
                style={{ opacity: progress > 0 && fillPercent < 100 ? 1 : 0 }}
              />
            )}
          </g>
        )}

        {/* Bubbles when complete */}
        {isComplete && animate && (
          <>
            <circle
              cx={width * 0.4}
              cy={height * 0.5}
              r={2}
              fill="var(--lab-success-light)"
              className="progress-beaker__bubble progress-beaker__bubble--1"
            />
            <circle
              cx={width * 0.5}
              cy={height * 0.6}
              r={2.5}
              fill="var(--lab-success-light)"
              className="progress-beaker__bubble progress-beaker__bubble--2"
            />
            <circle
              cx={width * 0.6}
              cy={height * 0.45}
              r={1.5}
              fill="var(--lab-success-light)"
              className="progress-beaker__bubble progress-beaker__bubble--3"
            />
          </>
        )}

        {/* Test tube outline */}
        <path
          d={getTestTubePath(width, height)}
          fill="none"
          stroke={isHealthy ? 'var(--lab-text-muted)' : 'var(--lab-error)'}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeLinejoin="round"
          filter={isComplete ? 'url(#glow)' : undefined}
        />

        {/* Rim at top (thicker lip) */}
        <rect
          x={tubeLeft - stroke}
          y={rimY}
          width={tubeWidth + stroke * 2}
          height={stroke * 2}
          rx={stroke}
          fill={isHealthy ? 'var(--lab-text-muted)' : 'var(--lab-error)'}
        />

        {/* Measurement lines inside the tube */}
        {[0.25, 0.5, 0.75].map((level, i) => (
          <line
            key={i}
            x1={tubeLeft + stroke}
            y1={tubeBodyBottom - fillableHeight * level}
            x2={tubeLeft + stroke + 4}
            y2={tubeBodyBottom - fillableHeight * level}
            stroke={isHealthy ? 'var(--lab-text-muted)' : 'var(--lab-error)'}
            strokeWidth={1}
            opacity={0.5}
          />
        ))}

      </svg>

      {/* Progress label */}
      <span className="progress-beaker__label">
        {isHealthy ? `${Math.round(progress * 100)}%` : 'Offline'}
      </span>
    </div>
  );
}

// Creates the test tube outline path
function getTestTubePath(w: number, h: number): string {
  const tubeWidth = w * 0.5;
  const tubeLeft = (w - tubeWidth) / 2;
  const tubeRight = tubeLeft + tubeWidth;
  const tubeTop = h * 0.12;
  const tubeBodyBottom = h * 0.82;
  const roundRadius = tubeWidth / 2;

  return `
    M ${tubeLeft} ${tubeTop}
    L ${tubeLeft} ${tubeBodyBottom}
    A ${roundRadius} ${roundRadius} 0 0 0 ${tubeRight} ${tubeBodyBottom}
    L ${tubeRight} ${tubeTop}
  `;
}

// Creates the clip path for liquid fill (slightly inset)
function getTestTubeClipPath(w: number, h: number): string {
  const inset = 2;
  const tubeWidth = w * 0.5;
  const tubeLeft = (w - tubeWidth) / 2 + inset;
  const tubeRight = tubeLeft + tubeWidth - inset * 2;
  const tubeTop = h * 0.12;
  const tubeBodyBottom = h * 0.82;
  const roundRadius = (tubeWidth - inset * 2) / 2;

  return `
    M ${tubeLeft} ${tubeTop}
    L ${tubeLeft} ${tubeBodyBottom}
    A ${roundRadius} ${roundRadius} 0 0 0 ${tubeRight} ${tubeBodyBottom}
    L ${tubeRight} ${tubeTop}
    Z
  `;
}
