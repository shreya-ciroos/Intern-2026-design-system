import * as React from 'react';
import * as RadioGroupPrimitive from '@radix-ui/react-radio-group';
import { Circle } from 'lucide-react';
import { cn } from '@/lib/utils';

const radioGroupItemStyles =
  'aspect-square h-4 w-4 rounded-full border border-[var(--color-icon-primary)] text-[var(--color-text-primary)] ring-offset-[var(--color-background-default)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-text-primary)] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50';

const TailwindRadioGroup = React.forwardRef<
  React.ElementRef<typeof RadioGroupPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Root>
>(({ className, ...props }, ref) => {
  return <RadioGroupPrimitive.Root className={cn('grid gap-2', className)} {...props} ref={ref} />;
});
TailwindRadioGroup.displayName = RadioGroupPrimitive.Root.displayName;

export interface TailwindRadioGroupItemProps
  extends React.ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Item> {
  variant?: 'default' | 'primary';
}

const TailwindRadioGroupItem = React.forwardRef<
  React.ElementRef<typeof RadioGroupPrimitive.Item>,
  TailwindRadioGroupItemProps
>(({ className, variant = 'default', ...props }, ref) => {
  const itemClassName = (() => {
    switch (variant) {
      case 'primary':
      case 'default':
        return cn(radioGroupItemStyles, className);
      default: {
        const _exhaustive: never = variant;
        return _exhaustive;
      }
    }
  })();

  return (
    <RadioGroupPrimitive.Item ref={ref} className={itemClassName} {...props}>
      <RadioGroupPrimitive.Indicator className="flex items-center justify-center">
        <Circle className="h-2.5 w-2.5 fill-current text-current" />
      </RadioGroupPrimitive.Indicator>
    </RadioGroupPrimitive.Item>
  );
});
TailwindRadioGroupItem.displayName = RadioGroupPrimitive.Item.displayName;

export { TailwindRadioGroup, TailwindRadioGroupItem };
