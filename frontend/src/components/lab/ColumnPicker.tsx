import { NUMERIC_COLUMNS, COLUMN_LABELS, COLUMN_DESCRIPTIONS, getColumnStats, type NumericColumn } from '../../data/office-dataset';
import './ColumnPicker.css';

interface ColumnPickerProps {
  selected: NumericColumn;
  onChange: (column: NumericColumn) => void;
}

export function ColumnPicker({ selected, onChange }: ColumnPickerProps) {
  const stats = getColumnStats(selected);

  return (
    <div className="column-picker">
      <label className="column-picker__label">Analyze Column</label>
      <select
        className="column-picker__select"
        value={selected}
        onChange={(e) => onChange(e.target.value as NumericColumn)}
      >
        {NUMERIC_COLUMNS.map((col) => {
          const colStats = getColumnStats(col);
          return (
            <option key={col} value={col}>
              {COLUMN_LABELS[col]} ({colStats.min}-{colStats.max})
            </option>
          );
        })}
      </select>
      <div className="column-picker__info">
        <span className="column-picker__description">{COLUMN_DESCRIPTIONS[selected]}</span>
        <span className="column-picker__stats">
          {stats.count} values, range: {stats.min}-{stats.max}
        </span>
      </div>
    </div>
  );
}
