import React from 'react';
import { cn } from '@/lib/utils';
import * as Icons from 'lucide-react';

export interface TailwindIconProps extends React.SVGProps<SVGSVGElement> {
  name: keyof typeof Icons;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
}

const iconSizes = {
  xs: 12,
  sm: 16,
  md: 20,
  lg: 24,
  xl: 32,
};

const TailwindIcon = React.forwardRef<SVGSVGElement, TailwindIconProps>(
  ({ name, size = 'md', className, ...props }, ref) => {
    const IconComponent = Icons[name] as React.ComponentType<any>;

    if (!IconComponent) {
      console.warn(`Icon "${name}" not found`);
      return null;
    }

    return (
      <IconComponent
        ref={ref}
        size={iconSizes[size]}
        className={cn('text-[var(--color-icon-primary)]', className)}
        {...props}
      />
    );
  }
);
TailwindIcon.displayName = 'TailwindIcon';

export { TailwindIcon };
