import React from 'react';
import { cn } from '@/lib/utils';
import { TailwindIcon } from '../TailwindIcon';
import { Text } from '../Text';

export interface TailwindBreadcrumbItem {
  label: string;
  path: string;
}

export interface TailwindBreadcrumbProps {
  items: TailwindBreadcrumbItem[];
  className?: string;
  separator?: React.ComponentType<any>;
  LinkComponent?: React.ComponentType<any>;
  size?: 'default' | 'small';
}

const TailwindBreadcrumb = React.forwardRef<HTMLElement, TailwindBreadcrumbProps>(
  ({ items, className, separator: Separator, LinkComponent, size = 'default', ...props }, ref) => {
    // Default separator is ChevronRight icon
    const DefaultSeparator = () => (
      <TailwindIcon name="ChevronRight" size="sm" className="text-[var(--color-text-secondary)]" />
    );

    const SeparatorComponent = Separator || DefaultSeparator;

    // If no LinkComponent provided, use a basic anchor tag
    const DefaultLink: React.FC<{ to: string; className?: string; children: React.ReactNode }> = ({
      to,
      className,
      children,
    }) => (
      <a href={to} className={className}>
        {children}
      </a>
    );

    const Link = LinkComponent || DefaultLink;

    if (!items || items.length === 0) {
      return null;
    }

    return (
      <nav
        ref={ref}
        className={cn('flex items-center space-x-2 text-[var(--text-title2)]', className)}
        {...props}
      >
        <div className="flex items-center space-x-2">
          {items.map((item, index) => (
            <React.Fragment key={item.path}>
              {index === items.length - 1 ? (
                // Last item (current page) - not clickable
                <Text variant={size === 'small' ? 'title2' : 'title1'} weight="medium">
                  {item.label}
                </Text>
              ) : (
                // Parent items - clickable
                <>
                  <Link
                    to={item.path}
                    className={cn(
                      '!text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors',
                      size === 'small' && 'text-title2'
                    )}
                  >
                    {item.label}
                  </Link>
                  <SeparatorComponent />
                </>
              )}
            </React.Fragment>
          ))}
        </div>
      </nav>
    );
  }
);
TailwindBreadcrumb.displayName = 'TailwindBreadcrumb';

export { TailwindBreadcrumb };
