import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';
import { Text } from '@/components';

const progressBarVariants = cva('relative overflow-hidden rounded-full bg-[var(--color-card-card)]', {
  variants: {
    size: {
      xs: 'h-1',
      sm: 'h-2',
      md: 'h-3',
      lg: 'h-4',
      xl: 'h-6',
    },
    variant: {
      default: '',
      striped: '',
      animated: '',
    },
  },
  defaultVariants: {
    size: 'md',
    variant: 'default',
  },
});

const progressBarFillVariants = cva('h-full transition-all duration-300 ease-in-out', {
  variants: {
    color: {
      primary: 'bg-[var(--color-text-primary)]',
      secondary: 'bg-[var(--color-text-secondary)]',
      success: 'bg-[var(--color-other-success)]',
      warning: 'bg-[var(--color-accent-primary)]',
      error: 'bg-[var(--color-other-destructive)]',
      info: 'bg-[var(--color-other-info)]',
    },
    variant: {
      default: '',
      striped:
        'bg-gradient-to-r from-transparent via-white/20 to-transparent bg-[length:1rem_1rem]',
      animated:
        'bg-gradient-to-r from-transparent via-white/20 to-transparent bg-[length:1rem_1rem] animate-pulse',
    },
  },
  defaultVariants: {
    color: 'primary',
    variant: 'default',
  },
});

const progressBarStripedPattern = cva('', {
  variants: {
    variant: {
      default: '',
      striped:
        'relative after:absolute after:inset-0 after:bg-gradient-to-r after:from-transparent after:via-white/20 after:to-transparent after:bg-[length:1rem_1rem] after:animate-none',
      animated:
        'relative after:absolute after:inset-0 after:bg-gradient-to-r after:from-transparent after:via-white/20 after:to-transparent after:bg-[length:1rem_1rem] after:animate-[shimmer_2s_infinite]',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

export interface TailwindProgressBarProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'color'>,
    VariantProps<typeof progressBarVariants>,
    VariantProps<typeof progressBarFillVariants> {
  /**
   * The progress value (0-100)
   */
  value?: number;
  /**
   * Maximum value for the progress bar
   */
  max?: number;
  /**
   * Whether to show progress text
   */
  showValue?: boolean;
  /**
   * Custom label for accessibility
   */
  label?: string;
  /**
   * Whether the progress is indeterminate (loading state)
   */
  indeterminate?: boolean;
}

const TailwindProgressBar = React.forwardRef<HTMLDivElement, TailwindProgressBarProps>(
  (
    {
      className,
      size,
      variant = 'default',
      color = 'primary',
      value = 0,
      max = 100,
      showValue = false,
      label,
      indeterminate = false,
      ...props
    },
    ref
  ) => {
    const normalizedValue = Math.min(Math.max(value, 0), max);
    const percentage = (normalizedValue / max) * 100;

    const isStriped = variant === 'striped' || variant === 'animated';
    const isAnimated = variant === 'animated';

    return (
      <div className="w-full">
        {(showValue || label) && (
          <div className="flex justify-between items-center mb-xs">
            {label && <Text variant="small">{label}</Text>}
            {showValue && (
              <Text variant="small" color="secondary">
                {indeterminate ? '...' : `${Math.round(percentage)}%`}
              </Text>
            )}
          </div>
        )}
        <div
          ref={ref}
          className={cn(progressBarVariants({ size, variant }), className)}
          role="progressbar"
          aria-valuenow={indeterminate ? undefined : normalizedValue}
          aria-valuemin={0}
          aria-valuemax={max}
          aria-label={label || 'Progress'}
          {...props}
        >
          {indeterminate ? (
            <div
              className={cn(
                'h-full bg-gradient-to-r from-transparent via-current to-transparent animate-loading',
                color === 'primary' && 'text-[var(--color-text-primary)]',
                color === 'secondary' && 'text-[var(--color-text-secondary)]',
                color === 'success' && 'text-[var(--color-other-success)]',
                color === 'warning' && 'text-[var(--color-accent-primary)]',
                color === 'error' && 'text-[var(--color-other-destructive)]',
                color === 'info' && 'text-[var(--color-other-info)]'
              )}
              style={{
                width: '40%',
              }}
            />
          ) : (
            <div
              className={cn(
                progressBarFillVariants({ color, variant: 'default' }),
                isStriped && progressBarStripedPattern({ variant }),
                isAnimated && 'after:animate-shimmer'
              )}
              style={{ width: `${percentage}%` }}
            />
          )}
        </div>
      </div>
    );
  }
);

TailwindProgressBar.displayName = 'TailwindProgressBar';

export { TailwindProgressBar, progressBarVariants, progressBarFillVariants };
