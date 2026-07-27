import React from 'react';
import { flexRender, HeaderGroup } from '@tanstack/react-table';
import { cn } from '@/lib/utils';
import { FilterDropdown } from './FilterDropdown';

function getAccessorKeyForFilter(columnDef: object): string | undefined {
  if (!('accessorKey' in columnDef)) {
    return undefined;
  }
  const key = (columnDef as { accessorKey: unknown }).accessorKey;
  if (typeof key === 'string') {
    return key;
  }
  return undefined;
}

interface DataTableHeaderProps<T> {
  headerGroups: HeaderGroup<T>[];
  color: string;
  headerTextColor?: string;
  headerBackgroundColor?: string;
  sortIconColor?: string;
  stickyHeader: boolean;
  enableColumnResizing: boolean;
  enableColumnFiltering: boolean;
  onFilterChange?: (columnId: string, value: string) => void;
  data: T[];
  renderSortIcon: (isSorted: false | 'asc' | 'desc') => React.ReactNode;
}

export function DataTableHeader<T>({
  headerGroups,
  color,
  headerTextColor = 'text-[var(--color-text-primary)]',
  headerBackgroundColor = 'bg-[var(--color-card-card-2)]',
  sortIconColor = 'var(--color-text-secondary)',
  stickyHeader,
  enableColumnResizing,
  enableColumnFiltering,
  onFilterChange,
  data,
  renderSortIcon,
}: DataTableHeaderProps<T>) {
  return (
    <thead className={cn(stickyHeader && ['sticky top-0 z-10', color])}>
      {headerGroups.map((headerGroup) => (
        <React.Fragment key={headerGroup.id}>
          <tr className={cn('border-b border-[var(--color-border-border)]', stickyHeader && color)}>
            {headerGroup.headers.map((header, headerIndex) => {
              const isSorted = header.column.getIsSorted();
              return (
                <th
                  key={header.id}
                  className={cn(
                    'relative p-custom12 text-left align-middle font-medium text-small',
                    color,
                    headerTextColor,
                    headerIndex < headerGroup.headers.length - 1 &&
                      'border-r border-[var(--color-border-border)]',
                    stickyHeader && 'sticky top-0 z-10',
                    headerBackgroundColor
                  )}
                  style={{
                    width: header.getSize(),
                    minWidth: header.column.columnDef.minSize || 100,
                    ...(stickyHeader && {
                      position: 'sticky',
                      top: 0,
                    }),
                  }}
                >
                  <div className="flex items-center justify-between">
                    <div
                      className={cn(
                        'flex flex-1 items-center gap-xs',
                        isSorted
                          ? 'text-[var(--color-accent-primary)]'
                          : 'text-[var(--color-text-secondary)]',
                        header.column.getCanSort() && 'cursor-pointer select-none'
                      )}
                      onClick={header.column.getToggleSortingHandler()}
                    >
                      {header.isPlaceholder
                        ? null
                        : flexRender(header.column.columnDef.header, header.getContext())}
                      {header.column.getCanSort() && (
                        <span
                          className={cn(isSorted && 'text-[var(--color-accent-primary)]')}
                          style={!isSorted ? { color: sortIconColor } : undefined}
                        >
                          {renderSortIcon(isSorted)}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center">
                      {enableColumnFiltering &&
                        header.column.getCanFilter() &&
                        header.id !== 'actions' && (
                          <FilterDropdown
                            columnId={header.id}
                            columnHeader={header.column.columnDef.header as string}
                            data={data}
                            filterValue={(header.column.getFilterValue() as string) ?? ''}
                            onFilterChange={(value) => {
                              header.column.setFilterValue(value);
                              if (onFilterChange) {
                                onFilterChange(header.id, value);
                              }
                            }}
                            accessorKey={getAccessorKeyForFilter(header.column.columnDef)}
                          />
                        )}
                    </div>
                  </div>
                  {header.column.getCanResize() && enableColumnResizing && (
                    <div
                      className={cn(
                        'absolute right-0 top-0 h-full w-1 cursor-col-resize bg-transparent hover:[var(--color-card-card)]',
                        'group-hover:bg-[var(--color-card-card)]',
                        header.column.getIsResizing() && 'bg-[var(--color-card-card)]'
                      )}
                      onMouseDown={header.getResizeHandler()}
                      onTouchStart={header.getResizeHandler()}
                    />
                  )}
                </th>
              );
            })}
          </tr>
        </React.Fragment>
      ))}
    </thead>
  );
}
