/**
 * @fileoverview Hook for combobox filtering logic
 *
 * @notice This file was written manually and refactored using GAI
 *
 * @author Suresh<suresh@ciroos.ai>
 *
 * Copyright (c) 2025 Ciroos, Inc. All rights reserved.
 */

import { useMemo, useCallback } from 'react';
import { ComboboxItem } from './Combobox';

interface UseComboboxFilterProps {
  items: ComboboxItem[];
  searchValue: string;
  customFilter?: (item: ComboboxItem, searchValue: string) => boolean;
}

export const useComboboxFilter = ({ items, searchValue, customFilter }: UseComboboxFilterProps) => {
  const defaultFilter = useCallback((item: ComboboxItem, search: string) => {
    return item.label.toLowerCase().includes(search.toLowerCase());
  }, []);

  const filterFn = customFilter || defaultFilter;

  const filteredItems = useMemo(() => {
    if (!searchValue) return items;
    // Compute toLowerCase once to avoid redundant work per item
    const searchLower = searchValue.toLowerCase();
    return items.filter((item) => {
      if (customFilter) {
        return customFilter(item, searchValue);
      }
      // Use pre-computed lowercase search
      return item.label.toLowerCase().includes(searchLower);
    });
  }, [items, searchValue, customFilter]);

  return { filteredItems };
};
