import * as React from 'react';
import * as TabsPrimitive from '@radix-ui/react-tabs';
import { cn } from '@/lib/utils';
import { cva, type VariantProps } from 'class-variance-authority';

const TailwindTabs = TabsPrimitive.Root;

const tabsListVariants = cva(
  'inline-flex items-center justify-center text-[var(--color-text-secondary)]',
  {
    variants: {
      variant: {
        default: 'h-10 rounded-md bg-[var(--color-card-card-2)] p-1',
        underline:
          'h-10 bg-transparent justify-start border-b border-[var(--color-border-border)] w-full rounded-none p-0',
      },
      colorScheme: {
        default: '',
        primary: '',
      },
    },
    defaultVariants: {
      variant: 'default',
      colorScheme: 'default',
    },
  }
);

const tabsTriggerVariants = cva(
  'inline-flex items-center justify-center whitespace-nowrap text-sm font-medium ring-offset-[var(--color-background-default)] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-text-primary)] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default:
          'rounded-sm px-3 py-1.5 data-[state=active]:bg-[var(--color-card-card-3)] data-[state=active]:text-[var(--color-text-button)] data-[state=active]:shadow-sm',
        underline:
          'rounded-none px-sm py-[10px] relative data-[state=active]:bg-transparent data-[state=active]:font-semibold hover:text-[var(--color-text-secondary)]',
      },
      colorScheme: {
        default: 'data-[state=active]:text-[var(--color-text-primary)]',
        primary:
          'data-[state=active]:text-[var(--color-text-primary)] text-[var(--color-text-secondary)]',
      },
    },
    defaultVariants: {
      variant: 'default',
      colorScheme: 'default',
    },
  }
);

export interface TailwindTabsListProps
  extends Omit<React.ComponentPropsWithoutRef<typeof TabsPrimitive.List>, 'color'>,
    VariantProps<typeof tabsListVariants> {
  color?: 'default' | 'primary';
}

export interface TailwindTabsTriggerProps
  extends Omit<React.ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger>, 'color'>,
    VariantProps<typeof tabsTriggerVariants> {
  color?: 'default' | 'primary';
}

const TailwindTabsList = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.List>,
  TailwindTabsListProps
>(({ className, variant, color, colorScheme, ...props }, ref) => (
  <TabsPrimitive.List
    ref={ref}
    className={cn(tabsListVariants({ variant, colorScheme: color || colorScheme }), className)}
    {...props}
  />
));
TailwindTabsList.displayName = TabsPrimitive.List.displayName;

const TailwindTabsTrigger = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Trigger>,
  TailwindTabsTriggerProps
>(({ className, variant, color, colorScheme, children, ...props }, ref) => (
  <TabsPrimitive.Trigger
    ref={ref}
    className={cn(
      tabsTriggerVariants({ variant, colorScheme: color || colorScheme }),
      variant === 'underline' && '[&[data-state=active]>div]:opacity-100 cursor-pointer',
      className
    )}
    {...props}
  >
    {children}
    {variant === 'underline' && (
      <div className="absolute left-0 -bottom-[1px] w-full h-[2px] bg-[var(--color-text-primary)] rounded-full z-[1] transition-all duration-200 opacity-0" />
    )}
  </TabsPrimitive.Trigger>
));
TailwindTabsTrigger.displayName = TabsPrimitive.Trigger.displayName;

const TailwindTabsContent = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Content>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Content
    ref={ref}
    className={cn(
      'mt-2 ring-offset-[var(--color-background-default)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-text-primary)] focus-visible:ring-offset-2 data-[state=inactive]:hidden',
      className
    )}
    {...props}
  />
));
TailwindTabsContent.displayName = TabsPrimitive.Content.displayName;

export { TailwindTabs, TailwindTabsList, TailwindTabsTrigger, TailwindTabsContent };
