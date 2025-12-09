import { useState } from 'react';
import { UNUSUAL_OFFICE, COLUMN_LABELS, type NumericColumn } from '../../data/office-dataset';
import './OfficeDataTable.css';

interface OfficeDataTableProps {
  selectedColumn: NumericColumn;
  onColumnSelect: (column: NumericColumn) => void;
  compact?: boolean;
}

const DEFAULT_VISIBLE_ROWS = 5;

const ALL_COLUMNS: (keyof typeof COLUMN_LABELS | 'name' | 'socks_matched')[] = [
  'name',
  'age',
  'height_cm',
  'coffee_cups_per_day',
  'meetings_survived',
  'keyboard_wpm',
  'plant_count',
  'dad_jokes_told',
  'socks_matched',
];

const COLUMN_HEADER_LABELS: Record<string, string> = {
  name: 'Name',
  age: 'Age',
  height_cm: 'Height',
  coffee_cups_per_day: 'Coffee',
  meetings_survived: 'Meetings',
  keyboard_wpm: 'WPM',
  plant_count: 'Plants',
  dad_jokes_told: 'Dad Jokes',
  socks_matched: 'Socks?',
};

export function OfficeDataTable({ selectedColumn, onColumnSelect, compact = false }: OfficeDataTableProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const isNumericColumn = (col: string): col is NumericColumn => {
    return col !== 'name' && col !== 'socks_matched';
  };

  const handleColumnClick = (col: string) => {
    if (isNumericColumn(col)) {
      onColumnSelect(col);
    }
  };

  const visibleEmployees = isExpanded
    ? UNUSUAL_OFFICE
    : UNUSUAL_OFFICE.slice(0, DEFAULT_VISIBLE_ROWS);

  const hiddenCount = UNUSUAL_OFFICE.length - DEFAULT_VISIBLE_ROWS;

  return (
    <div className={`office-table ${compact ? 'office-table--compact' : ''}`}>
      <div className="office-table__header">
        <h3 className="office-table__title">The Unusual Office</h3>
        <span className="office-table__subtitle">Click a numeric column to analyze</span>
      </div>
      <div className="office-table__scroll">
        <table className="office-table__table">
          <thead>
            <tr>
              {ALL_COLUMNS.map((col) => (
                <th
                  key={col}
                  className={`office-table__th ${
                    isNumericColumn(col) ? 'office-table__th--clickable' : ''
                  } ${selectedColumn === col ? 'office-table__th--selected' : ''}`}
                  onClick={() => handleColumnClick(col)}
                  title={isNumericColumn(col) ? `Click to analyze ${COLUMN_LABELS[col]}` : undefined}
                >
                  {COLUMN_HEADER_LABELS[col]}
                  {isNumericColumn(col) && (
                    <span className="office-table__select-hint">
                      {selectedColumn === col ? ' ✓' : ''}
                    </span>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visibleEmployees.map((employee, idx) => (
              <tr key={idx} className="office-table__tr">
                <td className="office-table__td office-table__td--name">{employee.name}</td>
                <td className={`office-table__td office-table__td--number ${selectedColumn === 'age' ? 'office-table__td--selected' : ''}`}>
                  {employee.age}
                </td>
                <td className={`office-table__td office-table__td--number ${selectedColumn === 'height_cm' ? 'office-table__td--selected' : ''}`}>
                  {employee.height_cm}
                </td>
                <td className={`office-table__td office-table__td--number ${selectedColumn === 'coffee_cups_per_day' ? 'office-table__td--selected' : ''}`}>
                  {employee.coffee_cups_per_day}
                </td>
                <td className={`office-table__td office-table__td--number ${selectedColumn === 'meetings_survived' ? 'office-table__td--selected' : ''}`}>
                  {employee.meetings_survived}
                </td>
                <td className={`office-table__td office-table__td--number ${selectedColumn === 'keyboard_wpm' ? 'office-table__td--selected' : ''}`}>
                  {employee.keyboard_wpm}
                </td>
                <td className={`office-table__td office-table__td--number ${selectedColumn === 'plant_count' ? 'office-table__td--selected' : ''}`}>
                  {employee.plant_count}
                </td>
                <td className={`office-table__td office-table__td--number ${selectedColumn === 'dad_jokes_told' ? 'office-table__td--selected' : ''}`}>
                  {employee.dad_jokes_told}
                </td>
                <td className="office-table__td office-table__td--bool">
                  {employee.socks_matched ? '✓' : '✗'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {hiddenCount > 0 && (
        <button
          className="office-table__toggle"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          {isExpanded ? 'Show less' : `Show all ${UNUSUAL_OFFICE.length} rows`}
        </button>
      )}
    </div>
  );
}
