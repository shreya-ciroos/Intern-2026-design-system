import * as React from 'react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';

const TailwindDialog = DialogPrimitive.Root;

const TailwindDialogTrigger = DialogPrimitive.Trigger;

const TailwindDialogPortal = DialogPrimitive.Portal;

const TailwindDialogClose = DialogPrimitive.Close;

const TailwindDialogOverlay = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Overlay
    ref={ref}
    className={cn(
      'fixed inset-0 z-50 bg-black/80 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0',
      className
    )}
    {...props}
  />
));
TailwindDialogOverlay.displayName = DialogPrimitive.Overlay.displayName;

const TailwindDialogContent = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content> & {
    showCloseButton?: boolean;
    overlayClassName?: string;
  }
>(({ className, children, showCloseButton = true, overlayClassName, ...props }, ref) => (
  <TailwindDialogPortal>
    <TailwindDialogOverlay className={overlayClassName} />
    <DialogPrimitive.Content
      ref={ref}
      className={cn(
        'fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg max-h-[90vh] translate-x-[-50%] translate-y-[-50%] gap-4 border border-[var(--color-border-border)] bg-[var(--color-card-card)] p-6 shadow-lg duration-200 overflow-y-auto data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] sm:rounded-lg',
        className
      )}
      {...props}
    >
      {children}
      {showCloseButton && (
        <DialogPrimitive.Close className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-[var(--color-card-card)] transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-[var(--color-accent-primary)] focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-[var(--color-card-muted)] data-[state=open]:text-[var(--color-text-secondary)]">
          <X className="h-4 w-4" />
          <span className="sr-only">Close</span>
        </DialogPrimitive.Close>
      )}
    </DialogPrimitive.Content>
  </TailwindDialogPortal>
));
TailwindDialogContent.displayName = DialogPrimitive.Content.displayName;

const TailwindDialogHeader = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn('flex flex-col space-y-1.5 text-center sm:text-left', className)} {...props} />
);
TailwindDialogHeader.displayName = 'TailwindDialogHeader';

const TailwindDialogFooter = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn('flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2', className)}
    {...props}
  />
);
TailwindDialogFooter.displayName = 'TailwindDialogFooter';

const TailwindDialogTitle = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Title
    ref={ref}
    className={cn(
      'text-[var(--text-title1)] font-[var(--font-weight-semibold)] leading-[var(--leading-title1)] tracking-tight',
      className
    )}
    {...props}
  />
));
TailwindDialogTitle.displayName = DialogPrimitive.Title.displayName;

const TailwindDialogDescription = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Description
    ref={ref}
    className={cn('text-[var(--text-small)] text-[var(--color-text-secondary)]', className)}
    {...props}
  />
));
TailwindDialogDescription.displayName = DialogPrimitive.Description.displayName;

export {
  TailwindDialog,
  TailwindDialogPortal,
  TailwindDialogOverlay,
  TailwindDialogClose,
  TailwindDialogTrigger,
  TailwindDialogContent,
  TailwindDialogHeader,
  TailwindDialogFooter,
  TailwindDialogTitle,
  TailwindDialogDescription,
};
