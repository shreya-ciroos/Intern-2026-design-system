/**
 * @fileoverview Combobox component with integrated search functionality (Refactored)
 *
 * @notice This file was written manually and refactored using GAI
 *
 * @author Suresh<suresh@ciroos.ai>
 *
 * Copyright (c) 2025 Ciroos, Inc. All rights reserved.
 */

import { useState, useRef, useEffect, forwardRef, type ReactNode } from 'react';
import * as PopoverPrimitive from '@radix-ui/react-popover';
import { ChevronDown, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { TailwindInput } from '@/components/atoms/TailwindInput';
import { useComboboxFilter } from './useComboboxFilter';
import { useComboboxGrouping } from './useComboboxGrouping';
import { useComboboxKeyboard } from './useComboboxKeyboard';
import { useComboboxState } from './useComboboxState';
import { useComboboxHandlers } from './useComboboxHandlers';
import { ComboboxList } from './ComboboxList';

export interface ComboboxItem {
  value: string;
  label: string;
  disabled?: boolean;
  group?: string;
  /** Shown in the list row and as the input leading icon when selected */
  icon?: ReactNode;
}

export interface ComboboxProps {
  /** Array of items to display */
  items: ComboboxItem[];
  /** Currently selected value(s) */
  value?: string | string[];
  /** Default value */
  defaultValue?: string | string[];
  /** Callback when value changes */
  onValueChange?: (value: string | string[]) => void;
  /** Enable multiple selection mode */
  multiple?: boolean;
  /** Placeholder text for the input */
  placeholder?: string;
  /** Message to display when no items match */
  emptyMessage?: string;
  /** Whether the combobox is disabled */
  disabled?: boolean;
  /** Whether the combobox is read-only */
  readOnly?: boolean;
  /** Auto-highlight first matching item */
  autoHighlight?: boolean;
  /** Custom filter function */
  filter?: (item: ComboboxItem, searchValue: string) => boolean;
  /** Custom render function for items */
  renderItem?: (item: ComboboxItem, selected: boolean) => ReactNode;
  /** Custom render function for selected value in input */
  renderValue?: (selectedItems: ComboboxItem[]) => string;
  /** CSS class name for the wrapper */
  className?: string;
  /** CSS class name for the input */
  inputClassName?: string;
  /** CSS class name for the popup */
  popupClassName?: string;
  /** id for the combobox input (label association via htmlFor) */
  id?: string;
  /** data-test-id for testing */
  'data-test-id'?: string;
  /** Callback when search value changes */
  onSearchChange?: (searchValue: string) => void;
  /** Allow creating new items */
  creatable?: boolean;
  /** Callback when creating new item */
  onCreate?: (value: string) => void;
  /** Whether to show the clear button when a value is selected (default: true) */
  clearable?: boolean;
  /** When true, opening the popup clears the input for fresh search instead of showing the selected label. Default: false. */
  clearInputOnOpen?: boolean;
}

export const Combobox = forwardRef<HTMLDivElement, ComboboxProps>(
  (
    {
      items,
      value: controlledValue,
      defaultValue,
      onValueChange,
      multiple = false,
      placeholder = 'Search...',
      emptyMessage = 'No items found',
      disabled = false,
      readOnly = false,
      autoHighlight = true,
      filter: customFilter,
      renderItem,
      renderValue,
      className,
      inputClassName,
      popupClassName,
      id,
      'data-test-id': dataTestId,
      onSearchChange,
      creatable = false,
      onCreate,
      clearable = true,
      clearInputOnOpen = false,
    },
    ref
  ) => {
    const [searchValue, setSearchValue] = useState('');
    const anchorRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const listRef = useRef<HTMLDivElement>(null);

    // Use filtering hook
    const { filteredItems } = useComboboxFilter({
      items,
      searchValue,
      customFilter,
    });

    // Use grouping hook
    const groupedItems = useComboboxGrouping(filteredItems);

    // Use state management hook
    const {
      open,
      setOpen,
      value,
      setInternalValue,
      selectedValues,
      selectedItems,
      highlightedIndex,
      setHighlightedIndex,
      getDisplayValue,
    } = useComboboxState({
      items,
      value: controlledValue,
      defaultValue,
      multiple,
      autoHighlight,
      searchValue,
      filteredItems,
      displayItemsLength: groupedItems.displayItems.length,
      clearInputOnOpen,
    });

    // Use handlers hook
    const {
      handleSelect,
      handleInputChange,
      handleInputFocus,
      handleInputMouseDown,
      handleInputClick,
      handleChevronClick,
      handleClear,
    } = useComboboxHandlers({
      disabled,
      readOnly,
      multiple,
      value,
      controlledValue,
      open,
      setOpen,
      setSearchValue,
      setInternalValue,
      onValueChange,
      onSearchChange,
      inputRef,
      clearInputOnOpen,
    });

    // Use keyboard hook (use displayItems for consistent indexing with visual order)
    const { handleKeyDown } = useComboboxKeyboard({
      disabled,
      readOnly,
      open,
      filteredItems: groupedItems.displayItems,
      highlightedIndex,
      creatable,
      searchValue,
      setOpen,
      setHighlightedIndex,
      handleSelect,
      onCreate,
      setSearchValue,
      inputRef,
    });

    // Scroll highlighted item into view
    useEffect(() => {
      if (highlightedIndex >= 0 && listRef.current) {
        const highlightedElement = listRef.current.children[highlightedIndex] as HTMLElement;
        highlightedElement?.scrollIntoView({ block: 'nearest' });
      }
    }, [highlightedIndex]);

    const showCreateOption = Boolean(
      creatable && searchValue.trim() && groupedItems.displayItems.length === 0
    );

    // Keep pl-9 while a selection has an icon so open/search doesn't shift text;
    // hide the icon image only while the user is typing a search query.
    const selectedItemIcon = !multiple ? selectedItems[0]?.icon : null;
    const showSelectedIcon = Boolean(selectedItemIcon) && !(open && searchValue);

    return (
      <div ref={ref} className={cn('relative w-full', className)} data-test-id={dataTestId}>
        <PopoverPrimitive.Root open={open} onOpenChange={setOpen}>
          <PopoverPrimitive.Anchor asChild>
            <div ref={anchorRef} className="relative">
              {showSelectedIcon ? (
                <div className="pointer-events-none absolute inset-y-0 left-0 z-10 flex items-center pl-3">
                  {selectedItemIcon}
                </div>
              ) : null}
              <TailwindInput
                ref={inputRef}
                id={id}
                type="text"
                value={getDisplayValue(renderValue)}
                onChange={handleInputChange}
                onMouseDown={handleInputMouseDown}
                onFocus={handleInputFocus}
                onClick={handleInputClick}
                onKeyDown={handleKeyDown}
                placeholderText={placeholder}
                disabled={disabled}
                readOnly={readOnly}
                className={cn(
                  'w-full pr-custom20 cursor-pointer bg-transparent',
                  selectedItemIcon && 'pl-9',
                  selectedValues.length > 0 && 'font-medium',
                  inputClassName
                )}
                data-test-id={dataTestId ? `${dataTestId}-input` : undefined}
              />
              <div className="absolute inset-y-0 right-0 flex items-center pr-custom12 gap-xs">
                {selectedValues.length > 0 && !readOnly && clearable && (
                  <button
                    type="button"
                    onClick={handleClear}
                    className="flex items-center justify-center h-4 w-4 rounded-sm hover:bg-[var(--color-card-card-2)]"
                    disabled={disabled}
                    data-test-id={dataTestId ? `${dataTestId}-clear` : undefined}
                  >
                    <X className="h-3 w-3 text-[var(--color-text-secondary)]" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleChevronClick}
                  disabled={disabled}
                  className="flex items-center justify-center cursor-pointer"
                  tabIndex={-1}
                >
                  <ChevronDown
                    className={cn(
                      'h-4 w-4 text-[var(--color-text-secondary)] transition-transform',
                      open && 'rotate-180'
                    )}
                  />
                </button>
              </div>
            </div>
          </PopoverPrimitive.Anchor>

          <PopoverPrimitive.Portal>
            <PopoverPrimitive.Content
              align="start"
              sideOffset={4}
              collisionPadding={10}
              style={{
                width: 'var(--radix-popover-trigger-width)',
                maxWidth: 'var(--radix-popover-content-available-width)',
              }}
              className={cn(
                'z-[9999] rounded-md border border-[var(--color-border-border)] bg-[var(--color-card-card)] shadow-lg outline-none',
                'data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95',
                popupClassName
              )}
              onOpenAutoFocus={(e) => {
                e.preventDefault();
              }}
              onCloseAutoFocus={(e) => {
                // Prevent Radix from auto-focusing the trigger on close (e.g. outside click).
                // Explicit focus restoration is handled in clear/chevron handlers.
                e.preventDefault();
              }}
              onPointerDownOutside={(e) => {
                // Fires while the list is open on clicks outside Popover.Content.
                // The input is outside that node (list is portaled), so Radix would close here;
                // preventDefault keeps it open so we can type / toggle close ourselves.
                if (anchorRef.current?.contains(e.target as Node)) {
                  e.preventDefault();
                }
              }}
              onInteractOutside={(e) => {
                // Same as pointer-down, for focus/tab and other non-click "outside" events.
                if (anchorRef.current?.contains(e.target as Node)) {
                  e.preventDefault();
                }
              }}
              data-test-id={dataTestId ? `${dataTestId}-popup` : undefined}
            >
              <ComboboxList
                listRef={listRef}
                groupedItems={groupedItems}
                selectedValues={selectedValues}
                highlightedIndex={highlightedIndex}
                multiple={multiple}
                emptyMessage={emptyMessage}
                showCreateOption={showCreateOption}
                searchValue={searchValue}
                setHighlightedIndex={setHighlightedIndex}
                handleSelect={handleSelect}
                onCreate={onCreate}
                renderItem={renderItem}
                dataTestId={dataTestId}
              />
            </PopoverPrimitive.Content>
          </PopoverPrimitive.Portal>
        </PopoverPrimitive.Root>
      </div>
    );
  }
);

Combobox.displayName = 'Combobox';
