interface LockedPlaceholderProps {
  endpoint: string;
  description: string;
}

// SVG silhouettes for each visualization type
const SILHOUETTES: Record<string, JSX.Element> = {
  mean: (
    <svg viewBox="0 0 120 60" className="locked-placeholder__svg">
      {/* Histogram bars silhouette */}
      <rect x="10" y="35" width="12" height="20" rx="2" className="locked-placeholder__shape" />
      <rect x="26" y="25" width="12" height="30" rx="2" className="locked-placeholder__shape" />
      <rect x="42" y="15" width="12" height="40" rx="2" className="locked-placeholder__shape" />
      <rect x="58" y="20" width="12" height="35" rx="2" className="locked-placeholder__shape" />
      <rect x="74" y="30" width="12" height="25" rx="2" className="locked-placeholder__shape" />
      <rect x="90" y="40" width="12" height="15" rx="2" className="locked-placeholder__shape" />
      {/* Mean line silhouette */}
      <line x1="5" y1="28" x2="115" y2="28" className="locked-placeholder__line" strokeDasharray="4 2" />
    </svg>
  ),
  median: (
    <svg viewBox="0 0 120 60" className="locked-placeholder__svg">
      {/* Distribution curve silhouette */}
      <path
        d="M10 55 Q30 55, 40 35 Q50 15, 60 15 Q70 15, 80 35 Q90 55, 110 55"
        className="locked-placeholder__curve"
        fill="none"
      />
      {/* Median line */}
      <line x1="60" y1="10" x2="60" y2="58" className="locked-placeholder__line" strokeDasharray="4 2" />
      <circle cx="60" cy="15" r="3" className="locked-placeholder__dot" />
    </svg>
  ),
  mode: (
    <svg viewBox="0 0 120 60" className="locked-placeholder__svg">
      {/* Bar chart with highlighted mode */}
      <rect x="10" y="40" width="16" height="15" rx="2" className="locked-placeholder__shape" />
      <rect x="30" y="30" width="16" height="25" rx="2" className="locked-placeholder__shape" />
      <rect x="50" y="12" width="16" height="43" rx="2" className="locked-placeholder__shape--highlight" />
      <rect x="70" y="35" width="16" height="20" rx="2" className="locked-placeholder__shape" />
      <rect x="90" y="45" width="16" height="10" rx="2" className="locked-placeholder__shape" />
    </svg>
  ),
  min: (
    <svg viewBox="0 0 120 60" className="locked-placeholder__svg">
      {/* Number line with min marker */}
      <line x1="10" y1="35" x2="110" y2="35" className="locked-placeholder__line" />
      <circle cx="15" cy="35" r="6" className="locked-placeholder__dot--highlight" />
      <line x1="15" y1="25" x2="15" y2="45" className="locked-placeholder__line" strokeWidth="2" />
      {/* Tick marks */}
      {[30, 50, 70, 90, 105].map((x, i) => (
        <line key={i} x1={x} y1="32" x2={x} y2="38" className="locked-placeholder__tick" />
      ))}
    </svg>
  ),
  max: (
    <svg viewBox="0 0 120 60" className="locked-placeholder__svg">
      {/* Number line with max marker */}
      <line x1="10" y1="35" x2="110" y2="35" className="locked-placeholder__line" />
      <circle cx="105" cy="35" r="6" className="locked-placeholder__dot--highlight" />
      <line x1="105" y1="25" x2="105" y2="45" className="locked-placeholder__line" strokeWidth="2" />
      {/* Tick marks */}
      {[15, 30, 50, 70, 90].map((x, i) => (
        <line key={i} x1={x} y1="32" x2={x} y2="38" className="locked-placeholder__tick" />
      ))}
    </svg>
  ),
  range: (
    <svg viewBox="0 0 120 60" className="locked-placeholder__svg">
      {/* Range bar visualization */}
      <line x1="10" y1="35" x2="110" y2="35" className="locked-placeholder__line" />
      <rect x="20" y="28" width="80" height="14" rx="7" className="locked-placeholder__range-bar" />
      {/* Endpoints */}
      <circle cx="20" cy="35" r="4" className="locked-placeholder__dot" />
      <circle cx="100" cy="35" r="4" className="locked-placeholder__dot" />
      {/* Arrow indicators */}
      <path d="M25 20 L20 28 L15 20" className="locked-placeholder__arrow" fill="none" />
      <path d="M95 20 L100 28 L105 20" className="locked-placeholder__arrow" fill="none" />
    </svg>
  ),
  std: (
    <svg viewBox="0 0 120 60" className="locked-placeholder__svg">
      {/* Bell curve with std bands */}
      <path
        d="M10 55 Q25 55, 35 45 Q45 30, 60 15 Q75 30, 85 45 Q95 55, 110 55"
        className="locked-placeholder__curve"
        fill="none"
      />
      {/* Standard deviation bands */}
      <rect x="35" y="20" width="50" height="35" rx="2" className="locked-placeholder__band" />
      <line x1="60" y1="12" x2="60" y2="55" className="locked-placeholder__line" strokeDasharray="2 2" />
    </svg>
  ),
  percentile: (
    <svg viewBox="0 0 120 60" className="locked-placeholder__svg">
      {/* Percentile ruler */}
      <rect x="10" y="25" width="100" height="20" rx="3" className="locked-placeholder__ruler" />
      {/* Gradient fill */}
      <rect x="10" y="25" width="50" height="20" rx="3" className="locked-placeholder__ruler-fill" />
      {/* Tick marks */}
      {[10, 35, 60, 85, 110].map((x, i) => (
        <g key={i}>
          <line x1={x} y1="20" x2={x} y2="50" className="locked-placeholder__tick" />
          <text x={x} y="58" className="locked-placeholder__label">{i * 25}</text>
        </g>
      ))}
      {/* Marker */}
      <polygon points="60,22 55,12 65,12" className="locked-placeholder__marker" />
    </svg>
  ),
  outliers: (
    <svg viewBox="0 0 120 60" className="locked-placeholder__svg">
      {/* Strip plot with outliers */}
      <line x1="10" y1="35" x2="110" y2="35" className="locked-placeholder__line" />
      {/* Normal points */}
      {[25, 35, 40, 45, 50, 55, 60, 65, 70, 75].map((x, i) => (
        <circle key={i} cx={x} cy={35 + (i % 3 - 1) * 3} r="3" className="locked-placeholder__point" />
      ))}
      {/* Outlier points */}
      <circle cx="15" cy="35" r="4" className="locked-placeholder__outlier" />
      <circle cx="100" cy="35" r="4" className="locked-placeholder__outlier" />
    </svg>
  ),
  summary: (
    <svg viewBox="0 0 120 60" className="locked-placeholder__svg">
      {/* Dashboard-style summary cards */}
      <rect x="5" y="5" width="35" height="22" rx="3" className="locked-placeholder__card" />
      <rect x="43" y="5" width="35" height="22" rx="3" className="locked-placeholder__card" />
      <rect x="81" y="5" width="35" height="22" rx="3" className="locked-placeholder__card" />
      <rect x="5" y="32" width="55" height="22" rx="3" className="locked-placeholder__card" />
      <rect x="63" y="32" width="53" height="22" rx="3" className="locked-placeholder__card" />
      {/* Mini indicators */}
      <line x1="10" y1="15" x2="35" y2="15" className="locked-placeholder__mini-line" />
      <line x1="48" y1="15" x2="73" y2="15" className="locked-placeholder__mini-line" />
      <line x1="86" y1="15" x2="111" y2="15" className="locked-placeholder__mini-line" />
    </svg>
  ),
};

export function LockedPlaceholder({ endpoint, description }: LockedPlaceholderProps) {
  const silhouette = SILHOUETTES[endpoint] || SILHOUETTES.mean;

  return (
    <div className="locked-placeholder">
      <div className="locked-placeholder__silhouette">
        {silhouette}
      </div>
      <div className="locked-placeholder__overlay">
        <div className="locked-placeholder__lock-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="11" width="18" height="11" rx="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
        </div>
        <span className="locked-placeholder__text">{description}</span>
        <span className="locked-placeholder__hint">Implement /{endpoint} to unlock</span>
      </div>
    </div>
  );
}
