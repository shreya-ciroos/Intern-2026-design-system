import * as React from 'react';
import * as CheckboxPrimitive from '@radix-ui/react-checkbox';
import { Check, Minus, InfoIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { TailwindTooltip } from '../TailwindTooltip';

export enum CheckboxState {
  CHECKED = 'checked',
  UNCHECKED = 'unchecked',
  INDETERMINATE = 'indeterminate',
}

export type CheckboxCheckedState = boolean | CheckboxState.INDETERMINATE | 'indeterminate';

export interface TailwindCheckboxProps
  extends React.ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root> {
  label?: React.ReactNode;
  className?: string;
  variant?: 'default' | 'primary';
  checked?: CheckboxCheckedState;
  tooltip?: React.ReactNode;
  tooltipSide?: 'top' | 'right' | 'bottom' | 'left';
  labelClassName?: string;
  labelFontSize?: 'micro' | 'small' | 'title2' | 'title1' | 'h4' | 'h3' | 'h2' | 'h1';
  labelFontWeight?: 'regular' | 'medium' | 'bold';
}

const TailwindCheckbox = React.forwardRef<
  React.ElementRef<typeof CheckboxPrimitive.Root>,
  TailwindCheckboxProps
>(
  (
    {
      className,
      label,
      variant = 'default',
      checked,
      tooltip,
      tooltipSide = 'right',
      labelClassName,
      labelFontSize = 'title2',
      labelFontWeight = 'medium',
      ...props
    },
    ref
  ) => {
    // Create internal ref for checkbox if no external ref provided
    const internalRef = React.useRef<HTMLButtonElement>(null);
    const checkboxRef = (ref as React.RefObject<HTMLButtonElement>) || internalRef;

    const getCheckboxStyles = () => {
      const baseStyles =
        'peer h-4 w-4 shrink-0 rounded-sm border ring-offset-[var(--color-background-default)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-text-primary)] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50';

      const neutralStyles =
        'border-[var(--color-icon-primary)] bg-[var(--color-card-card)] data-[state=checked]:bg-[var(--color-text-primary)] data-[state=checked]:text-[var(--color-card-card)] data-[state=checked]:border-[var(--color-text-primary)]';

      switch (variant) {
        case 'primary':
        case 'default':
          return cn(baseStyles, neutralStyles, className);
        default: {
          const _exhaustive: never = variant;
          return _exhaustive;
        }
      }
    };

    const getLabelStyles = () => {
      return cn(
        'leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-[var(--color-text-primary)]',
        labelClassName
      );
    };

    const getLabelInlineStyles = (): React.CSSProperties => {
      const fontSizeVar = {
        micro: 'var(--text-micro)',
        small: 'var(--text-small)',
        title2: 'var(--text-title2)',
        title1: 'var(--text-title1)',
        h4: 'var(--text-h4)',
        h3: 'var(--text-h3)',
        h2: 'var(--text-h2)',
        h1: 'var(--text-h1)',
      }[labelFontSize];

      const fontWeightVar = {
        regular: 'var(--font-weight-regular)',
        medium: 'var(--font-weight-medium)',
        bold: 'var(--font-weight-bold)',
      }[labelFontWeight];

      return {
        fontSize: fontSizeVar,
        fontWeight: fontWeightVar,
      };
    };

    const isIndeterminate =
      typeof checked === 'string' &&
      (checked === CheckboxState.INDETERMINATE || checked === 'indeterminate');

    // Handle label click to toggle checkbox
    const handleLabelClick = () => {
      if (checkboxRef.current && !props.disabled) {
        checkboxRef.current.click();
      }
    };

    return (
      <div className="flex items-center space-x-2">
        <CheckboxPrimitive.Root
          ref={checkboxRef}
          className={getCheckboxStyles()}
          checked={checked}
          {...props}
        >
          <CheckboxPrimitive.Indicator
            className={cn('flex items-center justify-center text-current')}
          >
            {isIndeterminate ? <Minus className="h-4 w-4" /> : <Check className="h-4 w-4" />}
          </CheckboxPrimitive.Indicator>
        </CheckboxPrimitive.Root>
        {label && (
          <div className="flex items-center gap-sm">
            <label
              className={getLabelStyles()}
              style={getLabelInlineStyles()}
              onClick={(e) => {
                e.preventDefault();
                handleLabelClick();
              }}
            >
              {label}
            </label>
            {tooltip && (
              <TailwindTooltip side={tooltipSide} title={tooltip}>
                <InfoIcon className="w-3.5 h-3.5 text-[var(--color-text-secondary)] cursor-pointer hover:text-[var(--color-text-primary)]" />
              </TailwindTooltip>
            )}
          </div>
        )}
      </div>
    );
  }
);
TailwindCheckbox.displayName = CheckboxPrimitive.Root.displayName;

export { TailwindCheckbox };
