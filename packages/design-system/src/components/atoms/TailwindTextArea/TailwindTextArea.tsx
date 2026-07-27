import * as React from 'react';
import { cn } from '@/lib/utils';

export interface TailwindTextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  className?: string;
  placeholderText?: string;
}

const TailwindTextArea = React.forwardRef<HTMLTextAreaElement, TailwindTextAreaProps>(
  ({ className, placeholderText, placeholder, ...props }, ref) => {
    return (
      <textarea
        className={cn(
          'flex min-h-[80px] w-full rounded-md border border-[var(--color-border-border)] bg-transparent px-custom12 py-sm text-[var(--text-title2)] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-secondary)] outline-none focus-visible:border-[var(--color-accent-secondary)] focus-visible:ring-1 focus-visible:ring-[var(--color-accent-secondary)] disabled:cursor-not-allowed disabled:opacity-50 resize-vertical',
          className
        )}
        ref={ref}
        placeholder={placeholderText}
        {...props}
      />
    );
  }
);
TailwindTextArea.displayName = 'TailwindTextArea';

export { TailwindTextArea };
