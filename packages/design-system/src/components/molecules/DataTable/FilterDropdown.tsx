import React, { useState, useMemo, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { cn } from '@/lib/utils';
import { Filter, X, Check } from 'lucide-react';
import { TailwindInput } from '../../atoms/TailwindInput/TailwindInput';

interface FilterDropdownProps {
  columnId: string;
  columnHeader: string;
  data: any[];
  filterValue: string;
  onFilterChange: (value: string) => void;
  accessorKey?: string;
}

export const FilterDropdown: React.FC<FilterDropdownProps> = ({
  columnId,
  columnHeader,
  data,
  filterValue,
  onFilterChange,
  accessorKey,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [dropdownPosition, setDropdownPosition] = useState({ top: 0, left: 0 });
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Get unique values from the data for this column
  const uniqueValues = useMemo(() => {
    if (!accessorKey || !data) return [];

    const values = data
      .map((item) => {
        const value = item[accessorKey];
        return value ? String(value).trim() : '';
      })
      .filter((value) => value !== '')
      .filter((value, index, self) => self.indexOf(value) === index)
      .sort();

    return values;
  }, [data, accessorKey]);

  // Filter values based on search term
  const filteredValues = useMemo(() => {
    if (!searchTerm) return uniqueValues;
    return uniqueValues.filter((value) => value.toLowerCase().includes(searchTerm.toLowerCase()));
  }, [uniqueValues, searchTerm]);

  // Calculate dropdown position
  useEffect(() => {
    if (isOpen && buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      setDropdownPosition({
        top: rect.bottom + window.scrollY + 4,
        left: rect.left + window.scrollX,
      });
    }
  }, [isOpen]);

  const handleToggle = () => {
    setIsOpen(!isOpen);
    if (!isOpen && buttonRef.current) {
      // Calculate position when opening
      const rect = buttonRef.current.getBoundingClientRect();
      setDropdownPosition({
        top: rect.bottom + window.scrollY + 4,
        left: rect.left + window.scrollX,
      });
    }
  };

  const handleValueSelect = (value: string) => {
    onFilterChange(value);
    setIsOpen(false);
    setSearchTerm('');
  };

  const handleClearFilter = () => {
    onFilterChange('');
    setIsOpen(false);
    setSearchTerm('');
  };

  const isFiltered = filterValue !== '';

  const dropdownContent = isOpen ? (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 z-[40]" onClick={() => setIsOpen(false)} />

      {/* Dropdown */}
      <div
        className="fixed z-[41] w-64 bg-[var(--color-card-card)] border border-[var(--color-border-border)] rounded-lg shadow-lg"
        style={{
          top: `${dropdownPosition.top}px`,
          left: `${dropdownPosition.left}px`,
        }}
      >
        <div className="p-3 space-y-2">
          {/* Search Input */}
          <TailwindInput
            placeholder={`Search ${columnHeader.toLowerCase()}...`}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full text-sm"
            autoFocus
          />

          {/* Clear Filter Button */}
          {isFiltered && (
            <button
              onClick={handleClearFilter}
              className="flex items-center gap-2 w-full px-2 py-1.5 text-sm text-left hover:bg-[var(--color-card-card-2)] rounded"
            >
              <X size={14} />
              Clear Filter
            </button>
          )}

          {/* Values List */}
          <div className="max-h-48 overflow-y-auto">
            {filteredValues.length > 0 ? (
              <div className="space-y-1">
                {filteredValues.map((value) => (
                  <button
                    key={value}
                    onClick={() => handleValueSelect(value)}
                    className={cn(
                      'flex items-center gap-2 w-full px-2 py-1.5 text-sm text-left hover:bg-[var(--color-card-card-2)] rounded',
                      filterValue === value &&
                        'bg-[var(--color-accent-primary)]/10 text-[var(--color-accent-primary)]'
                    )}
                  >
                    {filterValue === value && <Check size={14} />}
                    <span className="truncate">{value}</span>
                  </button>
                ))}
              </div>
            ) : (
              <div className="px-2 py-3 text-sm text-[var(--color-text-secondary)] text-center">
                {searchTerm ? 'No matching values found' : 'No values available'}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  ) : null;

  return (
    <>
      <div className="relative">
        <button
          ref={buttonRef}
          onClick={handleToggle}
          className={cn(
            'flex items-center justify-center w-6 h-6 rounded hover:bg-[var(--color-card-card-2)] transition-colors',
            isFiltered && 'text-[var(--color-accent-primary)]'
          )}
          title={`Filter ${columnHeader}`}
        >
          <Filter size={14} />
        </button>
      </div>

      {/* Render dropdown using portal to avoid overflow clipping */}
      {typeof window !== 'undefined' &&
        dropdownContent &&
        createPortal(dropdownContent, document.body)}
    </>
  );
};
