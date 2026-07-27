/**
 * @fileoverview Hook for combobox event handlers
 *
 * @notice This file was written manually and refactored using GAI
 *
 * @author Suresh<suresh@ciroos.ai>
 *
 * Copyright (c) 2025 Ciroos, Inc. All rights reserved.
 */

import { useCallback, useRef, type ChangeEvent, type MouseEvent, type RefObject } from 'react';

interface UseComboboxHandlersProps {
  disabled: boolean;
  readOnly: boolean;
  multiple: boolean;
  value: string | string[];
  controlledValue?: string | string[];
  open: boolean;
  setOpen: (open: boolean | ((prev: boolean) => boolean)) => void;
  setSearchValue: (value: string) => void;
  setInternalValue: (value: string | string[]) => void;
  onValueChange?: (value: string | string[]) => void;
  onSearchChange?: (searchValue: string) => void;
  inputRef: RefObject<HTMLInputElement>;
  clearInputOnOpen: boolean;
}

export const useComboboxHandlers = ({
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
}: UseComboboxHandlersProps) => {
  const wasOpenOnPointerDownRef = useRef(false);

  const clearSearch = useCallback(() => {
    setSearchValue('');
    onSearchChange?.('');
  }, [setSearchValue, onSearchChange]);

  const handleSelect = useCallback(
    (itemValue: string) => {
      if (disabled || readOnly) return;

      let newValue: string | string[];

      if (multiple) {
        const currentValues = Array.isArray(value) ? value : [];
        const isSelected = currentValues.includes(itemValue);
        newValue = isSelected
          ? currentValues.filter((v) => v !== itemValue)
          : [...currentValues, itemValue];
      } else {
        newValue = itemValue;
        setOpen(false);
        clearSearch();
      }

      if (controlledValue === undefined) {
        setInternalValue(newValue);
      }
      onValueChange?.(newValue);
    },
    [
      disabled,
      readOnly,
      multiple,
      value,
      controlledValue,
      setOpen,
      clearSearch,
      setInternalValue,
      onValueChange,
    ]
  );

  const handleInputChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      const newSearch = e.target.value;
      setSearchValue(newSearch);
      onSearchChange?.(newSearch);
      if (!open) setOpen(true);
    },
    [setSearchValue, onSearchChange, open, setOpen]
  );

  const handleInputFocus = useCallback(() => {
    if (disabled || readOnly || open) return;
    if (clearInputOnOpen) clearSearch();
    setOpen(true);
  }, [disabled, readOnly, open, clearInputOnOpen, clearSearch, setOpen]);

  // When open, preventDefault stops Radix from treating the anchor click as an outside dismiss.
  // When closed, allow default focus so the input accepts typing after open.
  const handleInputMouseDown = useCallback(
    (e: MouseEvent<HTMLInputElement>) => {
      if (disabled || readOnly) return;
      wasOpenOnPointerDownRef.current = open;
      if (!open) return;
      e.preventDefault();
      inputRef.current?.focus();
    },
    [disabled, readOnly, open, inputRef]
  );

  // Toggle on click when input already has focus (focus does not re-fire). First open also via focus.
  const handleInputClick = useCallback(() => {
    if (disabled || readOnly) return;
    if (wasOpenOnPointerDownRef.current) {
      setOpen(false);
      if (clearInputOnOpen) clearSearch();
      return;
    }
    if (!open) {
      if (clearInputOnOpen) clearSearch();
      setOpen(true);
    }
  }, [disabled, readOnly, open, clearInputOnOpen, clearSearch, setOpen]);

  const handleChevronClick = useCallback(
    (e: MouseEvent) => {
      e.stopPropagation();
      if (disabled || readOnly) return;
      if (clearInputOnOpen && !open) clearSearch();
      setOpen((prev) => !prev);
      inputRef.current?.focus();
    },
    [disabled, readOnly, clearInputOnOpen, open, clearSearch, setOpen, inputRef]
  );

  const handleClear = useCallback(() => {
    if (disabled || readOnly) return;
    const newValue = multiple ? [] : '';
    if (controlledValue === undefined) {
      setInternalValue(newValue);
    }
    onValueChange?.(newValue);
    clearSearch();
    inputRef.current?.focus();
  }, [
    disabled,
    readOnly,
    multiple,
    controlledValue,
    setInternalValue,
    onValueChange,
    clearSearch,
    inputRef,
  ]);

  return {
    handleSelect,
    handleInputChange,
    handleInputFocus,
    handleInputMouseDown,
    handleInputClick,
    handleChevronClick,
    handleClear,
  };
};
