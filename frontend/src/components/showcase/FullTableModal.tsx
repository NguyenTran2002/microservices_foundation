import { useState, useEffect, useCallback } from 'react';
import type { NumericColumn } from '../../data/office-dataset';
import { OfficeDataTable } from '../lab/OfficeDataTable';

interface FullTableModalProps {
  onClose: () => void;
}

export function FullTableModal({ onClose }: FullTableModalProps) {
  const [selectedColumn, setSelectedColumn] = useState<NumericColumn>('age');

  // Close on escape key
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      onClose();
    }
  }, [onClose]);

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [handleKeyDown]);

  // Close on backdrop click
  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className="table-modal__backdrop" onClick={handleBackdropClick}>
      <div className="table-modal">
        <div className="table-modal__header">
          <h3>The Unusual Office - Full Dataset</h3>
          <button
            className="table-modal__close"
            onClick={onClose}
            aria-label="Close"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
        <div className="table-modal__content">
          <OfficeDataTable
            selectedColumn={selectedColumn}
            onColumnSelect={setSelectedColumn}
          />
        </div>
      </div>
    </div>
  );
}
