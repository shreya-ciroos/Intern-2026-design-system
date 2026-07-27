import React from 'react';

export interface TailwindProviderProps {
  children: React.ReactNode;
  /**
   * Custom class name to apply to the root element
   */
  className?: string;
  /**
   * Theme mode - controls which Tailwind classes are active
   */
  mode?: 'light' | 'dark' | 'auto';
}

/**
 * TailwindProvider component that wraps children with Tailwind CSS context
 * and provides theme management capabilities alongside MUI
 */
export const TailwindProvider: React.FC<TailwindProviderProps> = ({
  children,
  className = '',
  mode = 'auto',
}) => {
  // Auto-detect system theme preference
  const [systemTheme, setSystemTheme] = React.useState<'light' | 'dark'>('light');

  React.useEffect(() => {
    if (mode === 'auto') {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      const handleChange = (e: MediaQueryListEvent) => {
        setSystemTheme(e.matches ? 'dark' : 'light');
      };

      setSystemTheme(mediaQuery.matches ? 'dark' : 'light');
      mediaQuery.addEventListener('change', handleChange);

      return () => mediaQuery.removeEventListener('change', handleChange);
    }
  }, [mode]);

  // Determine the active theme
  const activeTheme = mode === 'auto' ? systemTheme : mode;

  // Combine class names with theme class
  const rootClassName = [activeTheme === 'dark' ? 'dark' : '', className].filter(Boolean).join(' ');

  return (
    <div className={rootClassName} data-theme={activeTheme}>
      {children}
    </div>
  );
};

/**
 * Hook to access the current Tailwind theme context
 */
export const useTailwindTheme = () => {
  const element = React.useRef<HTMLElement>();

  React.useEffect(() => {
    element.current = document.documentElement;
  }, []);

  const getCurrentTheme = React.useCallback((): 'light' | 'dark' => {
    if (element.current?.classList.contains('dark')) {
      return 'dark';
    }
    return 'light';
  }, []);

  const [theme, setTheme] = React.useState<'light' | 'dark'>(getCurrentTheme);

  React.useEffect(() => {
    const observer = new MutationObserver(() => {
      setTheme(getCurrentTheme());
    });

    if (element.current) {
      observer.observe(element.current, {
        attributes: true,
        attributeFilter: ['class'],
      });
    }

    return () => observer.disconnect();
  }, [getCurrentTheme]);

  return {
    theme,
    isDark: theme === 'dark',
    isLight: theme === 'light',
  };
};

export default TailwindProvider;
