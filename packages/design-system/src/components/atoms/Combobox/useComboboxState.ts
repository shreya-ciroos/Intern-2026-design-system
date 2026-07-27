/**
 * @fileoverview Hook for combobox state management
 *
 * @notice This file was written manually and refactored using GAI
 *
 * @author Suresh<suresh@ciroos.ai>
 *
 * Copyright (c) 2025 Ciroos, Inc. All rights reserved.
 */

import { useState, useMemo, useCallback } from 'react';
import { ComboboxItem } from './Combobox';

interface UseComboboxStateProps {
  items: ComboboxItem[];
  value?: string | string[];
  defaultValue?: string | string[];
  multiple: boolean;
  autoHighlight: boolean;
  searchValue: string;
  filteredItems: ComboboxItem[];
  displayItemsLength: number;
  clearInputOnOpen: boolean;
}

// Helper to get initial value based on mode
const getInitialValue = (
  defaultValue: string | string[] | undefined,
  multiple: boolean
): string | string[] => {
  if (defaultValue !== undefined) {
    return defaultValue;
  }
  return multiple ? [] : '';
};

export const useComboboxState = ({
  items,
  value: controlledValue,
  defaultValue,
  multiple,
  autoHighlight,
  searchValue,
  displayItemsLength,
  clearInputOnOpen,
}: UseComboboxStateProps) => {
  const [internalOpen, setInternalOpen] = useState(false);
  const [internalHighlightedIndex, setInternalHighlightedIndex] = useState(-1);
  const [internalValue, setInternalValue] = useState<string | string[]>(() =>
    getInitialValue(defaultValue, multiple)
  );

  // Wrapper to handle open state and reset highlighted index
  const setOpen = useCallback((newOpen: boolean | ((prev: boolean) => boolean)) => {
    setInternalOpen((prev) => {
      // Calculate next open state
      const nextOpen = typeof newOpen === 'function' ? newOpen(prev) : newOpen;

      // Reset highlighted index when closing (transition from open to closed)
      const isClosing = prev && !nextOpen;
      if (isClosing) {
        setInternalHighlightedIndex(-1);
      }

      return nextOpen;
    });
  }, []);

  const open = internalOpen;

  const value = controlledValue !== undefined ? controlledValue : internalValue;

  // Normalize selected values
  const selectedValues = useMemo(() => {
    if (multiple && Array.isArray(value)) return value;
    if (!multiple && typeof value === 'string' && value) return [value];
    return [];
  }, [value, multiple]);

  // O(1) lookup map: value -> item
  const itemMap = useMemo(() => {
    const map = new Map<string, ComboboxItem>();
    items.forEach((item) => map.set(item.value, item));
    return map;
  }, [items]);

  // O(m) lookup using map instead of O(m*n) with find
  const selectedItems = useMemo(() => {
    return selectedValues
      .map((val) => itemMap.get(val))
      .filter((item): item is ComboboxItem => item !== undefined);
  }, [selectedValues, itemMap]);

  // Derive highlighted index without useEffect to avoid cascading renders
  const highlightedIndex = useMemo(() => {
    // If closed, no highlight
    if (!open) return -1;

    // If no items, no highlight
    if (displayItemsLength === 0) return -1;

    // Check if current internal index is valid
    const isValidIndex =
      internalHighlightedIndex >= 0 && internalHighlightedIndex < displayItemsLength;

    // If autoHighlight and no valid index, default to 0
    if (autoHighlight && !isValidIndex) return 0;

    // If valid, use internal index
    if (isValidIndex) return internalHighlightedIndex;

    // Otherwise, no highlight
    return -1;
  }, [open, displayItemsLength, internalHighlightedIndex, autoHighlight]);

  // Helper to set highlighted index
  const setHighlightedIndex = useCallback(
    (indexOrUpdater: number | ((prev: number) => number)) => {
      if (typeof indexOrUpdater === 'function') {
        const newIndex = indexOrUpdater(internalHighlightedIndex);
        setInternalHighlightedIndex(newIndex);
      } else {
        setInternalHighlightedIndex(indexOrUpdater);
      }
    },
    [internalHighlightedIndex]
  );

  // Get display value for input
  const getDisplayValue = useCallback(
    (renderValue?: (selectedItems: ComboboxItem[]) => string) => {
      if (clearInputOnOpen && open) return searchValue;
      if (searchValue && open) return searchValue;
      if (selectedItems.length === 0) return '';
      if (renderValue) return renderValue(selectedItems);
      if (multiple) return selectedItems.map((item) => item.label).join(', ');
      return selectedItems[0]?.label || '';
    },
    [clearInputOnOpen, searchValue, open, selectedItems, multiple]
  );

  return {
    open,
    setOpen,
    value,
    internalValue,
    setInternalValue,
    selectedValues,
    selectedItems,
    highlightedIndex,
    setHighlightedIndex,
    getDisplayValue,
  };
};
