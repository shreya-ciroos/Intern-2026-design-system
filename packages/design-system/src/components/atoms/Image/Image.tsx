import React, { useState } from 'react';
import { cn } from '@/lib/utils';

// Default placeholder image - custom placeholder from public folder
const DEFAULT_IMAGE_PLACEHOLDER = '/default-placeholder.png';

export interface ImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  readonly fallback?: React.ReactNode;
  readonly containerClassName?: string;
  readonly errorClassName?: string;
  readonly defaultSrc?: string;
}

const Image = React.forwardRef<HTMLImageElement, ImageProps>(
  (
    {
      className,
      containerClassName,
      errorClassName,
      fallback,
      onError,
      src,
      defaultSrc = DEFAULT_IMAGE_PLACEHOLDER,
      ...props
    },
    ref
  ) => {
    const [hasError, setHasError] = useState(false);

    const handleError = (event: React.SyntheticEvent<HTMLImageElement, Event>) => {
      // Prevent infinite loop if the default image also fails to load
      if (!hasError) {
        setHasError(true);
      }
      onError?.(event);
    };

    // Use default image if src is not provided, empty, or failed to load
    const imageSrc = !src || src.trim() === '' || hasError ? defaultSrc : src;

    if (hasError && fallback) {
      return (
        <div className={cn('flex items-center justify-center', containerClassName, errorClassName)}>
          {fallback}
        </div>
      );
    }

    return (
      <img
        ref={ref}
        onError={handleError}
        src={imageSrc}
        className={cn('object-contain', className)}
        {...props}
      />
    );
  }
);

Image.displayName = 'Image';

export default Image;
