/**
 * @fileoverview Combobox list item component
 *
 * @notice This file was written manually and refactored using GAI
 *
 * @author Suresh<suresh@ciroos.ai>
 *
 * Copyright (c) 2025 Ciroos, Inc. All rights reserved.
 */

import { type FC, type ReactNode } from 'react';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ComboboxItem } from './Combobox';

interface ComboboxListItemProps {
  item: ComboboxItem;
  isSelected: boolean;
  isHighlighted: boolean;
  multiple: boolean;
  onSelect: (value: string) => void;
  onMouseEnter: () => void;
  renderItem?: (item: ComboboxItem, selected: boolean) => ReactNode;
  dataTestId?: string;
}

export const ComboboxListItem: FC<ComboboxListItemProps> = ({
  item,
  isSelected,
  isHighlighted,
  multiple,
  onSelect,
  onMouseEnter,
  renderItem,
  dataTestId,
}) => {
  let content: ReactNode;
  if (renderItem) content = renderItem(item, isSelected);
  else if (item.icon) {
    content = (
      <span className="flex items-center gap-sm min-w-0">
        {item.icon}
        <span className="truncate">{item.label}</span>
      </span>
    );
  } else content = item.label;

  return (
    <div
      role="option"
      aria-selected={isSelected}
      onClick={() => !item.disabled && onSelect(item.value)}
      onMouseEnter={onMouseEnter}
      className={cn(
        'relative flex cursor-default select-none items-center rounded-sm px-sm py-1.5 text-sm outline-none',
        'hover:bg-[var(--color-card-card-2)]',
        isHighlighted && 'bg-[var(--color-card-card-2)]',
        item.disabled && 'pointer-events-none opacity-50'
      )}
      data-test-id={dataTestId}
    >
      {multiple && (
        <div className="mr-sm flex h-4 w-4 items-center justify-center">
          {isSelected && <Check className="h-4 w-4" />}
        </div>
      )}
      <span className="flex-1 truncate">{content}</span>
      {!multiple && isSelected && <Check className="ml-sm h-4 w-4 flex-shrink-0" />}
    </div>
  );
};
