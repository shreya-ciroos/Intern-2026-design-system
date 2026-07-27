/**
 * @fileoverview Hook for combobox item grouping logic
 *
 * @notice This file was written manually and refactored using GAI
 *
 * @author Suresh<suresh@ciroos.ai>
 *
 * Copyright (c) 2025 Ciroos, Inc. All rights reserved.
 */

import { useMemo } from 'react';
import { ComboboxItem } from './Combobox';

interface GroupedItems {
  groups: Record<string, ComboboxItem[]>;
  ungrouped: ComboboxItem[];
  displayItems: ComboboxItem[]; // Flat array in display order: ungrouped first, then grouped
}

export const useComboboxGrouping = (items: ComboboxItem[]): GroupedItems => {
  return useMemo(() => {
    const groups: Record<string, ComboboxItem[]> = {};
    const ungrouped: ComboboxItem[] = [];

    items.forEach((item) => {
      if (item.group) {
        if (!groups[item.group]) {
          groups[item.group] = [];
        }
        groups[item.group].push(item);
      } else {
        ungrouped.push(item);
      }
    });

    // Build flat array in display order: ungrouped first, then all grouped items
    const displayItems: ComboboxItem[] = [...ungrouped, ...Object.values(groups).flat()];

    return { groups, ungrouped, displayItems };
  }, [items]);
};
