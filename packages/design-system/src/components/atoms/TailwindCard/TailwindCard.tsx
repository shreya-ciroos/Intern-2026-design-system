import * as React from 'react';
import { cn } from '@/lib/utils';

const TailwindCard = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'rounded-[var(--radius-lg)] border border-[var(--color-border-border)] bg-[var(--color-card-card)] text-[var(--color-text-primary)] shadow-sm',
        className
      )}
      {...props}
    />
  )
);
TailwindCard.displayName = 'TailwindCard';

const TailwindCardHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('flex flex-col px-lg py-custom12', className)} {...props} />
  )
);
TailwindCardHeader.displayName = 'TailwindCardHeader';

const TailwindCardTitle = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'text-[var(--text-title1)] font-[var(--font-weight-medium)] leading-[var(--leading-title1)] tracking-tight',
        className
      )}
      {...props}
    />
  )
);
TailwindCardTitle.displayName = 'TailwindCardTitle';

const TailwindCardDescription = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn('text-[var(--text-small)] text-[var(--color-text-secondary)]', className)}
    {...props}
  />
));
TailwindCardDescription.displayName = 'TailwindCardDescription';

const TailwindCardContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('p-6 pt-md', className)} {...props} />
  )
);
TailwindCardContent.displayName = 'TailwindCardContent';

const TailwindCardFooter = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('flex items-center p-6 pt-0', className)} {...props} />
  )
);
TailwindCardFooter.displayName = 'TailwindCardFooter';

export {
  TailwindCard,
  TailwindCardHeader,
  TailwindCardTitle,
  TailwindCardDescription,
  TailwindCardContent,
  TailwindCardFooter,
};
