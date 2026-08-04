import * as React from 'react';
import * as SelectPrimitive from '@radix-ui/react-select';
import { Check, ChevronDown, ChevronUp, Search } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Text } from '../Text';

const TailwindSelect = SelectPrimitive.Root;

const TailwindSelectGroup = SelectPrimitive.Group;

const TailwindSelectValue = SelectPrimitive.Value;

const TailwindSelectTrigger = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Trigger>
>(({ className, children, ...props }, ref) => (
  <SelectPrimitive.Trigger
    ref={ref}
    className={cn(
      'flex h-10 w-full items-center justify-between rounded-md border border-[var(--color-border-border)] bg-[var(--color-card-card)] px-3 py-2 text-sm placeholder:text-[var(--color-text-secondary)] focus:outline-none disabled:cursor-not-allowed disabled:opacity-50 [&>span]:line-clamp-1',
      className
    )}
    {...props}
  >
    {children}
    <SelectPrimitive.Icon asChild>
      <ChevronDown className="h-4 w-4 opacity-50" />
    </SelectPrimitive.Icon>
  </SelectPrimitive.Trigger>
));
TailwindSelectTrigger.displayName = SelectPrimitive.Trigger.displayName;

const TailwindSelectScrollUpButton = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.ScrollUpButton>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.ScrollUpButton>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.ScrollUpButton
    ref={ref}
    className={cn('flex cursor-default items-center justify-center py-1', className)}
    {...props}
  >
    <ChevronUp className="h-4 w-4" />
  </SelectPrimitive.ScrollUpButton>
));
TailwindSelectScrollUpButton.displayName = SelectPrimitive.ScrollUpButton.displayName;

const TailwindSelectScrollDownButton = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.ScrollDownButton>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.ScrollDownButton>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.ScrollDownButton
    ref={ref}
    className={cn('flex cursor-default items-center justify-center py-1', className)}
    {...props}
  >
    <ChevronDown className="h-4 w-4" />
  </SelectPrimitive.ScrollDownButton>
));
TailwindSelectScrollDownButton.displayName = SelectPrimitive.ScrollDownButton.displayName;

const TailwindSelectContent = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Content>
>(({ className, children, position = 'popper', ...props }, ref) => (
  <SelectPrimitive.Portal>
    <SelectPrimitive.Content
      ref={ref}
      className={cn(
        'relative z-50 max-h-96 min-w-[8rem] overflow-hidden rounded-md border border-[var(--color-border-border)] bg-[var(--color-card-card)] text-[var(--color-text-primary)] shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2',
        position === 'popper' &&
          'data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1',
        className
      )}
      position={position}
      {...props}
    >
      <TailwindSelectScrollUpButton />
      <SelectPrimitive.Viewport
        className={cn(
          'p-1',
          position === 'popper' &&
            'h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)]'
        )}
      >
        {children}
      </SelectPrimitive.Viewport>
      <TailwindSelectScrollDownButton />
    </SelectPrimitive.Content>
  </SelectPrimitive.Portal>
));
TailwindSelectContent.displayName = SelectPrimitive.Content.displayName;

const TailwindSelectLabel = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Label>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Label>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.Label
    ref={ref}
    className={cn('py-1.5 pl-8 pr-2 text-sm font-semibold', className)}
    {...props}
  />
));
TailwindSelectLabel.displayName = SelectPrimitive.Label.displayName;

const TailwindSelectItem = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Item>
>(({ className, children, ...props }, ref) => (
  <SelectPrimitive.Item
    ref={ref}
    className={cn(
      'relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none hover:bg-[var(--color-card-card-2)] focus:bg-[var(--color-card-card-2)] data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
      className
    )}
    {...props}
  >
    <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
      <SelectPrimitive.ItemIndicator>
        <Check className="h-4 w-4" />
      </SelectPrimitive.ItemIndicator>
    </span>

    <SelectPrimitive.ItemText asChild>
      <div className="w-full">{children}</div>
    </SelectPrimitive.ItemText>
  </SelectPrimitive.Item>
));
TailwindSelectItem.displayName = SelectPrimitive.Item.displayName;

const TailwindSelectSeparator = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Separator>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Separator>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.Separator
    ref={ref}
    className={cn('-mx-1 my-1 h-px bg-[var(--color-border-border)]', className)}
    {...props}
  />
));
TailwindSelectSeparator.displayName = SelectPrimitive.Separator.displayName;

