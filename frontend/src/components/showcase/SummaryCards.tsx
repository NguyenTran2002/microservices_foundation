import { useMemo } from 'react';
import { calculateColumnStats } from '../../utils/statistics';

interface SummaryCardsProps {
  values: number[];
  columnLabel: string;
}

export function SummaryCards({ values, columnLabel }: SummaryCardsProps) {
  const stats = useMemo(() => calculateColumnStats(values), [values]);

  const cards = [
    { label: 'Count', value: stats.count, format: (v: number) => v.toString(), icon: '#' },
    { label: 'Min', value: stats.min, format: (v: number) => v.toFixed(1), icon: '↓' },
    { label: 'Max', value: stats.max, format: (v: number) => v.toFixed(1), icon: '↑' },
    { label: 'Mean', value: stats.mean, format: (v: number) => v.toFixed(2), icon: 'μ' },
    { label: 'Median', value: stats.median, format: (v: number) => v.toFixed(1), icon: '~' },
    { label: 'Std Dev', value: stats.std, format: (v: number) => v.toFixed(2), icon: 'σ' },
  ];

  return (
    <div className="summary-cards">
      <div className="summary-cards__header">
        <h3 className="summary-cards__title">Summary Statistics</h3>
        <span className="summary-cards__column">{columnLabel}</span>
      </div>

      <div className="summary-cards__grid">
        {cards.map((card, index) => (
          <div
            key={card.label}
            className="summary-card"
            style={{ animationDelay: `${index * 0.05}s` }}
          >
            <div className="summary-card__icon">{card.icon}</div>
            <div className="summary-card__content">
              <span className="summary-card__value">{card.format(card.value)}</span>
              <span className="summary-card__label">{card.label}</span>
            </div>
          </div>
        ))}
      </div>

      {stats.outliers.length > 0 && (
        <div className="summary-cards__outliers">
          <span className="summary-cards__outliers-label">
            Outliers ({stats.outliers.length}):
          </span>
          <div className="summary-cards__outliers-values">
            {stats.outliers.map((value, i) => (
              <span key={i} className="summary-cards__outlier-value">
                {value}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
