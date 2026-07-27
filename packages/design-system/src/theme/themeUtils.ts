/**
 * @fileoverview Theme utility functions for synchronous theme initialization
 *
 * @notice This file was written manually and refactored using GAI
 *
 * @author Timir Hazarika<timir@ciroos.ai>
 *
 * Copyright (c) 2025 Ciroos, Inc. All rights reserved.
 */

const THEME_PREFERENCE_KEY = 'theme-preference';

/**
 * Get the theme preference from localStorage and calculate if dark mode should be enabled
 * @returns true if dark mode should be enabled, false otherwise
 */
export const getThemePreference = (): boolean => {
  if (typeof window === 'undefined') {
    return true; // Default to dark mode on server
  }

  const savedPreference = localStorage.getItem(THEME_PREFERENCE_KEY) || 'system';

  if (savedPreference === 'system') {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    return mediaQuery.matches;
  }

  return savedPreference === 'dark';
};

/**
 * Initialize theme synchronously before React renders
 * This ensures the correct theme is applied to the documentElement immediately,
 * preventing flash of incorrect theme on initial load
 */
export const initializeThemeSync = (): void => {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return;
  }

  const shouldBeDark = getThemePreference();
  const root = document.documentElement;

  if (shouldBeDark) {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }
};
