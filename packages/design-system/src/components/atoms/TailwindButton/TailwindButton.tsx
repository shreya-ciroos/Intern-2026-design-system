import React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';
import { LoaderCircle } from 'lucide-react';

const buttonVariants = cva(
  'inline-flex items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] font-[var(--font-weight-medium)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-primary)] disabled:pointer-events-none disabled:opacity-50 cursor-pointer',
  {
    variants: {
      variant: {
        default:
          'bg-[var(--color-accent-primary)] text-[var(--color-text-button)] hover:bg-[var(--color-accent-primary-2)]',
        destructive:
          'bg-[var(--color-other-destructive)] text-[var(--color-text-button)] hover:opacity-80',
        outline:
          'border border-[var(--color-border-border)] hover:text-[var(--color-text-primary)]',
        secondary:
          'bg-[var(--color-card-card-2)] text-[var(--color-text-primary)] hover:bg-[var(--color-card-card)]',
        ghost: 'hover:bg-[var(--color-card-card-2)] hover:text-[var(--color-text-primary)]',
        'ghost-active':
          'bg-[var(--color-card-card-2)] text-[var(--color-accent-primary)] hover:bg-[var(--color-card-card-2)]',
        'ghost-outlined':
          'border border-[var(--color-accent-primary-2)] text-[var(--color-text-primary)] hover:bg-[var(--color-card-card-2)]',
        link: 'text-[var(--color-accent-primary)] underline-offset-4 hover:underline',
      },
      size: {
        default: 'h-10 px-4 py-2 text-title2',
        sm: 'h-9 rounded-[var(--radius-md)] px-3 text-small',
        xs: 'h-8 rounded-lg p-sm text-micro',
        lg: 'h-11 rounded-[var(--radius-md)] px-8 text-title1',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

export interface TailwindButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  isLoading?: boolean;
}

const TailwindButton = React.forwardRef<HTMLButtonElement, TailwindButtonProps>(
  ({ className, variant, size, asChild = false, isLoading = false, children, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';

    if (isLoading) {
      return (
        <Comp
          className={cn(buttonVariants({ variant, size, className }))}
          ref={ref}
          disabled={true}
          {...props}
        >
          {size === 'icon' ? (
            <LoaderCircle className="h-4 w-4 animate-spin" />
          ) : (
            <>
              <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
              Loading
            </>
          )}
        </Comp>
      );
    }

    return (
      <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props}>
        {children}
      </Comp>
    );
  }
);
TailwindButton.displayName = 'TailwindButton';

export { TailwindButton, buttonVariants };