// Search input rendered at the top of the dropdown content when `searchable` is set.
// stopPropagation on keydown prevents Radix Select's built-in typeahead from
// hijacking keystrokes meant for this input.
const TailwindSelectSearchInput = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, ...props }, ref) => (
  <div className="relative mb-1 px-1">
    <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 opacity-50" />
    <input
      ref={ref}
      className={cn(
        'w-full rounded-sm border border-[var(--color-border-border)] bg-[var(--color-card-card)] py-1.5 pl-8 pr-2 text-sm outline-none placeholder:text-[var(--color-text-secondary)]',
        className
      )}
      onKeyDown={(event) => {
        if (event.key !== 'Escape') {
          event.stopPropagation();
        }
      }}
      {...props}
    />
  </div>
));
TailwindSelectSearchInput.displayName = 'TailwindSelectSearchInput';

// Wrapper component that provides MUI Dropdown API compatibility
export interface TailwindDropdownProps {
  label?: string;
  value: string;
  displayValue?: string;
  onChange: (event: { target: { value: string } }) => void;
  options: Array<{ value: string; label: string }>;
  disabled?: boolean;
  size?: 'small' | 'medium';
  className?: string;
  placeholder?: string;
  contentClassName?: string;
  /** Renders a search input at the top of the dropdown that filters options as you type. */
  searchable?: boolean;
  /** Placeholder for the search input. Defaults to "Search...". */
  searchPlaceholder?: string;
}

const TailwindDropdown = React.forwardRef<HTMLButtonElement, TailwindDropdownProps>(
  (
    {
      label,
      value,
      displayValue,
      onChange,
      options,
      disabled = false,
      size = 'medium',
      className,
      placeholder,
      contentClassName,
      searchable = false,
      searchPlaceholder = 'Search...',
      ...props
    },
    ref
  ) => {
    const [searchTerm, setSearchTerm] = React.useState('');

    const handleValueChange = (newValue: string) => {
      onChange({ target: { value: newValue } });
    };

    const handleOpenChange = (open: boolean) => {
      if (!open) {
        setSearchTerm('');
      }
    };

    const triggerClasses = cn(
      size === 'small' && 'h-8 text-xs',
      size === 'medium' && 'h-10 text-sm',
      className
    );

    const filteredOptions = React.useMemo(() => {
      if (!searchable || !searchTerm.trim()) return options;
      const lower = searchTerm.toLowerCase();
      return options.filter((option) => option.label.toLowerCase().includes(lower));
    }, [options, searchTerm, searchable]);

    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label className="text-sm font-medium text-[var(--color-text-primary)]">{label}</label>
        )}
        <TailwindSelect
          value={value}
          onValueChange={handleValueChange}
          disabled={disabled}
          onOpenChange={handleOpenChange}
        >
          <TailwindSelectTrigger ref={ref} className={triggerClasses} {...props}>
            {displayValue ? (
              <Text className="block truncate">{displayValue}</Text>
            ) : (
              <TailwindSelectValue placeholder={placeholder || 'Select an option'} />
            )}
          </TailwindSelectTrigger>
          <TailwindSelectContent className={contentClassName}>
            {searchable && (
              <TailwindSelectSearchInput
                value={searchTerm}
                placeholder={searchPlaceholder}
                onChange={(event) => setSearchTerm(event.target.value)}
                autoFocus
              />
            )}
            {filteredOptions.length === 0 ? (
              <div className="px-3 py-2 text-sm text-[var(--color-text-secondary)]">
                No results found
              </div>
            ) : (
              filteredOptions.map((option) => (
                <TailwindSelectItem key={option.value} value={option.value}>
                  {option.label}
                </TailwindSelectItem>
              ))
            )}
          </TailwindSelectContent>
        </TailwindSelect>
      </div>
    );
  }
);

TailwindDropdown.displayName = 'TailwindDropdown';

export {
  TailwindSelect,
  TailwindSelectGroup,
  TailwindSelectValue,
  TailwindSelectTrigger,
  TailwindSelectContent,
  TailwindSelectLabel,
  TailwindSelectItem,
  TailwindSelectSeparator,
  TailwindSelectScrollUpButton,
  TailwindSelectScrollDownButton,
  TailwindSelectSearchInput,
  TailwindDropdown,
};