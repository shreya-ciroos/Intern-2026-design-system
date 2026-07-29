import React from 'react';
import { TailwindButton } from '../TailwindButton';
import type { TailwindButtonProps } from '../TailwindButton';
import { TailwindIcon } from '../TailwindIcon';

export interface TailwindDeleteButtonProps extends Omit<TailwindButtonProps, 'variant'> {
  /** The button label. Defaults to "Delete". */
  label?: string;
  /** Hide the trash icon and show only the label. */
  hideIcon?: boolean;
}

/**
 * A destructive Delete button. Built on top of TailwindButton's destructive
 * variant with a trash icon. Reuses existing button styling, doesn't change it.
 */
const TailwindDeleteButton = React.forwardRef<HTMLButtonElement, TailwindDeleteButtonProps>(
  ({ label = 'Delete', hideIcon = false, size = 'default', children, ...props }, ref) => {
    return (
      <TailwindButton ref={ref} variant="destructive" size={size} {...props}>
        {!hideIcon && <TailwindIcon name="Trash2" size="sm" className="mr-2" />}
        {children ?? label}
      </TailwindButton>
    );
  }
);

TailwindDeleteButton.displayName = 'TailwindDeleteButton';

export { TailwindDeleteButton };