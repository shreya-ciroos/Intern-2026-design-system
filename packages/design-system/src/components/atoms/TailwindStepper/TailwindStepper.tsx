import * as React from 'react';
import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';
import { Text } from '../Text';

export interface Step {
  id: string;
  label: string;
  description?: string;
}

export interface TailwindStepperProps {
  steps: Step[];
  activeStep: number;
  className?: string;
  variant?: 'default' | 'primary';
}

const TailwindStepper: React.FC<TailwindStepperProps> = ({
  steps,
  activeStep,
  className,
  variant = 'default',
}) => {
  // Helper functions for clarity
  const isStepCompleted = (index: number) => index < activeStep;
  const isStepActive = (index: number) => index === activeStep;
  const isLastStep = (index: number) => index === steps.length - 1;
  const isPrimaryVariant = () => variant === 'primary';

  // Step circle styles
  const getStepCircleClasses = (index: number) => {
    const isCompleted = isStepCompleted(index);
    const isActive = isStepActive(index);

    const baseCircleClasses =
      'flex items-center justify-center rounded-full transition-all duration-200';

    if (isPrimaryVariant()) {
      const primarySizeClasses = 'h-[38px] w-[38px] p-[10px] flex-col gap-[10px] aspect-square';
      const primaryColorClasses = isActive
        ? 'bg-[var(--color-accent-primary)]'
        : 'bg-[var(--color-card-card-2)]';
      return `${baseCircleClasses} ${primarySizeClasses} ${primaryColorClasses}`;
    }

    const defaultSizeClasses = 'h-6 w-6';
    const defaultColorClasses = isCompleted
      ? 'bg-[var(--color-border-border)]'
      : isActive
      ? 'bg-[var(--color-accent-secondary)]'
      : 'bg-[var(--color-border-border)]';
    return `${baseCircleClasses} ${defaultSizeClasses} ${defaultColorClasses}`;
  };

  // Step indicator content (check, number, or dot)
  const renderStepIndicator = (index: number) => {
    const isCompleted = isStepCompleted(index);
    const isActive = isStepActive(index);

    if (isPrimaryVariant()) {
      if (isCompleted) {
        return <Check className="step-check-icon h-4 w-4 text-[var(--color-text-primary)]" />;
      }
      const numberTextClasses = isActive
        ? 'text-[var(--color-text-button)]'
        : 'text-[var(--color-text-primary)]';
      return (
        <Text variant="small" className={`step-number font-medium ${numberTextClasses}`}>
          {index + 1}
        </Text>
      );
    }

    if (isCompleted) {
      return <Check className="step-check-icon h-4 w-4 text-[var(--color-icon-primary)]" />;
    }

    const dotColorClasses = isActive
      ? 'bg-[var(--color-icon-primary)]'
      : 'bg-[var(--color-icon-secondary)]';
    return <div className={`step-dot h-2 w-2 rounded-full ${dotColorClasses}`} />;
  };

  // Connector line styles
  const getConnectorLineClasses = () => {
    const baseLineClasses = 'flex-1 h-0.5 bg-[var(--color-border-border)] mx-sm z-0';
    const positionClasses = isPrimaryVariant() ? 'relative top-0' : 'relative top-0.5';
    return `${baseLineClasses} ${positionClasses}`;
  };

  const getProgressLineClasses = (index: number) => {
    const baseProgressClasses = 'absolute top-0 left-0 h-full transition-all duration-200';
    const progressColorClasses = isStepCompleted(index)
      ? 'bg-[var(--color-icon-secondary)] w-full'
      : 'bg-[var(--color-border-border)] w-full';
    return `${baseProgressClasses} ${progressColorClasses}`;
  };

  // Step label styles
  const getStepLabelClasses = (index: number) => {
    const isActive = isStepActive(index);
    const baseLabelClasses = 'whitespace-nowrap';
    const labelColorClasses = isActive
      ? 'text-[var(--color-text-primary)]'
      : 'text-[var(--color-text-secondary)]';
    return `${baseLabelClasses} ${labelColorClasses}`;
  };

  return (
    <div className={cn('stepper-container w-full', className)}>
      {/* Steps with indicators and connector lines */}
      <div className="stepper-steps flex items-center w-full">
        {steps.map((step, index) => (
          <React.Fragment key={step.id}>
            {/* Step circle with indicator */}
            <div className="step-circle-wrapper relative z-10 flex items-center justify-center">
              <div className={getStepCircleClasses(index)}>{renderStepIndicator(index)}</div>
            </div>

            {/* Connector line between steps */}
            {!isLastStep(index) && (
              <div className={getConnectorLineClasses()}>
                <div className={getProgressLineClasses(index)} />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Step labels (only shown for default variant) */}
      {!isPrimaryVariant() && (
        <div className="stepper-labels flex justify-between mt-sm">
          {steps.map((step, index) => (
            <div
              key={step.id}
              className="step-label-wrapper flex flex-col items-center w-6 text-center"
            >
              <Text variant="small" className={getStepLabelClasses(index)}>
                {step.label}
              </Text>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export { TailwindStepper };
