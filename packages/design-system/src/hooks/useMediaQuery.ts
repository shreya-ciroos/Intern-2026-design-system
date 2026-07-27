import { useState, useEffect } from 'react';

/**
 * Custom hook for media queries that works with Tailwind CSS breakpoints
 * @param query - The media query string (e.g., '(max-width: 768px)')
 * @param options - Options for the media query
 * @returns boolean indicating if the media query matches
 */
export const useMediaQuery = (
  query: string,
  options?: {
    defaultMatches?: boolean;
    matchMedia?: typeof window.matchMedia;
    noSsr?: boolean;
    ssrMatchMedia?: (query: string) => { matches: boolean };
  }
): boolean => {
  const [matches, setMatches] = useState<boolean>(options?.defaultMatches ?? false);

  useEffect(() => {
    const matchMedia = options?.matchMedia || window.matchMedia;
    const mediaQueryList = matchMedia(query);

    // Set initial value
    setMatches(mediaQueryList.matches);

    // Create event listener
    const handleMediaQueryChange = (event: MediaQueryListEvent) => {
      setMatches(event.matches);
    };

    // Add listener
    mediaQueryList.addEventListener('change', handleMediaQueryChange);

    // Cleanup
    return () => {
      mediaQueryList.removeEventListener('change', handleMediaQueryChange);
    };
  }, [query, options?.matchMedia]);

  return matches;
};

/**
 * Tailwind CSS breakpoint constants for common use cases
 */
export const TAILWIND_BREAKPOINTS = {
  sm: '(min-width: 640px)',
  md: '(min-width: 768px)',
  lg: '(min-width: 1024px)',
  xl: '(min-width: 1280px)',
  '2xl': '(min-width: 1536px)',
  // Max-width versions
  'max-sm': '(max-width: 639px)',
  'max-md': '(max-width: 767px)',
  'max-lg': '(max-width: 1023px)',
  'max-xl': '(max-width: 1279px)',
  'max-2xl': '(max-width: 1535px)',
} as const;

/**
 * Hook for common Tailwind breakpoints
 * @param breakpoint - Tailwind breakpoint key
 * @returns boolean indicating if the breakpoint matches
 */
export const useTailwindBreakpoint = (breakpoint: keyof typeof TAILWIND_BREAKPOINTS): boolean => {
  return useMediaQuery(TAILWIND_BREAKPOINTS[breakpoint]);
};

/**
 * A hook that returns true if the current screen width is less than the specified Tailwind breakpoint.
 * @param breakpoint The Tailwind breakpoint to check against
 * @returns boolean indicating if the screen width is below the breakpoint
 */
export const useBreakpoint = (breakpoint: keyof typeof TAILWIND_BREAKPOINTS) => {
  return useTailwindBreakpoint(`max-${breakpoint}` as keyof typeof TAILWIND_BREAKPOINTS);
};

/**
 * Convenience hooks for common responsive scenarios
 */
export const useIsMobile = () => useMediaQuery('(max-width: 768px)');
export const useIsTablet = () => useMediaQuery('(min-width: 768px) and (max-width: 1023px)');
export const useIsDesktop = () => useMediaQuery('(min-width: 1024px)');
