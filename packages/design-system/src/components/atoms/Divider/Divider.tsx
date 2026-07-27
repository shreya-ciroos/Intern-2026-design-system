import React from 'react';
import { cn } from '@/lib/utils';

export interface DividerProps {
  /**
   * Color variant for the divider
   */
  color?: 'primary' | 'secondary' | 'border' | 'accent';
  /**
   * Orientation of the divider
   */
  orientation?: 'horizontal' | 'vertical';
  /**
   * Additional CSS classes
   */
  className?: string;
}

const Divider = React.forwardRef<HTMLDivElement, DividerProps>(
  ({ color = 'border', orientation = 'horizontal', className, ...props }, ref) => {
    const colorClasses = {
      primary: 'border-[var(--color-text-primary)]',
      secondary: 'border-[var(--color-text-secondary)]',
      border: 'border-[var(--color-border-border)]',
      accent: 'border-[var(--color-accent-primary)]',
    };

    const orientationClasses = {
      horizontal: 'border-b w-full',
      vertical: 'border-r h-full',
    };

    return (
      <div
        ref={ref}
        className={cn('border-0', colorClasses[color], orientationClasses[orientation], className)}
        {...props}
      />
    );
  }
);

Divider.displayName = 'Divider';

export { Divider };
