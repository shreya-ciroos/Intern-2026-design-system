import * as React from 'react';
import * as DropdownMenuPrimitive from '@radix-ui/react-dropdown-menu';
import { Check, ChevronRight, Circle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { TailwindTooltip } from '../TailwindTooltip/TailwindTooltip';

const DropdownMenu = DropdownMenuPrimitive.Root;

const DropdownMenuTrigger = DropdownMenuPrimitive.Trigger;

const DropdownMenuGroup = DropdownMenuPrimitive.Group;

const DropdownMenuPortal = DropdownMenuPrimitive.Portal;

const DropdownMenuSub = DropdownMenuPrimitive.Sub;

const DropdownMenuRadioGroup = DropdownMenuPrimitive.RadioGroup;

const DropdownMenuSubTrigger = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.SubTrigger>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.SubTrigger> & {
    inset?: boolean;
  }
>(({ className, inset, children, ...props }, ref) => (
  <DropdownMenuPrimitive.SubTrigger
    ref={ref}
    className={cn(
      'flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none focus:bg-[var(--color-card-card-2)] data-[state=open]:bg-[var(--color-card-card-2)]',
      inset && 'pl-8',
      className
    )}
    {...props}
  >
    {children}
    <ChevronRight className="ml-auto h-4 w-4" />
  </DropdownMenuPrimitive.SubTrigger>
));
DropdownMenuSubTrigger.displayName = DropdownMenuPrimitive.SubTrigger.displayName;

const DropdownMenuSubContent = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.SubContent>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.SubContent>
>(({ className, ...props }, ref) => (
  <DropdownMenuPrimitive.SubContent
    ref={ref}
    className={cn(
      'z-50 min-w-[8rem] overflow-hidden rounded-md border border-[var(--color-border-border)] bg-[var(--color-card-card)] p-1 text-[var(--color-text-primary)] shadow-lg data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2',
      className
    )}
    {...props}
  />
));
DropdownMenuSubContent.displayName = DropdownMenuPrimitive.SubContent.displayName;

const DropdownMenuContent = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Content>
>(({ className, sideOffset = 4, ...props }, ref) => (
  <DropdownMenuPrimitive.Portal>
    <DropdownMenuPrimitive.Content
      ref={ref}
      sideOffset={sideOffset}
      className={cn(
        'z-50 min-w-[8rem] overflow-hidden rounded-md border border-[var(--color-border-border)] bg-[var(--color-card-card)] p-1 text-[var(--color-text-primary)] shadow-md',
        'data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2',
        className
      )}
      {...props}
    />
  </DropdownMenuPrimitive.Portal>
));
DropdownMenuContent.displayName = DropdownMenuPrimitive.Content.displayName;

const DropdownMenuItem = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Item> & {
    inset?: boolean;
  }
>(({ className, inset, ...props }, ref) => (
  <DropdownMenuPrimitive.Item
    ref={ref}
    className={cn(
      'relative flex cursor-pointer select-none items-center rounded-sm px-sm py-1.5 text-sm outline-none transition-colors focus:bg-[var(--color-card-card-2)] focus:text-[var(--color-text-primary)] data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
      inset && 'pl-8',
      className
    )}
    {...props}
  />
));
DropdownMenuItem.displayName = DropdownMenuPrimitive.Item.displayName;

const DropdownMenuCheckboxItem = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.CheckboxItem>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.CheckboxItem>
>(({ className, children, checked, ...props }, ref) => (
  <DropdownMenuPrimitive.CheckboxItem
    ref={ref}
    className={cn(
      'relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-[var(--color-card-card-2)] focus:text-[var(--color-text-primary)] data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
      className
    )}
    checked={checked}
    {...props}
  >
    <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
      <DropdownMenuPrimitive.ItemIndicator>
        <Check className="h-4 w-4" />
      </DropdownMenuPrimitive.ItemIndicator>
    </span>
    {children}
  </DropdownMenuPrimitive.CheckboxItem>
));
DropdownMenuCheckboxItem.displayName = DropdownMenuPrimitive.CheckboxItem.displayName;

const DropdownMenuRadioItem = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.RadioItem>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.RadioItem>
>(({ className, children, ...props }, ref) => (
  <DropdownMenuPrimitive.RadioItem
    ref={ref}
    className={cn(
      'relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-[var(--color-card-card-2)] focus:text-[var(--color-text-primary)] data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
      className
    )}
    {...props}
  >
    <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
      <DropdownMenuPrimitive.ItemIndicator>
        <Circle className="h-2 w-2 fill-current" />
      </DropdownMenuPrimitive.ItemIndicator>
    </span>
    {children}
  </DropdownMenuPrimitive.RadioItem>
));
DropdownMenuRadioItem.displayName = DropdownMenuPrimitive.RadioItem.displayName;

const DropdownMenuLabel = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.Label>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Label> & {
    inset?: boolean;
  }
>(({ className, inset, ...props }, ref) => (
  <DropdownMenuPrimitive.Label
    ref={ref}
    className={cn(
      'px-2 py-1.5 text-sm font-semibold text-[var(--color-text-primary)]',
      inset && 'pl-8',
      className
    )}
    {...props}
  />
));
DropdownMenuLabel.displayName = DropdownMenuPrimitive.Label.displayName;

const DropdownMenuSeparator = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.Separator>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Separator>
>(({ className, ...props }, ref) => (
  <DropdownMenuPrimitive.Separator
    ref={ref}
    className={cn('-mx-1 my-1 h-px bg-[var(--color-border-border)]', className)}
    {...props}
  />
));
DropdownMenuSeparator.displayName = DropdownMenuPrimitive.Separator.displayName;

const DropdownMenuShortcut = ({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) => {
  return (
    <span
      className={cn(
        'ml-auto text-xs tracking-widest text-[var(--color-text-secondary)]',
        className
      )}
      {...props}
    />
  );
};
DropdownMenuShortcut.displayName = 'DropdownMenuShortcut';

// High-level component that accepts data and renders a list
export interface DropdownMenuItemData {
  id: string;
  label: string;
  icon?: React.ReactNode;
  shortcut?: string;
  disabled?: boolean;
  disabledTooltip?: string;
  /** Side for the disabled-state tooltip; defaults to the menu-level `disabledTooltipSide`. */
  disabledTooltipSide?: 'top' | 'right' | 'bottom' | 'left';
  type?: 'item' | 'separator' | 'label';
  onClick?: () => void;
  /** Keep the menu open after this item is selected, instead of the default close-on-select behavior. */
  keepOpenOnSelect?: boolean;
}

export interface TailwindDropdownMenuProps {
  trigger: React.ReactNode;
  items: DropdownMenuItemData[];
  align?: 'start' | 'center' | 'end';
  side?: 'top' | 'bottom' | 'left' | 'right';
  className?: string;
  /** Default side for disabled-item tooltips; per-item `disabledTooltipSide` overrides it. */
  disabledTooltipSide?: 'top' | 'right' | 'bottom' | 'left';
  /** Hover label on the trigger; composed as Tooltip → DropdownMenuTrigger → trigger. */
  tooltipText?: string;
  tooltipPosition?: 'top' | 'right' | 'bottom' | 'left';
}

const augmentTrigger = (
  trigger: React.ReactNode,
  options: { ariaLabel?: string; onPointerLeave: () => void }
): React.ReactNode => {
  if (!React.isValidElement(trigger)) {
    return trigger;
  }

  const existing = trigger.props as React.HTMLAttributes<HTMLElement> & { 'aria-label'?: string };
  return React.cloneElement(trigger, {
    ...(options.ariaLabel ? { 'aria-label': existing['aria-label'] ?? options.ariaLabel } : {}),
    onPointerLeave: (event: React.PointerEvent<HTMLElement>) => {
      options.onPointerLeave();
      existing.onPointerLeave?.(event);
    },
  } as React.HTMLAttributes<HTMLElement>);
};

const TailwindDropdownMenu: React.FC<TailwindDropdownMenuProps> = ({
  trigger,
  items,
  align = 'end',
  side = 'bottom',
  className,
  disabledTooltipSide = 'left',
  tooltipText,
  tooltipPosition = 'top',
}) => {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [suppressTooltip, setSuppressTooltip] = React.useState(false);
  const [tooltipOpen, setTooltipOpen] = React.useState(false);

  const handleMenuOpenChange = React.useCallback((open: boolean) => {
    setMenuOpen(open);
    if (!open) {
      setSuppressTooltip(true);
      setTooltipOpen(false);
    }
  }, []);

  const handleTooltipOpenChange = React.useCallback(
    (open: boolean) => {
      if (menuOpen || suppressTooltip) return;
      setTooltipOpen(open);
    },
    [menuOpen, suppressTooltip]
  );

  const triggerNode = tooltipText
    ? augmentTrigger(trigger, {
        ariaLabel: tooltipText,
        onPointerLeave: () => setSuppressTooltip(false),
      })
    : trigger;

  const menuTrigger = <DropdownMenuTrigger asChild>{triggerNode}</DropdownMenuTrigger>;

  const triggerSlot = tooltipText ? (
    <TailwindTooltip
      title={tooltipText}
      side={tooltipPosition}
      open={menuOpen || suppressTooltip ? false : tooltipOpen}
      onOpenChange={handleTooltipOpenChange}
    >
      {menuTrigger}
    </TailwindTooltip>
  ) : (
    menuTrigger
  );

  return (
    <DropdownMenu onOpenChange={handleMenuOpenChange}>
      {triggerSlot}
      <DropdownMenuContent align={align} side={side} className={className}>
        {items.map((item) => {
          if (item.type === 'separator') {
            return <DropdownMenuSeparator key={item.id} />;
          }

          if (item.type === 'label') {
            return <DropdownMenuLabel key={item.id}>{item.label}</DropdownMenuLabel>;
          }

          const menuItem = (
            <DropdownMenuItem
              key={item.id}
              disabled={item.disabled}
              className={
                item.disabled
                  ? 'data-[disabled]:pointer-events-auto data-[disabled]:cursor-not-allowed'
                  : ''
              }
              onSelect={(e) => {
                if (item.keepOpenOnSelect) {
                  e.preventDefault();
                }
              }}
              onClick={(e) => {
                // Always stop propagation to prevent parent click handlers
                e.stopPropagation();
                // Only execute the item's onClick if not disabled
                if (!item.disabled && item.onClick) {
                  item.onClick();
                }
              }}
            >
              {item.icon && (
                <span className="mr-2 h-4 w-4 flex items-center justify-center">{item.icon}</span>
              )}
              <span>{item.label}</span>
              {item.shortcut && <DropdownMenuShortcut>{item.shortcut}</DropdownMenuShortcut>}
            </DropdownMenuItem>
          );

          if (item.disabled && item.disabledTooltip) {
            return (
              <TailwindTooltip
                key={item.id}
                title={item.disabledTooltip}
                side={item.disabledTooltipSide ?? disabledTooltipSide}
              >
                {menuItem}
              </TailwindTooltip>
            );
          }

          return menuItem;
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuGroup,
  DropdownMenuPortal,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuRadioGroup,
  TailwindDropdownMenu,
};
