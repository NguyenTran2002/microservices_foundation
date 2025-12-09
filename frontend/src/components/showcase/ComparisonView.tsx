import { useMemo } from 'react';
import { calculateBoxPlotData, calculateMean, calculateStd } from '../../utils/statistics';
import type { NumericColumn } from '../../data/office-dataset';
import { getColumnValues, COLUMN_LABELS } from '../../data/office-dataset';

interface ComparisonViewProps {
  column1: NumericColumn;
  column2: NumericColumn;
}

export function ComparisonView({ column1, column2 }: ComparisonViewProps) {
  const values1 = useMemo(() => getColumnValues(column1), [column1]);
  const values2 = useMemo(() => getColumnValues(column2), [column2]);

  const stats1 = useMemo(() => ({
    boxPlot: calculateBoxPlotData(values1),
    mean: calculateMean(values1),
    std: calculateStd(values1),
  }), [values1]);

  const stats2 = useMemo(() => ({
    boxPlot: calculateBoxPlotData(values2),
    mean: calculateMean(values2),
    std: calculateStd(values2),
  }), [values2]);

  // Normalize values for visual comparison
  const normalize = (value: number, min: number, max: number) => {
    const range = max - min || 1;
    return ((value - min) / range) * 100;
  };

  const allValues1 = [...values1];
  const allValues2 = [...values2];
  const min1 = Math.min(...allValues1);
  const max1 = Math.max(...allValues1);
  const min2 = Math.min(...allValues2);
  const max2 = Math.max(...allValues2);

  return (
    <div className="comparison-view">
      <h3 className="comparison-view__title">Column Comparison</h3>

      <div className="comparison-view__columns">
        {/* Column 1 */}
        <div className="comparison-view__column">
          <div className="comparison-view__column-header">
            <span className="comparison-view__column-name">{COLUMN_LABELS[column1]}</span>
          </div>

          <div className="comparison-view__mini-boxplot">
            <div
              className="comparison-view__box"
              style={{
                left: `${normalize(stats1.boxPlot.q1, min1, max1)}%`,
                width: `${normalize(stats1.boxPlot.q3, min1, max1) - normalize(stats1.boxPlot.q1, min1, max1)}%`,
              }}
            >
              <div
                className="comparison-view__median"
                style={{
                  left: `${((stats1.boxPlot.median - stats1.boxPlot.q1) / (stats1.boxPlot.q3 - stats1.boxPlot.q1)) * 100}%`,
                }}
              />
            </div>
            <div
              className="comparison-view__whisker comparison-view__whisker--left"
              style={{
                left: `${normalize(stats1.boxPlot.min, min1, max1)}%`,
                width: `${normalize(stats1.boxPlot.q1, min1, max1) - normalize(stats1.boxPlot.min, min1, max1)}%`,
              }}
            />
            <div
              className="comparison-view__whisker comparison-view__whisker--right"
              style={{
                left: `${normalize(stats1.boxPlot.q3, min1, max1)}%`,
                width: `${normalize(stats1.boxPlot.max, min1, max1) - normalize(stats1.boxPlot.q3, min1, max1)}%`,
              }}
            />
          </div>

          <div className="comparison-view__stats">
            <div className="comparison-view__stat">
              <span className="comparison-view__stat-label">Mean</span>
              <span className="comparison-view__stat-value">{stats1.mean.toFixed(1)}</span>
            </div>
            <div className="comparison-view__stat">
              <span className="comparison-view__stat-label">Std</span>
              <span className="comparison-view__stat-value">{stats1.std.toFixed(1)}</span>
            </div>
            <div className="comparison-view__stat">
              <span className="comparison-view__stat-label">Range</span>
              <span className="comparison-view__stat-value">{min1} - {max1}</span>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="comparison-view__divider">
          <span>vs</span>
        </div>

        {/* Column 2 */}
        <div className="comparison-view__column">
          <div className="comparison-view__column-header">
            <span className="comparison-view__column-name">{COLUMN_LABELS[column2]}</span>
          </div>

          <div className="comparison-view__mini-boxplot">
            <div
              className="comparison-view__box comparison-view__box--alt"
              style={{
                left: `${normalize(stats2.boxPlot.q1, min2, max2)}%`,
                width: `${normalize(stats2.boxPlot.q3, min2, max2) - normalize(stats2.boxPlot.q1, min2, max2)}%`,
              }}
            >
              <div
                className="comparison-view__median"
                style={{
                  left: `${((stats2.boxPlot.median - stats2.boxPlot.q1) / (stats2.boxPlot.q3 - stats2.boxPlot.q1)) * 100}%`,
                }}
              />
            </div>
            <div
              className="comparison-view__whisker comparison-view__whisker--left"
              style={{
                left: `${normalize(stats2.boxPlot.min, min2, max2)}%`,
                width: `${normalize(stats2.boxPlot.q1, min2, max2) - normalize(stats2.boxPlot.min, min2, max2)}%`,
              }}
            />
            <div
              className="comparison-view__whisker comparison-view__whisker--right"
              style={{
                left: `${normalize(stats2.boxPlot.q3, min2, max2)}%`,
                width: `${normalize(stats2.boxPlot.max, min2, max2) - normalize(stats2.boxPlot.q3, min2, max2)}%`,
              }}
            />
          </div>

          <div className="comparison-view__stats">
            <div className="comparison-view__stat">
              <span className="comparison-view__stat-label">Mean</span>
              <span className="comparison-view__stat-value">{stats2.mean.toFixed(1)}</span>
            </div>
            <div className="comparison-view__stat">
              <span className="comparison-view__stat-label">Std</span>
              <span className="comparison-view__stat-value">{stats2.std.toFixed(1)}</span>
            </div>
            <div className="comparison-view__stat">
              <span className="comparison-view__stat-label">Range</span>
              <span className="comparison-view__stat-value">{min2} - {max2}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
