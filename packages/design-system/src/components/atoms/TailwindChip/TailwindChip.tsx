import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';
import { Slot } from '@radix-ui/react-slot';
import { BotIcon, CircleCheck, Info, OctagonAlert, Triangle, TriangleAlert, X } from 'lucide-react';
import { TailwindTooltip } from '../TailwindTooltip/TailwindTooltip';

const chipVariants = cva('inline-flex items-center font-medium border', {
  variants: {
    variant: {
      warning: 'bg-[var(--color-other-warning)] text-black border-[var(--color-other-warning)]',
      info: 'bg-[var(--color-other-info)]/5 text-[var(--color-other-info)] border-[var(--color-other-info)]/50',
      alert:
        'bg-[var(--color-accent-primary-2)]/12 text-[var(--color-accent-primary-2)] border-[var(--color-accent-primary-2)]/30',
      tag: 'bg-[var(--color-card-card-3)]/20 text-[var(--color-text-primary)] border-[var(--color-card-card-3)]/20',
      critical: 'bg-[var(--color-other-destructive)] text-white border-[var(--color-other-destructive)]',
      high: 'bg-[var(--color-other-destructive)] text-white border-[var(--color-other-destructive)]',
      medium: 'bg-[var(--color-agents-k8s)] text-white border-[var(--color-agents-k8s)]',
      low: 'bg-[var(--color-agents-metricagent)] text-white border-[var(--color-agents-metricagent)]',
      success:
        'bg-[var(--color-other-success)]/5 text-[var(--color-other-success)] border-[var(--color-other-success)]/50',
      rcaagent:
        'bg-[var(--color-other-info)] text-[var(--color-text-button] border-[var(--color-other-info)]',
      meltagent:
        'bg-[var(--color-agents-meltagent)] text-[var(--color-text-button)] border-[var(--color-agents-meltagent)]',
      loadbalanceragent:
        'bg-[var(--color-agents-loadbalanceragent)] text-[var(--color-text-button)] border-[var(--color-agents-loadbalanceragent)]',
      awsagent:
        'bg-[var(--color-agents-aws)]/10 text-[var(--color-agents-aws)] border-[var(--color-agents-aws)]/50',
      auditagent: 'bg-[var(--color-agents-audit)] text-[var(--color-text-button)] border-[var(--color-agents-audit)]',
      // tag: 'bg-[var(--color-card-card)]/5 border-[var(--color-card-card-2)]',
      k8sagent:
        'bg-[var(--color-agents-k8s)] text-[var(--color-text-button)] border-[var(--color-agents-k8s)]',
      planner:
        'bg-[var(--color-other-info)] text-[var(--color-text-button)] border-[var(--color-other-info)]',
      orchestrator:
        'bg-[var(--color-other-info)] text-[var(--color-text-button)] border-[var(--color-other-info)]',
      reporter:
        'bg-[var(--color-other-info)] text-[var(--color-text-button)] border-[var(--color-other-info)]',
            kgraphagent: 'bg-[var(--color-agents-kgraphagent)] text-[var(--color-text-button)] border-[var(--color-agents-kgraphagent)]',
metricagent: 'bg-[var(--color-agents-metricagent)] text-[var(--color-text-button)] border-[var(--color-agents-metricagent)]',
      gcpagent: 'bg-[var(--color-other-queued)] text-[var(--color-text-button)] border-[var(--color-other-queued)]',
      link: 'bg-[var(--color-text-link)]/20 text-[var(--color-text-button)] border-[var(--color-text-link)]',
    },
    size: {
      default: 'px-sm py-xs',
      micro: 'px-xs py-xs text-micro',
      xs: 'px-sm py-xs text-xs',
      sm: 'px-md py-sm',
      lg: 'px-sm py-xs',
    },
    rounded: {
      full: 'rounded-full',
      xs: 'rounded-xs',
      sm: 'rounded-sm',
      lg: 'rounded-lg',
      md: 'rounded-md',
      none: 'rounded-none',
    },
  },
  defaultVariants: {
    variant: 'info',
    size: 'default',
    rounded: 'full',
  },
  compoundVariants: [
    {
      variant: 'tag',
      rounded: undefined,
      class: 'rounded-none',
    },
  ],
});

