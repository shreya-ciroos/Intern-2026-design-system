import React, { useLayoutEffect } from 'react';
import type { Decorator } from '@storybook/react';
import { ThemeContext } from '../src/theme/ThemeProvider';

export const ThemeDecorator: Decorator = (Story, context) => {
  const isDarkMode = context.globals.theme === 'dark';

  useLayoutEffect(() => {
    document.documentElement.classList.toggle('dark', isDarkMode);
  }, [isDarkMode]);

  return (
    <ThemeContext.Provider value={{ isDarkMode, toggleTheme: () => {} }}>
      <Story />
    </ThemeContext.Provider>
  );
};
