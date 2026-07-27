import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';
import { AlertTriangle, CheckCircle, Info, XCircle } from 'lucide-react';

const alertVariants = cva('relative w-full rounded-lg border p-sm flex items-start gap-sm', {
  variants: {
    variant: {
      default:
        'border-[var(--color-card-card)]/30 bg-[var(--color-card-card)]/10 text-[var(--color-text-button)]',
      destructive:
        'border-[var(--color-other-destructive)]/30 bg-[var(--color-other-destructive)]/10 text-[var(--color-text-button)]',
      success:
        'border-[var(--color-other-success)]/30 bg-[var(--color-other-success)]/10 text-[var(--color-text-button)]',
      warning:
        'border-[var(--color-other-warning)]/30 bg-[var(--color-other-warning)]/10 text-[var(--color-text-button)]',
      info: 'border-[var(--color-other-info)]/30 bg-[var(--color-other-info)]/10 text-[var(--color-text-button)]',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

const TailwindAlert = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> &
    VariantProps<typeof alertVariants> & {
      severity?: 'error' | 'warning' | 'info' | 'success';
    }
>(({ className, variant, severity, children, ...props }, ref) => {
  // Map severity to variant for backward compatibility
  const alertVariant = severity
    ? ((severity === 'error' ? 'destructive' : severity) as VariantProps<
        typeof alertVariants
      >['variant'])
    : variant;

  // Determine icon based on variant
  const getIcon = () => {
    switch (alertVariant) {
      case 'destructive':
        return <XCircle className="h-4 w-4" color="var(--color-other-destructive)" />;
      case 'success':
        return <CheckCircle className="h-4 w-4" color="var(--color-other-success)" />;
      case 'info':
        return <Info className="h-4 w-4" color="var(--color-other-info)" />;
      case 'warning':
        return <AlertTriangle className="h-4 w-4" color="var(--color-other-warning)" />;
      default:
        return <Info className="h-4 w-4" color="var(--color-other-info)" />;
    }
  };

  return (
    <div
      ref={ref}
      role="alert"
      className={cn(alertVariants({ variant: alertVariant }), className)}
      {...props}
    >
      <div className="shrink-0 mt-0.5">{getIcon()}</div>
      <div className="flex-1">{children}</div>
    </div>
  );
});
TailwindAlert.displayName = 'TailwindAlert';

const TailwindAlertTitle = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h5
    ref={ref}
    className={cn('mb-md font-medium leading-relaxed text-[var(--color-text-primary)]', className)}
    {...props}
  />
));
TailwindAlertTitle.displayName = 'TailwindAlertTitle';

const TailwindAlertDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement> & {
    color?: string;
  }
>(({ className, color = 'text-primary', ...props }, ref) => (
  <div
    ref={ref}
    className={cn(`text-sm text-[var(--color-${color})] [&_p]:leading-relaxed`, className)}
    {...props}
  />
));
TailwindAlertDescription.displayName = 'TailwindAlertDescription';

export { TailwindAlert, TailwindAlertTitle, TailwindAlertDescription };
