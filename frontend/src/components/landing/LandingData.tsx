import React, { useState } from 'react';
import { UNUSUAL_OFFICE, NUMERIC_COLUMNS, COLUMN_DESCRIPTIONS, type NumericColumn } from '../../data/office-dataset';
import { OfficeDataTable } from '../lab/OfficeDataTable';

export function LandingData() {
  const [showTableModal, setShowTableModal] = useState(false);
  const [selectedColumn, setSelectedColumn] = useState<NumericColumn>('age');

  // Select 5 interesting employees for preview
  const previewEmployees = [
    UNUSUAL_OFFICE.find(e => e.name === 'Luna Lovecraft'),
    UNUSUAL_OFFICE.find(e => e.name === 'Chad Thunderfoot'),
    UNUSUAL_OFFICE.find(e => e.name === 'Gary Spreadsheet'),
    UNUSUAL_OFFICE.find(e => e.name === 'Sunny Cloudsworth'),
    UNUSUAL_OFFICE.find(e => e.name === 'Agatha Algorithm'),
  ].filter(Boolean);

  return (
    <section className="landing-data">
      <div className="landing-data__header">
        <span className="landing-data__label">The Dataset</span>
        <h2 className="landing-data__title">The Unusual Office</h2>
        <p className="landing-data__description">
          Your training ground: 20 fictional coworkers with quirky statistics.
          Analyze everything from coffee consumption to dad jokes told.
        </p>
      </div>

      <div className="landing-data__content">
        <div className="landing-data__cards">
          {previewEmployees.map((employee, index) => (
            <EmployeeCard key={employee!.name} employee={employee!} index={index} />
          ))}
        </div>

        <div className="landing-data__columns">
          <div className="landing-data__columns-header">
            <h3 className="landing-data__columns-title">7 Numeric Columns to Analyze</h3>
            <button
              className="landing-data__show-table-btn"
              onClick={() => setShowTableModal(true)}
            >
              <TableIcon />
              Show Table
            </button>
          </div>
          <div className="landing-data__columns-grid">
            {NUMERIC_COLUMNS.map((column) => (
              <div key={column} className="landing-data__column-tag">
                <code>{column}</code>
                <span>{COLUMN_DESCRIPTIONS[column]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {showTableModal && (
        <div className="landing-data__modal-overlay" onClick={() => setShowTableModal(false)}>
          <div className="landing-data__modal" onClick={(e) => e.stopPropagation()}>
            <div className="landing-data__modal-header">
              <h3>The Unusual Office - Full Dataset</h3>
              <button
                className="landing-data__modal-close"
                onClick={() => setShowTableModal(false)}
              >
                <CloseIcon />
              </button>
            </div>
            <div className="landing-data__modal-content">
              <OfficeDataTable
                selectedColumn={selectedColumn}
                onColumnSelect={setSelectedColumn}
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function TableIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <line x1="3" y1="9" x2="21" y2="9" />
      <line x1="3" y1="15" x2="21" y2="15" />
      <line x1="9" y1="3" x2="9" y2="21" />
      <line x1="15" y1="3" x2="15" y2="21" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

interface EmployeeCardProps {
  employee: {
    name: string;
    age: number;
    coffee_cups_per_day: number;
    meetings_survived: number;
    dad_jokes_told: number;
    plant_count: number;
    keyboard_wpm: number;
    socks_matched: boolean;
  };
  index: number;
}

function EmployeeCard({ employee, index }: EmployeeCardProps) {
  // Pick the most interesting stat for each person
  const getHighlight = () => {
    if (employee.name === 'Luna Lovecraft') {
      return { label: 'Desk Plants', value: employee.plant_count, icon: '🪴' };
    }
    if (employee.name === 'Chad Thunderfoot') {
      return { label: 'Dad Jokes', value: employee.dad_jokes_told, icon: '😄' };
    }
    if (employee.name === 'Gary Spreadsheet') {
      return { label: 'Meetings Survived', value: employee.meetings_survived, icon: '📊' };
    }
    if (employee.name === 'Sunny Cloudsworth') {
      return { label: 'Desk Plants', value: employee.plant_count, icon: '🌿' };
    }
    if (employee.name === 'Agatha Algorithm') {
      return { label: 'Meetings Survived', value: employee.meetings_survived, icon: '🧮' };
    }
    return { label: 'Coffee/Day', value: employee.coffee_cups_per_day, icon: '☕' };
  };

  const highlight = getHighlight();
  const rotation = (index % 2 === 0 ? -1 : 1) * (1 + index * 0.5);

  return (
    <div
      className="employee-card"
      style={{ '--card-rotation': `${rotation}deg` } as React.CSSProperties}
    >
      <div className="employee-card__pin" />
      <div className="employee-card__content">
        <div className="employee-card__name">{employee.name}</div>
        <div className="employee-card__stat">
          <span className="employee-card__stat-icon">{highlight.icon}</span>
          <span className="employee-card__stat-value">{highlight.value}</span>
          <span className="employee-card__stat-label">{highlight.label}</span>
        </div>
        {!employee.socks_matched && (
          <div className="employee-card__quirk">Mismatched socks</div>
        )}
      </div>
    </div>
  );
}
