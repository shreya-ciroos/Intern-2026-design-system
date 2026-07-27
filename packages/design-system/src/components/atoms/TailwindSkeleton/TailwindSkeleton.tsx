import * as React from 'react';
import { cn } from '@/lib/utils';

export interface TailwindSkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  // Extends HTMLAttributes for div element
  className: string;
}

const TailwindSkeleton = React.forwardRef<HTMLDivElement, TailwindSkeletonProps>(
  ({ className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn('animate-pulse rounded-md bg-[var(--color-card-card-2)]', className)}
        {...props}
      />
    );
  }
);
TailwindSkeleton.displayName = 'TailwindSkeleton';

export { TailwindSkeleton };
