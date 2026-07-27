/**
 * @fileoverview Hook for combobox keyboard navigation
 *
 * @notice This file was written manually and refactored using GAI
 *
 * @author Suresh<suresh@ciroos.ai>
 *
 * Copyright (c) 2025 Ciroos, Inc. All rights reserved.
 */

import { useCallback, type RefObject, type KeyboardEvent } from 'react';
import { ComboboxItem } from './Combobox';

interface UseComboboxKeyboardProps {
  disabled: boolean;
  readOnly: boolean;
  open: boolean;
  filteredItems: ComboboxItem[];
  highlightedIndex: number;
  creatable: boolean;
  searchValue: string;
  setOpen: (open: boolean) => void;
  setHighlightedIndex: (index: number | ((prev: number) => number)) => void;
  handleSelect: (value: string) => void;
  onCreate?: (value: string) => void;
  setSearchValue: (value: string) => void;
  inputRef: RefObject<HTMLInputElement>;
}

export const useComboboxKeyboard = ({
  disabled,
  readOnly,
  open,
  filteredItems,
  highlightedIndex,
  creatable,
  searchValue,
  setOpen,
  setHighlightedIndex,
  handleSelect,
  onCreate,
  setSearchValue,
  inputRef,
}: UseComboboxKeyboardProps) => {
  // Helper to move highlight index down
  const moveHighlightDown = useCallback(
    (prev: number) => {
      const maxIndex = filteredItems.length - 1;
      if (prev < maxIndex) {
        return prev + 1;
      }
      return prev;
    },
    [filteredItems.length]
  );

  // Helper to move highlight index up
  const moveHighlightUp = useCallback((prev: number) => {
    if (prev > 0) {
      return prev - 1;
    }
    return prev;
  }, []);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (disabled || readOnly) return;

      switch (e.key) {
        case 'ArrowDown':
          e.preventDefault();
          if (!open) {
            setOpen(true);
          } else {
            setHighlightedIndex(moveHighlightDown);
          }
          break;

        case 'ArrowUp':
          e.preventDefault();
          setHighlightedIndex(moveHighlightUp);
          break;

        case 'Enter':
          e.preventDefault();
          if (highlightedIndex >= 0 && filteredItems[highlightedIndex]) {
            handleSelect(filteredItems[highlightedIndex].value);
          } else if (creatable && searchValue.trim()) {
            onCreate?.(searchValue.trim());
            setSearchValue('');
          }
          break;

        case 'Escape':
          e.preventDefault();
          e.stopPropagation();
          setOpen(false);
          setSearchValue('');
          inputRef.current?.blur();
          break;

        case 'Tab':
          setOpen(false);
          setSearchValue('');
          break;
      }
    },
    [
      disabled,
      readOnly,
      open,
      highlightedIndex,
      creatable,
      searchValue,
      setOpen,
      setHighlightedIndex,
      moveHighlightDown,
      moveHighlightUp,
      filteredItems,
      handleSelect,
      onCreate,
      setSearchValue,
      inputRef,
    ]
  );

  return { handleKeyDown };
};
