import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const circularProgressVariants = cva(
  'animate-spin inline-block border-3 border-current border-t-transparent rounded-full',
  {
    variants: {
      size: {
        xs: 'size-4',
        sm: 'size-5',
        md: 'size-6',
        lg: 'size-8',
        xl: 'size-10',
      },
      color: {
        primary: 'text-[var(--color-accent-primary)]',
        secondary: 'text-[var(--color-text-secondary)]',
        success: 'text-[var(--color-other-success)]',
        warning: 'text-[var(--color-other-warning)]',
        error: 'text-[var(--color-other-destructive)]',
        info: 'text-[var(--color-other-info)]',
      },
    },
    defaultVariants: {
      size: 'md',
      color: 'primary',
    },
  }
);

export interface TailwindCircularProgressProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'color'>,
    VariantProps<typeof circularProgressVariants> {}

const TailwindCircularProgress = React.forwardRef<HTMLDivElement, TailwindCircularProgressProps>(
  ({ className, size, color, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(circularProgressVariants({ size, color }), className)}
      role="status"
      aria-label="loading"
      {...props}
    >
      <span className="sr-only">Loading...</span>
    </div>
  )
);

TailwindCircularProgress.displayName = 'TailwindCircularProgress';

export { TailwindCircularProgress };
