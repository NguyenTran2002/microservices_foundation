import type { HistogramBin, BoxPlotData, Quartiles, ColumnStats } from '../types';

/**
 * Calculate the arithmetic mean of an array of numbers
 */
export function calculateMean(values: number[]): number {
  if (values.length === 0) return 0;
  const sum = values.reduce((acc, val) => acc + val, 0);
  return sum / values.length;
}

/**
 * Calculate the median of an array of numbers
 */
export function calculateMedian(values: number[]): number {
  if (values.length === 0) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);

  if (sorted.length % 2 === 0) {
    return (sorted[mid - 1] + sorted[mid]) / 2;
  }
  return sorted[mid];
}

/**
 * Calculate the mode (most frequent value) of an array of numbers
 * Returns an array if there are multiple modes
 */
export function calculateMode(values: number[]): number | number[] {
  if (values.length === 0) return 0;

  const frequency: Record<number, number> = {};
  let maxFreq = 0;

  for (const val of values) {
    frequency[val] = (frequency[val] || 0) + 1;
    if (frequency[val] > maxFreq) {
      maxFreq = frequency[val];
    }
  }

  const modes = Object.keys(frequency)
    .filter(key => frequency[Number(key)] === maxFreq)
    .map(Number);

  return modes.length === 1 ? modes[0] : modes;
}

/**
 * Calculate the standard deviation of an array of numbers
 */
export function calculateStd(values: number[]): number {
  if (values.length === 0) return 0;
  const mean = calculateMean(values);
  const squaredDiffs = values.map(val => Math.pow(val - mean, 2));
  const avgSquaredDiff = calculateMean(squaredDiffs);
  return Math.sqrt(avgSquaredDiff);
}

/**
 * Calculate quartiles (Q1, median, Q3) of an array of numbers
 */
export function calculateQuartiles(values: number[]): Quartiles {
  if (values.length === 0) {
    return { q1: 0, median: 0, q3: 0 };
  }

  const sorted = [...values].sort((a, b) => a - b);
  const n = sorted.length;

  const median = calculateMedian(sorted);

  // Calculate Q1 (median of lower half)
  const lowerHalf = sorted.slice(0, Math.floor(n / 2));
  const q1 = calculateMedian(lowerHalf);

  // Calculate Q3 (median of upper half)
  const upperHalf = sorted.slice(Math.ceil(n / 2));
  const q3 = calculateMedian(upperHalf);

  return { q1, median, q3 };
}

/**
 * Calculate outliers using the IQR method
 * Outliers are values below Q1 - 1.5*IQR or above Q3 + 1.5*IQR
 */
export function calculateOutliers(values: number[]): number[] {
  if (values.length === 0) return [];

  const { q1, q3 } = calculateQuartiles(values);
  const iqr = q3 - q1;
  const lowerBound = q1 - 1.5 * iqr;
  const upperBound = q3 + 1.5 * iqr;

  return values.filter(val => val < lowerBound || val > upperBound);
}

/**
 * Calculate a specific percentile of an array of numbers
 * @param values Array of numbers
 * @param p Percentile (0-100)
 */
export function calculatePercentile(values: number[], p: number): number {
  if (values.length === 0) return 0;
  if (p < 0 || p > 100) {
    throw new Error('Percentile must be between 0 and 100');
  }

  const sorted = [...values].sort((a, b) => a - b);
  const index = (p / 100) * (sorted.length - 1);
  const lower = Math.floor(index);
  const upper = Math.ceil(index);

  if (lower === upper) {
    return sorted[lower];
  }

  // Linear interpolation
  const weight = index - lower;
  return sorted[lower] * (1 - weight) + sorted[upper] * weight;
}

/**
 * Calculate histogram bins for an array of numbers
 * @param values Array of numbers
 * @param binCount Number of bins (default: auto-calculated using Sturges' formula)
 */
export function calculateHistogramBins(values: number[], binCount?: number): HistogramBin[] {
  if (values.length === 0) return [];

  const min = Math.min(...values);
  const max = Math.max(...values);

  // Use Sturges' formula if binCount not provided
  const numBins = binCount || Math.ceil(Math.log2(values.length) + 1);
  const binWidth = (max - min) / numBins;

  // Handle edge case where all values are the same
  if (binWidth === 0) {
    return [{
      min,
      max,
      count: values.length,
      values: [...values]
    }];
  }

  const bins: HistogramBin[] = [];

  for (let i = 0; i < numBins; i++) {
    const binMin = min + i * binWidth;
    const binMax = i === numBins - 1 ? max + 0.001 : min + (i + 1) * binWidth;

    const binValues = values.filter(val => val >= binMin && val < binMax);

    bins.push({
      min: binMin,
      max: binMax - (i === numBins - 1 ? 0.001 : 0),
      count: binValues.length,
      values: binValues
    });
  }

  return bins;
}

/**
 * Calculate box plot data for an array of numbers
 */
export function calculateBoxPlotData(values: number[]): BoxPlotData {
  if (values.length === 0) {
    return { min: 0, q1: 0, median: 0, q3: 0, max: 0, outliers: [] };
  }

  const sorted = [...values].sort((a, b) => a - b);
  const quartiles = calculateQuartiles(sorted);
  const outliers = calculateOutliers(sorted);

  // Get min/max excluding outliers for whiskers
  const nonOutliers = sorted.filter(val => !outliers.includes(val));

  return {
    min: nonOutliers.length > 0 ? Math.min(...nonOutliers) : sorted[0],
    q1: quartiles.q1,
    median: quartiles.median,
    q3: quartiles.q3,
    max: nonOutliers.length > 0 ? Math.max(...nonOutliers) : sorted[sorted.length - 1],
    outliers
  };
}

/**
 * Calculate all statistics for a column
 */
export function calculateColumnStats(values: number[]): ColumnStats {
  return {
    count: values.length,
    min: values.length > 0 ? Math.min(...values) : 0,
    max: values.length > 0 ? Math.max(...values) : 0,
    mean: calculateMean(values),
    median: calculateMedian(values),
    mode: calculateMode(values),
    std: calculateStd(values),
    quartiles: calculateQuartiles(values),
    outliers: calculateOutliers(values)
  };
}
