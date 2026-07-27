import * as React from 'react';
import { ChevronLeft, ChevronRight, MoreHorizontal } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useMobileDetection } from '@/hooks/useMobileDetection';

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  showPreviousNext?: boolean;
  siblingCount?: number;
  className?: string;
  activeColor?: string;
}

const TailwindPagination = React.forwardRef<
  HTMLElement,
  React.ComponentProps<'nav'> & PaginationProps
>(
  (
    {
      className,
      currentPage,
      totalPages,
      onPageChange,
      showPreviousNext = true,
      siblingCount = 1,
      // activeColor kept in props signature for API compatibility but styling is now fixed
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      activeColor = 'var(--color-card-card-2)',
      ...props
    },
    ref
  ) => {
    const { isMobile } = useMobileDetection(768); // Use 768px as mobile breakpoint for pagination
    const responsiveSiblingCount = isMobile ? 0 : siblingCount; // Show fewer pages on mobile

    const generatePaginationRange = () => {
      const totalPageNumbers = responsiveSiblingCount + 5; // 1 + 2*siblingCount + 2 (first, last) + 1 (current)

      if (totalPageNumbers >= totalPages) {
        return Array.from({ length: totalPages }, (_, i) => i + 1);
      }

      const leftSiblingIndex = Math.max(currentPage - responsiveSiblingCount, 1);
      const rightSiblingIndex = Math.min(currentPage + responsiveSiblingCount, totalPages);

      const shouldShowLeftDots = leftSiblingIndex > 2;
      const shouldShowRightDots = rightSiblingIndex < totalPages - 2;

      const firstPageIndex = 1;
      const lastPageIndex = totalPages;

      if (!shouldShowLeftDots && shouldShowRightDots) {
        const leftItemCount = 3 + 2 * responsiveSiblingCount;
        const leftRange = Array.from({ length: leftItemCount }, (_, i) => i + 1);
        return [...leftRange, '...', totalPages];
      }

      if (shouldShowLeftDots && !shouldShowRightDots) {
        const rightItemCount = 3 + 2 * responsiveSiblingCount;
        const rightRange = Array.from(
          { length: rightItemCount },
          (_, i) => totalPages - rightItemCount + i + 1
        );
        return [firstPageIndex, '...', ...rightRange];
      }

      if (shouldShowLeftDots && shouldShowRightDots) {
        const middleRange = Array.from(
          { length: rightSiblingIndex - leftSiblingIndex + 1 },
          (_, i) => leftSiblingIndex + i
        );
        return [firstPageIndex, '...', ...middleRange, '...', lastPageIndex];
      }

      return [];
    };

    const paginationRange = generatePaginationRange();

    return (
      <nav
        role="navigation"
        aria-label="pagination"
        className={cn('mx-auto flex w-full justify-center', className)}
        ref={ref}
        {...props}
      >
        <div className="flex flex-row items-center space-x-1">
          {showPreviousNext && totalPages > 1 && (
            <button
              onClick={() => onPageChange(currentPage - 1)}
              disabled={currentPage <= 1}
              className={cn(
                'inline-flex cursor-pointer items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors',
                isMobile ? 'h-10 w-10 px-2 py-2' : 'h-10 px-4 py-2 gap-1 pl-2.5',
                'border-none bg-transparent hover:bg-(--color-card-card-2) hover:text-(--color-text-primary)',
                'disabled:pointer-events-none disabled:opacity-50'
              )}
            >
              <ChevronLeft className="h-4 w-4" />
              {!isMobile && <span>Previous</span>}
            </button>
          )}

          {paginationRange.map((pageNumber, index) => {
            if (pageNumber === '...') {
              const prevPage = paginationRange[index - 1];
              return (
                <span
                  key={`ellipsis-after-${prevPage}`}
                  className="flex h-10 w-10 items-center justify-center"
                >
                  <MoreHorizontal className="h-4 w-4" />
                  <span className="sr-only">More pages</span>
                </span>
              );
            }

            return (
              <button
                key={`page-${pageNumber}`}
                onClick={() => onPageChange(pageNumber as number)}
                className={cn(
                  'inline-flex cursor-pointer items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors',
                  'h-10 w-10',
                  currentPage === pageNumber
                    ? 'bg-(--color-accent-primary) text-white'
                    : 'border-none bg-transparent text-(--color-text-primary) hover:bg-(--color-accent-primary)/10 hover:text-(--color-accent-primary)'
                )}
              >
                {pageNumber}
              </button>
            );
          })}

          {showPreviousNext && totalPages > 1 && (
            <button
              onClick={() => onPageChange(currentPage + 1)}
              disabled={currentPage >= totalPages}
              className={cn(
                'inline-flex cursor-pointer items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors',
                isMobile ? 'h-10 w-10 px-2 py-2' : 'h-10 px-4 py-2 gap-1 pr-2.5',
                'border-none bg-transparent hover:bg-(--color-card-card-2) hover:text-(--color-text-primary)',
                'disabled:pointer-events-none disabled:opacity-50'
              )}
            >
              {!isMobile && <span>Next</span>}
              <ChevronRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </nav>
    );
  }
);

TailwindPagination.displayName = 'TailwindPagination';

export { TailwindPagination };
