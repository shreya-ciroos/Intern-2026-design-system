import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import clsx from 'clsx';

const textVariants = cva('', {
  variants: {
    variant: {
      h1: ['text-h1', 'leading-h1'],
      h2: ['text-h2', 'leading-h2'],
      h3: ['text-h3', 'leading-h3'],
      h4: ['text-h4', 'leading-h4'],
      title1: ['text-title1', 'leading-title1'],
      title2: ['text-title2', 'leading-title2'],
      small: ['text-small', 'leading-small'],
      micro: ['text-micro', 'leading-micro'],
    },
    weight: {
      regular: 'font-regular',
      medium: 'font-medium',
      semibold: 'font-semibold',
      bold: 'font-bold',
    },
    gutterBottom: {
      true: 'mb-sm',
    },
    color: {
      primary: 'text-[var(--color-text-primary)]',
      secondary: 'text-[var(--color-text-secondary)]',
      error: 'text-[var(--color-other-destructive)]',
      success: 'text-[var(--color-other-success)]',
      warning: 'text-[var(--color-other-warning)]',
      info: 'text-[var(--color-other-info)]',
      accent: 'text-[var(--color-accent-primary)]',
      accent2: 'text-[var(--color-accent-primary-2)]',
      link: 'text-[var(--color-text-link)]',
    },
  },
  defaultVariants: {
    variant: 'title2',
    weight: 'regular',
    gutterBottom: false,
  },
});

export interface TextProps
  extends Omit<React.HTMLAttributes<HTMLElement>, 'color'>, VariantProps<typeof textVariants> {
  asChild?: boolean;
  as?: React.ElementType;
}

const Text = React.forwardRef<HTMLElement, TextProps>(
  (
    {
      className,
      variant,
      weight,
      gutterBottom,
      color = undefined,
      asChild = false,
      as,
      children,
      ...props
    },
    ref
  ) => {
    // eslint-disable-next-line react-hooks/static-components
    const Comp = asChild ? Slot : as || getDefaultElement(variant);
    return (
      // eslint-disable-next-line react-hooks/static-components
      <Comp
        className={clsx(textVariants({ variant, weight, gutterBottom, color }), className)}
        ref={ref}
        {...props}
      >
        {children}
      </Comp>
    );
  }
);

function getDefaultElement(variant: TextProps['variant']): React.ElementType {
  switch (variant) {
    case 'h1':
      return 'h1';
    case 'h2':
      return 'h2';
    case 'h3':
      return 'h3';
    case 'h4':
      return 'h4';
    case 'title1':
    case 'title2':
    case 'small':
    case 'micro':
    default:
      return 'p';
  }
}

Text.displayName = 'Text';

export type TextVariant = NonNullable<VariantProps<typeof textVariants>['variant']>;
export { Text, textVariants };
