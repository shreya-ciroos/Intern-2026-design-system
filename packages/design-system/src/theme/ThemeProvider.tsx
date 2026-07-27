import React, { createContext, useState, useCallback, useEffect } from 'react';
import { getThemePreference } from './themeUtils';

export interface ThemeContextType {
  toggleTheme: () => void;
  isDarkMode: boolean;
}

export const ThemeContext = createContext<ThemeContextType | null>(null);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Read from localStorage to match bootstrap initialization
  const [isDarkMode, setIsDarkMode] = useState(() => {
    return getThemePreference();
  });

  useEffect(() => {
    const root = document.documentElement;

    if (isDarkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleTheme = useCallback(() => {
    setIsDarkMode((prev) => !prev);
  }, []);

  return (
    <ThemeContext.Provider value={{ toggleTheme, isDarkMode }}>{children}</ThemeContext.Provider>
  );
};
