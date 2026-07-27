import * as React from 'react';
import { Toaster as Sonner, toast, Action } from 'sonner';
import { CheckCircle, AlertCircle, Info, AlertTriangle } from 'lucide-react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const SNACKBAR_CLOSE_BUTTON_LAYER = '!z-[100] pointer-events-auto';

const toasterVariants = cva(
  'group toast group-[.toaster]:!bg-[var(--color-card-card)] group-[.toaster]:shadow-lg group-[.toaster]:!border group-[.toaster]:!text-[var(--color-text-primary)]',
  {
    variants: {
      variant: {
        default: 'group-[.toaster]:!border-[var(--color-border-border)]',
        success:
          'group-[.toaster]:!border-l-4 group-[.toaster]:!border-l-[var(--color-other-success)] group-[.toaster]:!border-y-[var(--color-border-border)] group-[.toaster]:!border-r-[var(--color-border-border)]',
        error:
          'group-[.toaster]:!border-l-4 group-[.toaster]:!border-l-[var(--color-other-destructive)] group-[.toaster]:!border-y-[var(--color-border-border)] group-[.toaster]:!border-r-[var(--color-border-border)]',
        warning:
          'group-[.toaster]:!border-l-4 group-[.toaster]:!border-l-[var(--color-accent-primary)] group-[.toaster]:!border-y-[var(--color-border-border)] group-[.toaster]:!border-r-[var(--color-border-border)]',
        info: 'group-[.toaster]:!border-l-4 group-[.toaster]:!border-l-[var(--color-other-info)] group-[.toaster]:!border-y-[var(--color-border-border)] group-[.toaster]:!border-r-[var(--color-border-border)]',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

type ToasterProps = React.ComponentProps<typeof Sonner>;

const TailwindSnackbar = ({ className, ...props }: ToasterProps) => {
  return (
    <Sonner
      theme="light"
      className={cn('toaster group', className)}
      toastOptions={{
        classNames: {
          toast: cn(toasterVariants({ variant: 'default' })),
          description: 'group-[.toast]:text-[var(--color-text-secondary)]',
          actionButton: 'group-[.toast]:bg-[var(--color-accent-primary)] group-[.toast]:text-white',
          cancelButton:
            'group-[.toast]:bg-[var(--color-background-default)] group-[.toast]:text-[var(--color-text-secondary)]',
          closeButton: cn(
            'group-[.toast]:border-[var(--color-border-border)] group-[.toast]:bg-[var(--color-background-paper)] group-[.toast]:text-[var(--color-text-secondary)] group-[.toast]:hover:bg-[var(--color-background-default)]',
            SNACKBAR_CLOSE_BUTTON_LAYER
          ),
        },
      }}
      {...props}
    />
  );
};

// Toast function types
interface ToastOptions {
  id?: string | number;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
  cancel?: Action;
  duration?: number;
  important?: boolean;
  position?:
    | 'top-left'
    | 'top-center'
    | 'top-right'
    | 'bottom-left'
    | 'bottom-center'
    | 'bottom-right';
}

interface ToastFunction {
  (message: string, options?: ToastOptions): string | number;
}

// Enhanced toast functions with icons and styling
const createToast = (variant: 'success' | 'error' | 'warning' | 'info') => {
  const icons = {
    success: CheckCircle,
    error: AlertCircle,
    warning: AlertTriangle,
    info: Info,
  };

  const Icon = icons[variant];

  return (message: string, options?: ToastOptions) => {
    return toast(message, {
      ...options,
      icon: <Icon className="w-4 h-4" />,
      classNames: {
        toast: cn(toasterVariants({ variant })),
        title: 'text-small font-medium',
        description: 'text-small opacity-90',
        actionButton:
          'bg-[var(--color-accent-primary)] text-white hover:bg-[var(--color-accent-primary)] text-small px-custom12 py-xs rounded-md',
        cancelButton:
          'bg-[var(--color-background-default)] text-[var(--color-text-secondary)] hover:bg-[var(--color-background-default)] text-small px-custom12 py-xs rounded-md',
        closeButton: cn(
          'border-[var(--color-border-border)] bg-[var(--color-background-paper)] text-[var(--color-text-secondary)] hover:bg-[var(--color-background-default)]',
          SNACKBAR_CLOSE_BUTTON_LAYER
        ),
      },
    });
  };
};

// Toast API with variants
const snackbar = {
  // Basic toast
  show: toast as ToastFunction,

  // Variant toasts
  success: createToast('success'),
  error: createToast('error'),
  warning: createToast('warning'),
  info: createToast('info'),

  // Promise toast
  promise: <T,>(
    promise: Promise<T>,
    options: {
      loading: string;
      success: string | ((data: T) => string);
      error: string | ((error: unknown) => string);
      description?: string;
      duration?: number;
    }
  ) => {
    return toast.promise(promise, {
      loading: options.loading,
      success: options.success,
      error: options.error,
      description: options.description,
      duration: options.duration,
      classNames: {
        toast: cn(toasterVariants({ variant: 'default' })),
      },
    });
  },

  // Custom toast with full control
  custom: (jsx: React.ReactNode, options?: ToastOptions) => {
    return toast.custom(() => jsx as React.ReactElement, options);
  },

  // Dismiss functions
  dismiss: (toastId?: string | number) => toast.dismiss(toastId),
  dismissAll: () => toast.dismiss(),

  // Message helpers for common actions
  message: (message: string, options?: ToastOptions) => toast(message, options),
  loading: (message: string, options?: Omit<ToastOptions, 'duration'>) =>
    toast.loading(message, { ...options, duration: Infinity }),
};

export { TailwindSnackbar, snackbar, type ToasterProps, type ToastOptions };
export type { VariantProps };
