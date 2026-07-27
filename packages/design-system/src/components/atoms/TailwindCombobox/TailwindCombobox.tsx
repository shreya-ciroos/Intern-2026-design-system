import * as React from 'react';
import { Check, ChevronDown, X, Search } from 'lucide-react';
import { cn } from '@/lib/utils';
import { TailwindButton, TailwindInput } from '@/components';
import { useClickOutside } from '@/hooks';

export interface ComboboxOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface TailwindComboboxProps {
  options: ComboboxOption[];
  value?: string | string[];
  onValueChange: (value: string | string[]) => void;
  placeholder?: string;
  searchPlaceholder?: string;
  emptyMessage?: string;
  disabled?: boolean;
  multiple?: boolean;
  className?: string;
  maxSelections?: number;
  freeSolo?: boolean;
  onCreateOption?: (value: string) => void;
  createOptionText?: string;
  /** Custom render function for dropdown options. If not provided, displays option.label as text. */
  renderOption?: (option: ComboboxOption) => React.ReactNode;
}

const TailwindCombobox = React.forwardRef<HTMLDivElement, TailwindComboboxProps>(
  (
    {
      options,
      value,
      onValueChange,
      placeholder = 'Select option...',
      searchPlaceholder = 'Search options...',
      emptyMessage = 'No options found.',
      disabled = false,
      multiple = false,
      className,
      maxSelections,
      freeSolo = false,
      onCreateOption,
      createOptionText = 'Create',
      renderOption,
      ...props
    },
    ref
  ) => {
    const [open, setOpen] = React.useState(false);
    const [inputValue, setInputValue] = React.useState('');
    const inputRef = React.useRef<HTMLInputElement>(null);
    const listRef = React.useRef<HTMLDivElement>(null);

    const selectedValues = React.useMemo(() => {
      if (multiple && Array.isArray(value)) {
        return value;
      }
      if (!multiple && typeof value === 'string') {
        return [value];
      }
      return [];
    }, [value, multiple]);

    const filteredOptions = React.useMemo(() => {
      // For freeSolo mode, only filter when user is actively typing (inputValue differs from selected value)
      if (freeSolo && open && inputValue) {
        const currentSelectedOption = options.find((opt) => opt.value === selectedValues[0]);
        const currentDisplayValue = currentSelectedOption?.label || selectedValues[0] || '';

        // Only filter if the input value is different from the current selected value
        if (inputValue !== currentDisplayValue) {
          return options.filter((option) =>
            option.label.toLowerCase().includes(inputValue.toLowerCase())
          );
        }
      }

      // For non-freeSolo mode with search input, always filter
      if (!freeSolo && inputValue) {
        return options.filter((option) =>
          option.label.toLowerCase().includes(inputValue.toLowerCase())
        );
      }

      // Default: show all options
      return options;
    }, [options, inputValue, freeSolo, open, selectedValues]);

    const handleSelect = (optionValue: string) => {
      if (disabled) return;

      if (multiple) {
        const currentValues = Array.isArray(value) ? value : [];
        const isSelected = currentValues.includes(optionValue);

        if (isSelected) {
          const newValues = currentValues.filter((v) => v !== optionValue);
          onValueChange(newValues);
        } else {
          if (maxSelections && currentValues.length >= maxSelections) {
            return;
          }
          const newValues = [...currentValues, optionValue];
          onValueChange(newValues);
        }
      } else {
        onValueChange(optionValue);
        setOpen(false);
      }
    };

    const handleRemoveTag = (valueToRemove: string) => {
      if (disabled || !multiple) return;
      const currentValues = Array.isArray(value) ? value : [];
      const newValues = currentValues.filter((v) => v !== valueToRemove);
      onValueChange(newValues);
    };

    const handleCreateCustomOption = (customValue: string) => {
      if (!freeSolo || !customValue.trim()) return;

      const trimmedValue = customValue.trim();
      if (multiple) {
        const currentValues = Array.isArray(value) ? value : [];
        if (!currentValues.includes(trimmedValue)) {
          if (maxSelections && currentValues.length >= maxSelections) {
            return;
          }
          onValueChange([...currentValues, trimmedValue]);
        }
      } else {
        onValueChange(trimmedValue);
        setOpen(false);
      }

      onCreateOption?.(trimmedValue);
    };

    const handleClearValue = () => {
      if (!freeSolo || multiple || disabled) return;
      onValueChange('');
      setInputValue('');
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        return;
      }

      if (e.key === 'Enter') {
        e.preventDefault();
        if (filteredOptions.length > 0) {
          handleSelect(filteredOptions[0].value);
        } else if (freeSolo && inputValue.trim()) {
          handleCreateCustomOption(inputValue.trim());
        }
        return;
      }

      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        setOpen(true);
      }
    };

    const getDisplayValue = () => {
      if (selectedValues.length === 0) return placeholder;

      if (multiple) {
        return `${selectedValues.length} selected`;
      }

      const selectedOption = options.find((option) => option.value === selectedValues[0]);
      return selectedOption?.label || selectedValues[0] || placeholder;
    };

    const selectedOptions = React.useMemo(() => {
      return selectedValues.map((val) => {
        const option = options.find((opt) => opt.value === val);
        return option || { value: val, label: val };
      });
    }, [selectedValues, options]);

    const showCreateOption = React.useMemo(() => {
      if (!freeSolo || !inputValue.trim()) return false;

      const currentSelectedOption = options.find((opt) => opt.value === selectedValues[0]);
      const currentDisplayValue = currentSelectedOption?.label || selectedValues[0] || '';

      // Check if there's an exact match (by value or label) for the input
      const exactMatch = options.find(
        (opt) =>
          opt.value.toLowerCase() === inputValue.toLowerCase() ||
          opt.label.toLowerCase() === inputValue.toLowerCase()
      );

      // Show create option when:
      // 1. User is typing something different from current value
      // 2. No exact match exists for the typed text
      // 3. The typed text is not empty
      return inputValue !== currentDisplayValue && !exactMatch && inputValue.trim() !== '';
    }, [freeSolo, inputValue, options, selectedValues]);

    // Sync input value with selected value for freeSolo mode
    React.useEffect(() => {
      if (freeSolo && !multiple) {
        if (typeof value === 'string') {
          const selectedOption = options.find((opt) => opt.value === value);
          setInputValue(selectedOption?.label || value || '');
        } else {
          setInputValue('');
        }
      }
    }, [value, options, freeSolo, multiple]);

    React.useEffect(() => {
      if (freeSolo && open && inputRef.current) {
        inputRef.current.focus();
      }
    }, [open, freeSolo]);

    // Create internal ref for click outside detection
    const containerRef = React.useRef<HTMLDivElement | null>(null);

    // Combined ref callback
    const setRefs = React.useCallback(
      (node: HTMLDivElement | null) => {
        // Set internal ref
        (containerRef as React.MutableRefObject<HTMLDivElement | null>).current = node;

        // Set forwarded ref
        if (typeof ref === 'function') {
          ref(node);
        } else if (ref) {
          (ref as React.MutableRefObject<HTMLDivElement | null>).current = node;
        }
      },
      [ref]
    );

    // Handle click outside to close dropdown
    useClickOutside(containerRef, { open, onClose: () => setOpen(false) });

    return (
      <div ref={setRefs} className={cn('relative', className)} {...props}>
        {/* Trigger */}
        {freeSolo && !multiple ? (
          <div className="relative">
            <TailwindInput
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              onFocus={() => setOpen(true)}
              placeholder={placeholder}
              disabled={disabled}
              className={cn(
                'min-h-10 w-full rounded-md border border-[var(--color-border-border)] bg-[var(--color-card-card)] px-custom12 py-sm text-sm text-[var(--color-text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary-primary)] focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
                open && 'ring-2 ring-[var(--color-primary-primary)] ring-offset-2',
                freeSolo && selectedValues.length > 0 ? 'pr-20' : 'pr-10'
              )}
            />
            <div className="absolute inset-y-0 right-0 flex items-center">
              {freeSolo && selectedValues.length > 0 && (
                <div
                  className="flex items-center justify-center h-lg w-lg mr-xs cursor-pointer !bg-[var(--color-card-card-3)] rounded-sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleClearValue();
                  }}
                >
                  <X className="h-3 w-3 text-[var(--color-text-secondary)]" />
                </div>
              )}
              <div
                className="flex items-center justify-center pr-custom12 cursor-pointer"
                onClick={() => !disabled && setOpen(!open)}
              >
                <ChevronDown
                  className={cn('h-4 w-4 opacity-50 transition-transform', open && 'rotate-180')}
                />
              </div>
            </div>
          </div>
        ) : (
          <TailwindButton
            type="button"
            onClick={() => !disabled && setOpen(!open)}
            onKeyDown={handleKeyDown}
            disabled={disabled}
            className={cn(
              'flex min-h-10 !h-[unset] w-full items-start justify-between rounded-md border border-[var(--color-border-border)] bg-[var(--color-card-card)] hover:bg-[var(--color-card-card)] px-custom12 py-sm text-sm text-[var(--color-text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary-primary)] focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
              open && 'ring-2 ring-[var(--color-primary-primary)] ring-offset-2'
            )}
          >
            <div className="flex flex-1 items-start gap-xs overflow-hidden pt-0.5">
              {multiple && selectedOptions.length > 0 ? (
                <div className="flex flex-wrap gap-xs items-center">
                  {selectedOptions.slice(0, 2).map((option) => (
                    <span
                      key={option.value}
                      className="inline-flex items-center gap-xs rounded-sm bg-[var(--color-card-card-3)] px-sm py-0.5 text-xs text-[var(--color-text-primary)]"
                    >
                      {option.label}
                      <div
                        onClick={(e) => {
                          e.stopPropagation();
                          handleRemoveTag(option.value);
                        }}
                        className="hover:bg-[var(--color-primary-dark)] rounded-full"
                      >
                        <X className="h-3 w-3" />
                      </div>
                    </span>
                  ))}
                  {selectedOptions.length > 2 && (
                    <span className="text-[var(--color-text-secondary)] text-xs">
                      +{selectedOptions.length - 2} more
                    </span>
                  )}
                </div>
              ) : (
                <span
                  className={cn(
                    selectedValues.length === 0 && 'text-[var(--color-text-secondary)]'
                  )}
                >
                  {getDisplayValue()}
                </span>
              )}
            </div>
            <ChevronDown
              className={cn(
                'h-4 w-4 opacity-50 transition-transform mt-0.5 flex-shrink-0',
                open && 'rotate-180'
              )}
            />
          </TailwindButton>
        )}

        {/* Dropdown */}
        {open && (
          <div className="absolute top-full z-50 mt-1 w-full rounded-md border border-[var(--color-border-border)] bg-[var(--color-card-card)] shadow-lg">
            {/* Search Input - only show for non-freeSolo mode */}
            {!freeSolo && (
              <div className="flex items-center border-b border-[var(--color-border-border)] px-custom12">
                <Search className="h-4 w-4 text-[var(--color-text-secondary)]" />
                <TailwindInput
                  ref={inputRef}
                  type="text"
                  placeholder={searchPlaceholder}
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="flex h-10 w-full bg-transparent px-custom12 py-sm text-sm outline-none placeholder:text-[var(--color-text-secondary)] focus:outline-none focus:ring-0 focus:border-none"
                />
              </div>
            )}

            {/* Options List */}
            <div
              ref={listRef}
              className="max-h-60 overflow-auto px-xs py-custom20"
              role="listbox"
              aria-multiselectable={multiple}
            >
              {filteredOptions.length === 0 && !showCreateOption ? (
                <div className="px-sm py-custom12 text-center text-sm text-[var(--color-text-secondary)]">
                  {emptyMessage}
                </div>
              ) : (
                <>
                  {filteredOptions.map((option, index) => {
                    const isSelected = selectedValues.includes(option.value);
                    const isDisabled =
                      option.disabled ||
                      (multiple &&
                        maxSelections &&
                        !isSelected &&
                        selectedValues.length >= maxSelections);

                    return (
                      <div
                        key={index}
                        role="option"
                        aria-selected={isSelected}
                        onClick={() => !isDisabled && handleSelect(option.value)}
                        className={cn(
                          'relative flex w-full cursor-default select-none items-center rounded-sm px-sm py-1.5 text-sm outline-none',
                          'hover:bg-[var(--color-card-card-2)] focus:bg-[var(--color-card-card-2)]',
                          isDisabled && 'pointer-events-none opacity-50'
                        )}
                      >
                        <div className="flex h-4 w-4 items-center justify-center flex-shrink-0">
                          {isSelected && <Check className="h-4 w-4" />}
                        </div>
                        <span className="ml-sm flex-1 min-w-0">
                          {renderOption ? renderOption(option) : option.label}
                        </span>
                      </div>
                    );
                  })}
                  {showCreateOption && (
                    <div
                      role="option"
                      onClick={() => handleCreateCustomOption(inputValue.trim())}
                      className={cn(
                        'relative flex w-full cursor-default select-none items-center rounded-sm px-sm py-1.5 text-sm outline-none',
                        'hover:bg-[var(--color-card-card-2)] focus:bg-[var(--color-card-card-2)] text-[var(--color-primary-primary)]'
                      )}
                    >
                      <div className="flex h-4 w-4 items-center justify-center">
                        <div className="h-2 w-2 rounded-full bg-[var(--color-primary-primary)]"></div>
                      </div>
                      <span className="ml-sm flex-1">
                        {createOptionText} &#34;{inputValue.trim()}&#34;
                      </span>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        )}
      </div>
    );
  }
);

TailwindCombobox.displayName = 'TailwindCombobox';

export { TailwindCombobox };
