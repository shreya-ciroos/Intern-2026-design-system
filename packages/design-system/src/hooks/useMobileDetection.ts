import { useState, useEffect } from 'react';

/**
 * Default mobile breakpoint in pixels
 */
export const MOBILE_BREAKPOINT = 1024;

/**
 * React hook to detect mobile screen size with responsive updates
 * @param breakpoint - Optional custom breakpoint (default: 1024px)
 * @returns Object containing isMobile state and current window width
 */
export const useMobileDetection = (breakpoint: number = MOBILE_BREAKPOINT) => {
  const [windowWidth, setWindowWidth] = useState<number>(
    typeof window !== 'undefined' ? window.innerWidth : 1200
  );
  const [isMobile, setIsMobile] = useState<boolean>(
    typeof window !== 'undefined' ? window.innerWidth <= breakpoint : false
  );

  useEffect(() => {
    const handleResize = () => {
      const newWidth = window.innerWidth;
      setWindowWidth(newWidth);
      setIsMobile(newWidth <= breakpoint);
    };

    // Set initial values
    handleResize();

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [breakpoint]);

  return { isMobile, windowWidth };
};
