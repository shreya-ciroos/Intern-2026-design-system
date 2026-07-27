import * as React from 'react';
import { cn } from '@/lib/utils';

export interface TailwindInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  className?: string;
  placeholderText?: string;
  error?: boolean;
}

const TailwindInput = React.forwardRef<HTMLInputElement, TailwindInputProps>(
  (
    {
      className,
      type,
      placeholderText,
      placeholder,
      error,
      'aria-label': ariaLabel,
      'aria-invalid': ariaInvalidProp,
      ...props
    },
    ref
  ) => {
    const accessibleName = ariaLabel ?? placeholderText ?? placeholder;
    const ariaInvalid = ariaInvalidProp ?? (error || undefined);
    return (
      <input
        type={type}
        className={cn(
          'flex h-10 w-full text-sm rounded-[var(--radius-md)] border border-[var(--color-border-border)] bg-transparent px-3 py-2 text-[var(--text-title2)] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-secondary)] placeholder:text-small placeholder:opacity-50 outline-none focus-visible:border-[var(--color-accent-secondary)] disabled:cursor-not-allowed disabled:opacity-50',
          error &&
            'border-[var(--color-other-destructive)] focus-visible:border-[var(--color-other-destructive)]',
          className
        )}
        ref={ref}
        placeholder={placeholderText}
        aria-label={accessibleName}
        aria-invalid={ariaInvalid}
        {...props}
      />
    );
  }
);
TailwindInput.displayName = 'TailwindInput';

export { TailwindInput };