export interface TailwindChipProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof chipVariants> {
  children: React.ReactNode;
  asChild?: boolean;
  onDelete?: () => void;
  shouldShowIcon?: boolean;
  /** Truncate overflowing label text with an ellipsis. */
  truncate?: boolean;
  /** Show a tooltip on hover; uses `tooltipTitle` when provided. */
  showTooltip?: boolean;
  /** Tooltip content when `showTooltip` is true. */
  tooltipTitle?: React.ReactNode;
}

const getIcon = (
  variant:
    | 'warning'
    | 'info'
    | 'alert'
    | 'critical'
    | 'success'
    | 'auditagent'
    | 'meltagent'
    | 'loadbalanceragent'
    | 'rcaagent'
    | 'k8sagent'
    | 'awsagent'
    | 'planner'
    | 'orchestrator'
    | 'reporter'
    | 'gcpagent'
    | 'tag'
    | 'high'
    | 'medium'
    | 'low'
    | 'kgraphagent'
    | 'metricagent'
    | 'link'
    | null
    | undefined,
  size: 'default' | 'micro' | 'xs' | 'sm' | 'lg' = 'default'
) => {
  // Determine icon size based on chip size
  const getIconSize = () => {
    switch (size) {
      case 'micro':
        return 'h-2 w-2 mr-0.2';
      case 'xs':
        return 'h-2.5 w-2.5 mr-0.5';
      case 'sm':
        return 'h-3 w-3 mr-xs';
      case 'lg':
        return 'h-4 w-4';
      default:
        return 'h-3 w-3';
    }
  };

  const getBotIconSize = () => {
    switch (size) {
      case 'micro':
        return 8;
      case 'xs':
        return 10;
      case 'sm':
        return 12;
      case 'lg':
        return 16;
      default:
        return 12;
    }
  };

  const iconClass = `${getIconSize()}`;
  const botIconSize = getBotIconSize();

  switch (variant) {
    case 'warning':
      return <OctagonAlert className={iconClass} />;
    case 'critical':
      return <TriangleAlert className={iconClass} />;
    case 'high':
      return <TriangleAlert className={iconClass} />;
    case 'medium':
      return <Info className={iconClass} />;
    case 'low':
      return <Info className={iconClass} />;
    case 'info':
      return <Info className={iconClass} />;
    case 'alert':
      return <Triangle className={`${iconClass} fill-current`} />;
    case 'success':
      return <CircleCheck className={iconClass} />;
    case 'awsagent':
    case 'auditagent':
    case 'meltagent':
    case 'loadbalanceragent':
    case 'rcaagent':
    case 'planner':
    case 'orchestrator':
    case 'k8sagent':
    case 'reporter':
    case 'gcpagent':
      return <BotIcon size={botIconSize} className="mr-0.5" />;
    default:
      return <Info className={iconClass} />;
  }
};

function TailwindChip({
  className = '',
  variant,
  size,
  asChild,
  children,
  onDelete,
  shouldShowIcon = true,
  rounded,
  truncate = false,
  showTooltip = false,
  tooltipTitle,
  ...props
}: TailwindChipProps) {
  const Comp = asChild ? Slot : 'span';
  const variantClasses = chipVariants({ variant, size, rounded });
  const finalClasses = cn(variantClasses, truncate && 'max-w-full min-w-0', className);
  const resolvedTooltipTitle =
    tooltipTitle ?? (typeof children === 'string' ? children : undefined);

  const chip = (
    <Comp data-slot="badge" className={finalClasses} {...props}>
      {shouldShowIcon && getIcon(variant, size || 'default')}
      <span className={cn(truncate && 'min-w-0 truncate')}>{children}</span>
      {onDelete && (
        <button
          type="button"
          onClick={onDelete}
          className="ml-1.5 -mr-1 h-4 w-4 rounded-full hover:bg-white/20 flex items-center justify-center cursor-pointer"
          aria-label="Remove"
        >
          <X className="h-3 w-3" />
        </button>
      )}
    </Comp>
  );

  if (showTooltip && resolvedTooltipTitle != null && resolvedTooltipTitle !== '') {
    return <TailwindTooltip title={resolvedTooltipTitle}>{chip}</TailwindTooltip>;
  }

  return chip;
}

export { TailwindChip, chipVariants };
