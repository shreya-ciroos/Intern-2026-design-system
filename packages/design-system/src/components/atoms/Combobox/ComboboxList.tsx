/**
 * @fileoverview Combobox dropdown list component
 *
 * @notice This file was written manually and refactored using GAI
 *
 * @author Suresh<suresh@ciroos.ai>
 *
 * Copyright (c) 2025 Ciroos, Inc. All rights reserved.
 */

import { useMemo, type FC, type RefObject, type ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { ComboboxItem } from './Combobox';
import { ComboboxListItem } from './ComboboxListItem';

interface ComboboxListProps {
  listRef: RefObject<HTMLDivElement>;
  groupedItems: {
    groups: Record<string, ComboboxItem[]>;
    ungrouped: ComboboxItem[];
    displayItems: ComboboxItem[];
  };
  selectedValues: string[];
  highlightedIndex: number;
  multiple: boolean;
  emptyMessage: string;
  showCreateOption: boolean;
  searchValue: string;
  setHighlightedIndex: (index: number) => void;
  handleSelect: (value: string) => void;
  onCreate?: (value: string) => void;
  renderItem?: (item: ComboboxItem, selected: boolean) => ReactNode;
  dataTestId?: string;
  createOptionText?: string;
}

export const ComboboxList: FC<ComboboxListProps> = ({
  listRef,
  groupedItems,
  selectedValues,
  highlightedIndex,
  multiple,
  emptyMessage,
  showCreateOption,
  searchValue,
  setHighlightedIndex,
  handleSelect,
  onCreate,
  renderItem,
  dataTestId,
  createOptionText = 'Create',
}) => {
  // Build value->displayIndex map for O(1) lookups
  const displayIndexMap = useMemo(() => {
    const map = new Map<string, number>();
    groupedItems.displayItems.forEach((item, index) => {
      map.set(item.value, index);
    });
    return map;
  }, [groupedItems.displayItems]);

  // Convert selectedValues array to Set for O(1) lookups instead of O(n)
  const selectedValuesSet = useMemo(() => new Set(selectedValues), [selectedValues]);

  return (
    <div
      ref={listRef}
      role="listbox"
      aria-multiselectable={multiple}
      tabIndex={0}
      onWheel={(e) => e.stopPropagation()}
      onMouseEnter={() => listRef.current?.focus()}
      style={{
        display: 'block',
        maxHeight: '300px',
        height: groupedItems.displayItems.length > 8 ? '300px' : 'auto',
        overflowY: 'scroll',
        overflowX: 'hidden',
        WebkitOverflowScrolling: 'touch',
        position: 'relative',
        outline: 'none',
      }}
      className="p-1"
    >
      {groupedItems.displayItems.length === 0 && !showCreateOption ? (
        <div className="px-sm py-custom12 text-center text-sm text-[var(--color-text-secondary)]">
          {emptyMessage}
        </div>
      ) : (
        <>
          {/* Ungrouped items */}
          {groupedItems.ungrouped.map((item) => {
            const displayIndex = displayIndexMap.get(item.value) ?? -1;
            return (
              <ComboboxListItem
                key={item.value}
                item={item}
                isSelected={selectedValuesSet.has(item.value)}
                isHighlighted={displayIndex === highlightedIndex}
                multiple={multiple}
                onSelect={handleSelect}
                onMouseEnter={() => setHighlightedIndex(displayIndex)}
                renderItem={renderItem}
                dataTestId={dataTestId ? `${dataTestId}-item-${item.value}` : undefined}
              />
            );
          })}

          {/* Grouped items */}
          {Object.entries(groupedItems.groups).map(([groupName, groupItems]) => (
            <div key={groupName}>
              <div className="px-sm py-1.5 text-xs font-medium text-[var(--color-text-secondary)]">
                {groupName}
              </div>
              {groupItems.map((item) => {
                const displayIndex = displayIndexMap.get(item.value) ?? -1;
                return (
                  <ComboboxListItem
                    key={item.value}
                    item={item}
                    isSelected={selectedValuesSet.has(item.value)}
                    isHighlighted={displayIndex === highlightedIndex}
                    multiple={multiple}
                    onSelect={handleSelect}
                    onMouseEnter={() => setHighlightedIndex(displayIndex)}
                    renderItem={renderItem}
                    dataTestId={dataTestId ? `${dataTestId}-item-${item.value}` : undefined}
                  />
                );
              })}
            </div>
          ))}

          {/* Create new item option */}
          {showCreateOption && (
            <div
              role="option"
              onClick={() => {
                onCreate?.(searchValue.trim());
              }}
              className={cn(
                'relative flex cursor-default select-none items-center rounded-sm px-sm py-1.5 text-sm outline-none',
                'hover:bg-[var(--color-card-card-2)] text-[var(--color-accent-primary)]'
              )}
              data-test-id={dataTestId ? `${dataTestId}-create` : undefined}
            >
              <span className="flex-1">
                {createOptionText} &quot;{searchValue.trim()}&quot;
              </span>
            </div>
          )}
        </>
      )}
    </div>
  );
};
