import * as React from 'react';
import * as HoverCardPrimitive from '@radix-ui/react-hover-card';
import { cn } from '@/lib/utils';

type HoverCardContentProps = React.ComponentPropsWithoutRef<typeof HoverCardPrimitive.Content> & {
  /** When set, renders a left accent edge in this color (CSS color / var). */
  highlightColor?: string;
};

const HoverCardContent = React.forwardRef<
  React.ElementRef<typeof HoverCardPrimitive.Content>,
  HoverCardContentProps
>(({ className, align = 'center', sideOffset = 6, highlightColor, style, ...props }, ref) => (
  <HoverCardPrimitive.Portal>
    <HoverCardPrimitive.Content
      ref={ref}
      align={align}
      sideOffset={sideOffset}
      className={cn(
        'z-[9999] w-[min(calc(100vw-2rem),20rem)] rounded-md border border-[var(--color-border-border)] bg-[var(--color-card-card)] p-md text-[var(--color-text-primary)] shadow-md outline-none',
        'data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95',
        'data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2',
        highlightColor && 'border-l-2 pl-sm',
        className
      )}
      style={highlightColor ? { ...style, borderLeftColor: highlightColor } : style}
      {...props}
    />
  </HoverCardPrimitive.Portal>
));
HoverCardContent.displayName = HoverCardPrimitive.Content.displayName;

export interface TailwindHoverCardProps {
  trigger: React.ReactNode;
  children: React.ReactNode;
  openDelay?: number;
  closeDelay?: number;
  align?: 'start' | 'center' | 'end';
  side?: 'top' | 'right' | 'bottom' | 'left';
  sideOffset?: number;
  className?: string;
  contentClassName?: string;
  /** When set, renders a left accent edge on the hover panel (CSS color / var). */
  highlightColor?: string;
  /** When true, renders the trigger only (no hover interaction). */
  disabled?: boolean;
}

const TailwindHoverCard: React.FC<TailwindHoverCardProps> = ({
  trigger,
  children,
  openDelay = 200,
  closeDelay = 100,
  align = 'center',
  side = 'top',
  sideOffset = 6,
  className,
  contentClassName,
  highlightColor,
  disabled = false,
}) => {
  if (disabled) {
    return <>{trigger}</>;
  }

  return (
    <HoverCardPrimitive.Root openDelay={openDelay} closeDelay={closeDelay}>
      <HoverCardPrimitive.Trigger asChild className={className}>
        {trigger}
      </HoverCardPrimitive.Trigger>
      <HoverCardContent
        align={align}
        side={side}
        sideOffset={sideOffset}
        className={contentClassName}
        highlightColor={highlightColor}
      >
        {children}
      </HoverCardContent>
    </HoverCardPrimitive.Root>
  );
};

export { TailwindHoverCard };
