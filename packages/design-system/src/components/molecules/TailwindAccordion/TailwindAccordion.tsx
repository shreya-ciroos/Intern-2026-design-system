import React, { ReactNode } from 'react';
import * as AccordionPrimitive from '@radix-ui/react-accordion';
import { ChevronRight, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Text } from '@/components';

const TailwindAccordionRoot = AccordionPrimitive.Root;

const TailwindAccordionItem = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Item> & { status?: 'error' | 'success' }
>(({ className, status, ...props }, ref) => (
  <AccordionPrimitive.Item ref={ref} className={className} {...props}>
    {status && (
      <div
        className={cn(
          'absolute left-0 top-0 w-[3px] h-[38px] rounded-[50px_0px_0px_4px]',
          status === 'error' && 'bg-[var(--color-other-destructive)]',
          status === 'success' && 'bg-[var(--color-other-success)]'
        )}
      />
    )}
    {props.children}
  </AccordionPrimitive.Item>
));
TailwindAccordionItem.displayName = 'AccordionItem';

const TailwindAccordionTrigger = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Trigger> & {
    arrowPosition?: 'left' | 'right';
    customArrow?: ReactNode;
  }
>(({ className, children, arrowPosition = 'left', customArrow, ...props }, ref) => (
  <AccordionPrimitive.Header className="flex w-full">
    <AccordionPrimitive.Trigger
      ref={ref}
      className={cn(
        'flex w-full gap-sm items-center py-custom12 px-md font-medium transition-all cursor-pointer group',
        arrowPosition === 'left' ? 'justify-start' : 'justify-between',
        className
      )}
      {...props}
    >
      {arrowPosition === 'left' &&
        (customArrow || (
          <>
            <ChevronRight className="h-md w-md shrink-0 transition-transform duration-200 group-data-[state=open]:rotate-90 group-data-[state=open]:hidden" />
            <ChevronDown className="h-md w-md shrink-0 transition-transform duration-200 hidden group-data-[state=open]:block" />
          </>
        ))}
      <div className="flex-1 min-w-0">{children}</div>
      {arrowPosition === 'right' &&
        (customArrow || (
          <>
            <ChevronRight className="h-md w-md shrink-0 transition-transform duration-200 group-data-[state=open]:rotate-90 group-data-[state=open]:hidden" />
            <ChevronDown className="h-md w-md shrink-0 transition-transform duration-200 hidden group-data-[state=open]:block" />
          </>
        ))}
    </AccordionPrimitive.Trigger>
  </AccordionPrimitive.Header>
));
TailwindAccordionTrigger.displayName = AccordionPrimitive.Trigger.displayName;

const TailwindAccordionContent = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Content>
>(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Content
    ref={ref}
    className="overflow-hidden text-sm data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down transition-all duration-300 ease-out"
    {...props}
  >
    <div className={cn('px-md pb-md pt-xs', className)}>{children}</div>
  </AccordionPrimitive.Content>
));
TailwindAccordionContent.displayName = AccordionPrimitive.Content.displayName;

export interface TailwindAccordionItemProps {
  id: string;
  title: ReactNode;
  content: ReactNode;
  defaultExpanded?: boolean;
  disabled?: boolean;
  status?: 'error' | 'success';
  summaryProps?: Record<string, unknown>; // For backwards compatibility
  detailsProps?: Record<string, unknown>; // For backwards compatibility
  expandIcon?: ReactNode; // For backwards compatibility
  arrowPosition?: 'left' | 'right';
  customArrow?: ReactNode;
  backgroundColor?: string;
  borderColor?: string;
  borderWidth?: string;
  borderRadius?: string;
  triggerClassName?: string;
  contentClassName?: string;
}

export interface TailwindAccordionProps {
  items: TailwindAccordionItemProps[];
  allowMultiple?: boolean;
  collapsible?: boolean;
  className?: string;
}

function renderItem(item: TailwindAccordionItemProps) {
  const itemStyles = {
    backgroundColor: item.backgroundColor,
    borderColor: item.borderColor,
    borderWidth: item.borderWidth,
    borderRadius: item.borderRadius,
  };

  const itemClassName = cn(
    'rounded-sm mb-sm last:mb-0 border relative w-full',
    item.backgroundColor ? item.backgroundColor : 'bg-[var(--color-card-card)]',
    item.borderColor ? item.borderColor : 'border-[var(--color-border-border)]',
    item.disabled ? 'opacity-50 pointer-events-none' : ''
  );

  return (
    <TailwindAccordionItem
      key={item.id}
      value={item.id}
      status={item.status}
      className={itemClassName}
      style={itemStyles}
    >
      <TailwindAccordionTrigger
        className={cn('text-left', item.triggerClassName)}
        arrowPosition={item.arrowPosition}
        customArrow={item.customArrow}
      >
        {typeof item.title === 'string' ? (
          <Text variant="title1" weight="medium">
            {item.title}
          </Text>
        ) : (
          item.title
        )}
      </TailwindAccordionTrigger>
      <TailwindAccordionContent className={item.contentClassName}>
        {item.content}
      </TailwindAccordionContent>
    </TailwindAccordionItem>
  );
}

export const TailwindAccordion: React.FC<TailwindAccordionProps> = ({
  items,
  allowMultiple = false,
  collapsible = true,
  className,
  ...props
}) => {
  // Get default expanded items
  const defaultValue = allowMultiple
    ? items.filter((item) => item.defaultExpanded).map((item) => item.id)
    : items.find((item) => item.defaultExpanded)?.id;

  return allowMultiple ? (
    <TailwindAccordionRoot
      type="multiple"
      defaultValue={defaultValue as string[]}
      className={className}
      {...props}
    >
      {items.map(renderItem)}
    </TailwindAccordionRoot>
  ) : (
    <TailwindAccordionRoot
      type="single"
      collapsible={collapsible}
      defaultValue={defaultValue as string}
      className={className}
      {...props}
    >
      {items.map(renderItem)}
    </TailwindAccordionRoot>
  );
};

export { TailwindAccordionItem, TailwindAccordionTrigger, TailwindAccordionContent };
