import * as React from 'react';
import * as SwitchPrimitive from '@radix-ui/react-switch';
import { cn } from '@/lib/utils';

export interface TailwindSwitchProps
  extends React.ComponentPropsWithoutRef<typeof SwitchPrimitive.Root> {
  label?: React.ReactNode;
  className?: string;
}

const TailwindSwitch = React.forwardRef<
  React.ElementRef<typeof SwitchPrimitive.Root>,
  TailwindSwitchProps
>(({ className, label, ...props }, ref) => (
  <div className="flex items-center space-x-2">
    <SwitchPrimitive.Root
      className={cn(
        'peer inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-text-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-background-default)] disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-[var(--color-other-success)] data-[state=unchecked]:bg-[var(--color-card-card-2)]',
        className
      )}
      {...props}
      ref={ref}
    >
      <SwitchPrimitive.Thumb
        className={cn(
          'pointer-events-none block h-5 w-5 rounded-full bg-[var(--color-text-button)] shadow-lg ring-0 transition-transform data-[state=checked]:translate-x-5 data-[state=unchecked]:translate-x-0'
        )}
      />
    </SwitchPrimitive.Root>
    {label && (
      <label
        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-[var(--color-text-primary)]"
        onClick={(e) => {
          e.preventDefault();
          const switchElement = e.currentTarget.previousElementSibling as HTMLButtonElement;
          switchElement?.click();
        }}
      >
        {label}
      </label>
    )}
  </div>
));
TailwindSwitch.displayName = SwitchPrimitive.Root.displayName;

export { TailwindSwitch };
