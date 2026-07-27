import React, { useState, useMemo, useCallback, useRef, useEffect } from 'react';
import {
  getCoreRowModel,
  useReactTable,
  getSortedRowModel,
  getPaginationRowModel,
  getFilteredRowModel,
  SortingState,
  PaginationState,
  ColumnFiltersState,
  ColumnDef,
  ColumnResizeMode,
  ColumnSizingState,
  RowSelectionState,
  OnChangeFn,
  CellContext,
} from '@tanstack/react-table';
import { useVirtualizer, type VirtualItem } from '@tanstack/react-virtual';
import { cn } from '@/lib/utils';
import { ArrowDown, ArrowUp, ArrowUpDown } from 'lucide-react';
import { TailwindPagination } from '../../atoms/TailwindPagination/TailwindPagination';
import { TailwindCheckbox } from '../../atoms/TailwindCheckbox/TailwindCheckbox';
import { DataTableHeader } from './DataTableHeader';
import { DataTableBody } from './DataTableBody';
import { CopyCellButton } from './CopyCellButton';
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';

const EMPTY_VIRTUAL_ROWS: VirtualItem[] = [];

/** Leading checkbox column id when {@link DataTableProps.enableRowSelection} is true. */
export const DATA_TABLE_BATCH_ROW_SELECT_COLUMN_ID = 'batch_row_select';

export interface DataTableColumn<T> {
  id: string;
  header: string | (() => React.ReactNode);
  accessorKey?: keyof T;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  accessorFn?: (row: T) => any;
  cell?: ({ row }: { row: { original: T } }) => React.ReactNode;
  sortable?: boolean;
  /**
   * Force the first click's sort direction, instead of TanStack's auto-detection
   * (`typeof firstRow.getValue() === 'string' ? 'asc' : 'desc'`). Auto-detection
   * re-runs on every toggle against the *current* (already-sorted) data, so a
   * nullable column can flip its own auto-detected direction mid-cycle once a
   * `null` sorts into the first row — corrupting the asc/desc toggle. Set this
   * explicitly for any sortable column whose values can be `null`/`undefined`.
   */
  sortDescFirst?: boolean;
  resizable?: boolean;
  enableFiltering?: boolean;
  width?: number;
  minWidth?: number;
  maxWidth?: number;
  enableTooltip?: boolean;
  hideOnMobile?: boolean;
  hideOnTablet?: boolean;
  isDragHandle?: boolean; // Whether this column contains the drag handle
  /**
   * Raw string value for this cell, used to drive the auto-attached copy-to-clipboard icon
   * (and also reused by callers for CSV export). Falls back to the column's accessor value
   * when omitted. No copy icon is shown when the resolved value is empty, `-`, or `—`.
   */
  getExportValue?: (row: T) => string;
  /** Opt out of the automatic copy-to-clipboard icon for this column (e.g. it renders its own). */
  disableAutoCopy?: boolean;
  /**
   * Noun used in the copy tooltip/success message, e.g. "Incident ID" → "Copy Incident ID" /
   * "Incident ID copied!". Defaults to the column's `header` when it's a plain string.
   */
  copyLabel?: string;
}

const AUTO_COPY_EMPTY_VALUES = new Set(['-', '—']);

/**
 * Duration/age and created/updated timestamp columns aren't meaningful to copy; excluded by id
 * across every table. Matched convention-agnostically (`created_at` / `createdAt` both match
 * `createdat`) since column ids in this codebase mix snake_case and camelCase.
 */
const AUTO_COPY_DISABLED_COLUMN_IDS = new Set([
  'duration',
  'age',
  'createdat',
  'createtimestamp',
  'createtime',
  'updatedat',
  'updatetimestamp',
  'updatetime',
  'timestamp',
  'eventtimestamp',
]);

function normalizeColumnId(id: string): string {
  return id.toLowerCase().replace(/[_-]/g, '');
}

function isEmptyCopyValue(value: unknown): boolean {
  if (value == null) return true;
  const trimmed = String(value).trim();
  return trimmed === '' || AUTO_COPY_EMPTY_VALUES.has(trimmed);
}

function resolveAutoCopyValue<T>(
  col: DataTableColumn<T>,
  context: CellContext<T, unknown>
): string | undefined {
  if (col.getExportValue) {
    return col.getExportValue(context.row.original);
  }
  if (col.accessorKey !== undefined || col.accessorFn !== undefined) {
    const value = context.getValue();
    return value == null ? undefined : String(value);
  }
  return undefined;
}

/** Wraps a column's cell renderer so a copy icon appears on hover whenever a non-empty value resolves. */
function withAutoCopy<T>(col: DataTableColumn<T>): ColumnDef<T>['cell'] {
  // eslint-disable-next-line react/display-name -- tanstack cell renderer, not a component
  return (context: CellContext<T, unknown>) => {
    let original: React.ReactNode;
    if (col.cell) {
      original = col.cell({ row: context.row });
    } else {
      try {
        original = context.renderValue() as React.ReactNode;
      } catch {
        original = null;
      }
    }

    if (col.disableAutoCopy || AUTO_COPY_DISABLED_COLUMN_IDS.has(normalizeColumnId(col.id))) {
      return original;
    }

    const copyValue = resolveAutoCopyValue(col, context);
    if (isEmptyCopyValue(copyValue)) {
      return original;
    }

    const copyLabel = col.copyLabel ?? (typeof col.header === 'string' ? col.header : undefined);

    return (
      <div className="group/copy flex items-center gap-xs min-w-0">
        {original}
        <CopyCellButton text={copyValue as string} label={copyLabel} />
      </div>
    );
  };
}

export interface DataTableProps<T> {
  data: T[];
  columns: DataTableColumn<T>[];
  enableSorting?: boolean;
  /**
   * When false, clicking the active sort column toggles only asc ↔ desc (never clears).
   * Defaults to TanStack’s true (tristate: third click clears). Opt into false on pages that
   * seed matching `defaultSorting` instead of relying on clear-to-empty for the API default.
   */
  enableSortingRemoval?: boolean;
  enableColumnResizing?: boolean;
  enableColumnFiltering?: boolean;
  columnResizeMode?: ColumnResizeMode;
  className?: string;
  color?: string;
  headerTextColor?: string;
  sortIconColor?: string;
  headerBackgroundColor?: string;
  hoverColor?: string;
  highlightedRowId?: string | null;
  highlightedRowColor?: string;
  emptyStateMessage?: string;
  onRowClick?: (row: T) => void;
  expandedRows?: Set<string>;
  getRowId?: (row: T) => string;
  renderExpandedContent?: (row: T) => React.ReactNode;
  expandedContentPadding?: string;
  expandedContentBackground?: string;
  enablePagination?: boolean;
  pageSize?: number;
  manualPagination?: boolean;
  pageCount?: number;
  pageIndex?: number;
  paginationActiveColor?: string;
  onPaginationChange?: (
    updater: PaginationState | ((old: PaginationState) => PaginationState)
  ) => void;
  onFilterChange?: (columnId: string, value: string) => void;
  onSortingChange?: (updater: SortingState | ((old: SortingState) => SortingState)) => void;
  sorting?: SortingState;
  /** Controlled column sizing state (column id → pixel width). */
  columnSizing?: ColumnSizingState;
  /** Called when column sizing updates (TanStack passes an updater function or next state). */
  onColumnSizingChange?: OnChangeFn<ColumnSizingState>;
  loading?: boolean;
  stickyHeader?: boolean;
  maxHeight?: string | number;
  // Infinite scroll props
  enableInfiniteScroll?: boolean;
  hasNextPage?: boolean;
  fetchNextPage?: () => void;
  isFetchingNextPage?: boolean;
  estimateRowSize?: number;
  // Auto-refresh props
  enableAutoRefresh?: boolean;
  autoRefreshInterval?: number;
  onRefresh?: () => void;
  // Drag and drop props
  enableDragAndDrop?: boolean;
  onDragEnd?: (event: DragEndEvent) => void;
  dragHandleColumn?: string; // ID of the column that contains drag handle
  showHeader?: boolean;
  tableClassName?: string;
  rowClassName?: string;
  cellClassName?: string;
  /** Merged onto each main-row `<td>` when that row is expanded (e.g. square bottom corners to meet the expanded panel). */
  cellClassNameWhenExpanded?: string;
  disableDefaultRowBorders?: boolean;
  disableDefaultCellBorders?: boolean;
  /** Applied to the main data `<tr>` when that row is expanded (e.g. card: square bottom to meet expanded panel). */
  rowClassNameWhenExpanded?: string;
  /** Applied to the expanded-content `<tr>`; when set, replaces the default bottom border row styling. */
  expandedRowClassName?: string;
  /** Merged onto the frame wrapper around the scroll region (default: rounded bordered box). Use e.g. `border-0 bg-transparent` for floating card rows. */
  tableFrameClassName?: string;
  /**
   * Bottom margin on row cells to separate stacked “cards” (e.g. `mb-[var(--spacing-md)]`).
   * Applied to the main row when collapsed, and to the expanded panel row when open — not between main and expanded.
   */
  trailingCardMarginClassName?: string;
  /**
   * `single-cell`: summary + expanded panel live in one `<td>` inside one `<tr>` (one card wrapper).
   * `default`: expanded content is a second `<tr>` (legacy). Ignored when `enableDragAndDrop` is true.
   */
  expandableRowPresentation?: 'default' | 'single-cell';
  /** Merged onto the inner wrapper around summary + expanded when `expandableRowPresentation` is `single-cell`. */
  singleCellExpandableWrapperClassName?: string;
  /**
   * Optional leading column for `single-cell` rows (e.g. full-height priority rail). Rendered once per row;
   * use `self-stretch` / `h-full` on the root node so it spans main + detail.
   */
  singleCellLeadingContent?: (row: T) => React.ReactNode;
  getRowStyle?: (row: T) => React.CSSProperties;

  /** When true, shows a leading selection column (requires stable {@link getRowId}). */
  enableRowSelection?: boolean;
  /** Controlled row selection map (row id → selected). */
  rowSelection?: RowSelectionState;
  onRowSelectionChange?: OnChangeFn<RowSelectionState>;
}

export function DataTable<T>({
  data,
  columns,
  enableSorting = true,
  enableSortingRemoval = true,
  enableColumnResizing = true,
  enableColumnFiltering = false,
  columnResizeMode = 'onChange',
  className,
  color = 'bg-[var(--color-card-card)]',
  headerTextColor = 'text-[var(--color-text-primary)]',
  sortIconColor,
  headerBackgroundColor,
  hoverColor = 'var(--color-card-card-2)',
  highlightedRowId,
  highlightedRowColor = 'var(--color-card-card-3)',
  emptyStateMessage = 'No data available',
  onRowClick,
  expandedRows,
  getRowId,
  renderExpandedContent,
  expandedContentPadding = 'px-10 py-4',
  expandedContentBackground = 'bg-[var(--color-background-default)]',
  enablePagination = false,
  pageSize = 10,
  manualPagination = false,
  pageCount,
  pageIndex = 0,
  paginationActiveColor = 'var(--color-card-card-2)',
  onPaginationChange,
  onFilterChange,
  onSortingChange,
  sorting: externalSorting,
  columnSizing: externalColumnSizing,
  onColumnSizingChange: externalOnColumnSizingChange,
  loading = false,
  stickyHeader = true,
  maxHeight,
  // Infinite scroll props
  enableInfiniteScroll = false,
  hasNextPage = false,
  fetchNextPage,
  isFetchingNextPage = false,
  estimateRowSize = 50,
  // Auto-refresh props
  enableAutoRefresh = false,
  autoRefreshInterval = 60000,
  onRefresh,
  // Drag and drop props
  enableDragAndDrop = false,
  onDragEnd,
  dragHandleColumn,
  showHeader = true,
  tableClassName,
  rowClassName,
  cellClassName,
  cellClassNameWhenExpanded,
  disableDefaultRowBorders = false,
  disableDefaultCellBorders = false,
  rowClassNameWhenExpanded,
  expandedRowClassName,
  tableFrameClassName,
  trailingCardMarginClassName,
  expandableRowPresentation = 'default',
  singleCellExpandableWrapperClassName,
  singleCellLeadingContent,
  getRowStyle,
  enableRowSelection = false,
  rowSelection: rowSelectionProp,
  onRowSelectionChange: onRowSelectionChangeProp,
}: DataTableProps<T>) {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex,
    pageSize,
  });

  const [internalRowSelection, setInternalRowSelection] = useState<RowSelectionState>({});
  const rowSelection = rowSelectionProp ?? internalRowSelection;
  const onRowSelectionChange = onRowSelectionChangeProp ?? setInternalRowSelection;

  // Drag and drop sensors setup
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  // Handle drag end
  const handleDragEnd = useCallback(
    (event: DragEndEvent) => {
      if (onDragEnd) {
        onDragEnd(event);
      }
    },
    [onDragEnd]
  );

  // Sync internal pagination state when the controlled pageIndex prop changes
  // (covers both manualPagination and client-side cases where the parent resets the page).
  useEffect(() => {
    setPagination((prev) => ({
      ...prev,
      pageIndex: pageIndex || 0,
      pageSize: pageSize || 10,
    }));
  }, [pageIndex, pageSize]);

  const handlePaginationChange = useCallback(
    (updater: PaginationState | ((old: PaginationState) => PaginationState)) => {
      // Always advance internal state so the table actually changes page,
      // then also notify the external handler so callers can track the page.
      setPagination(updater);
      onPaginationChange?.(updater);
    },
    [onPaginationChange]
  );

  const handleSortingChange = useCallback(
    (updater: SortingState | ((old: SortingState) => SortingState)) => {
      if (onSortingChange) {
        onSortingChange(updater);
      } else {
        setSorting(updater);
      }
    },
    [onSortingChange]
  );

  const selectionColumn = useMemo<ColumnDef<T>>(
    () => ({
      id: DATA_TABLE_BATCH_ROW_SELECT_COLUMN_ID,
      header: ({ table: tableInstance }) => {
        let headerChecked: boolean | 'indeterminate';
        if (tableInstance.getIsAllRowsSelected()) {
          headerChecked = true;
        } else if (tableInstance.getIsSomeRowsSelected()) {
          headerChecked = 'indeterminate';
        } else {
          headerChecked = false;
        }
        return (
          <div
            className="flex w-full justify-center"
            onClick={(e) => e.stopPropagation()}
            role="presentation"
          >
            <TailwindCheckbox
              checked={headerChecked}
              onCheckedChange={(value) => tableInstance.toggleAllRowsSelected(value === true)}
              aria-label="Select all rows"
              data-test-id="data-table-select-all"
            />
          </div>
        );
      },
      cell: ({ row }) => (
        <div
          className="flex w-full justify-center"
          onClick={(e) => e.stopPropagation()}
          role="presentation"
        >
          <TailwindCheckbox
            checked={row.getIsSelected()}
            onCheckedChange={(value) => row.toggleSelected(value === true)}
            aria-label="Select row"
            data-test-id="data-table-select-row"
          />
        </div>
      ),
      enableSorting: false,
      enableResizing: false,
      size: 48,
      minSize: 48,
      maxSize: 48,
    }),
    []
  );

  const tableColumns = useMemo<ColumnDef<T>[]>(() => {
    const mapped = columns.map((col) => {
      const base: ColumnDef<T> = {
        id: col.id,
        header: col.header,
        cell: col.isDragHandle ? col.cell : withAutoCopy(col),
        enableSorting: col.sortable ?? enableSorting,
        ...(col.sortDescFirst !== undefined && { sortDescFirst: col.sortDescFirst }),
        enableResizing: col.resizable ?? enableColumnResizing,
        enableColumnFilter: col.enableFiltering ?? true,
        size: col.width,
        minSize: col.minWidth ?? 100,
        maxSize: col.maxWidth ?? 500,
      };
      if (col.accessorKey !== undefined) {
        return { ...base, accessorKey: col.accessorKey };
      }
      if (col.accessorFn !== undefined) {
        return { ...base, accessorFn: col.accessorFn };
      }
      return base;
    });
    if (!enableRowSelection || !getRowId) {
      return mapped;
    }
    return [selectionColumn, ...mapped];
  }, [columns, enableSorting, enableColumnResizing, enableRowSelection, getRowId, selectionColumn]);

  const handleColumnSizingChange = useCallback<OnChangeFn<ColumnSizingState>>(
    (updater) => {
      externalOnColumnSizingChange?.(updater);
    },
    [externalOnColumnSizingChange]
  );

  const table = useReactTable({
    data,
    columns: tableColumns,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: enablePagination ? getPaginationRowModel() : undefined,
    getFilteredRowModel: enableColumnFiltering ? getFilteredRowModel() : undefined,
    onSortingChange: handleSortingChange,
    onColumnFiltersChange: setColumnFilters,
    onPaginationChange: handlePaginationChange,
    enableColumnResizing,
    columnResizeMode,
    manualPagination,
    pageCount: manualPagination ? pageCount : undefined,
    manualSorting: true,
    enableSortingRemoval,
    ...(externalOnColumnSizingChange ? { onColumnSizingChange: handleColumnSizingChange } : {}),
    ...(enableRowSelection && getRowId
      ? {
          enableRowSelection: true,
          enableMultiRowSelection: true,
          onRowSelectionChange,
          getRowId: (originalRow: T) => getRowId(originalRow),
        }
      : {}),
    state: {
      sorting: externalSorting || sorting,
      columnFilters,
      pagination: enablePagination
        ? manualPagination
          ? { pageIndex, pageSize }
          : pagination
        : undefined,
      ...(enableRowSelection ? { rowSelection } : {}),
      ...(externalColumnSizing ? { columnSizing: externalColumnSizing } : {}),
    },
  });

  const bodyColumnSpan = table.getVisibleLeafColumns().length;

  const renderSortIcon = useCallback((isSorted: false | 'asc' | 'desc') => {
    const sortedClassName = 'h-4 w-4 shrink-0';
    const unsortedClassName = 'h-3 w-3 shrink-0';
    if (isSorted === 'asc') {
      return <ArrowUp className={sortedClassName} aria-hidden />;
    }
    if (isSorted === 'desc') {
      return <ArrowDown className={sortedClassName} aria-hidden />;
    }
    return <ArrowUpDown className={unsortedClassName} aria-hidden />;
  }, []);

  // Virtualization setup
  const tableContainerRef = useRef<HTMLDivElement>(null);
  const rows = table.getRowModel().rows;

  // Auto-refresh state
  const [isAtTop, setIsAtTop] = useState(true);

  // Disable virtualization when there are expanded rows to prevent unmounting
  const hasExpandedRows = expandedRows && expandedRows.size > 0;
  const shouldVirtualize = enableInfiniteScroll && !hasExpandedRows;

  const rowVirtualizer = useVirtualizer({
    count: hasNextPage ? rows.length + 1 : rows.length,
    getScrollElement: () => tableContainerRef.current,
    estimateSize: () => estimateRowSize,
    overscan: 5,
  });

  const virtualRows = shouldVirtualize ? rowVirtualizer.getVirtualItems() : EMPTY_VIRTUAL_ROWS;
  const totalSize = rowVirtualizer.getTotalSize();

  const paddingTop = shouldVirtualize && virtualRows.length > 0 ? virtualRows?.[0]?.start || 0 : 0;
  const paddingBottom =
    shouldVirtualize && virtualRows.length > 0
      ? totalSize - (virtualRows?.[virtualRows.length - 1]?.end || 0)
      : 0;

  // Reset scroll position when sorting or filters change
  useEffect(() => {
    if (tableContainerRef.current && (enableInfiniteScroll || stickyHeader)) {
      tableContainerRef.current.scrollTop = 0;
    }
  }, [sorting, externalSorting, columnFilters, enableInfiniteScroll, stickyHeader]);

  // Infinite scroll logic for virtualized mode
  useEffect(() => {
    if (!shouldVirtualize || !fetchNextPage || !hasNextPage) return;

    const lastItem = virtualRows[virtualRows.length - 1];

    if (!lastItem) return;

    // Trigger fetch when within 1 row of the end (buffer zone)
    if (lastItem.index >= rows.length - 1 && hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [shouldVirtualize, hasNextPage, fetchNextPage, isFetchingNextPage, virtualRows, rows.length]);

  // Infinite scroll logic for non-virtualized mode (when rows are expanded)
  useEffect(() => {
    if (shouldVirtualize || !enableInfiniteScroll || !fetchNextPage || !hasNextPage) return;

    const container = tableContainerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = container;
      const scrollPercentage = (scrollTop + clientHeight) / scrollHeight;

      // Trigger fetch when scrolled 80% down
      if (scrollPercentage > 0.8 && hasNextPage && !isFetchingNextPage) {
        fetchNextPage();
      }
    };

    container.addEventListener('scroll', handleScroll);
    return () => container.removeEventListener('scroll', handleScroll);
  }, [shouldVirtualize, enableInfiniteScroll, hasNextPage, fetchNextPage, isFetchingNextPage]);

  // Track scroll position to determine if user is at top
  useEffect(() => {
    if (!enableAutoRefresh) return;

    const container = tableContainerRef.current;
    if (!container) return;

    let throttleTimeout: NodeJS.Timeout | null = null;

    const handleScroll = () => {
      if (throttleTimeout) return;

      throttleTimeout = setTimeout(() => {
        const scrollTop = container.scrollTop;
        // Consider "at top" if scrolled less than 10px from top
        setIsAtTop(scrollTop < 10);
        throttleTimeout = null;
      }, 100); // Throttle to max 10 calls per second
    };

    container.addEventListener('scroll', handleScroll);

    return () => {
      container.removeEventListener('scroll', handleScroll);
      if (throttleTimeout) clearTimeout(throttleTimeout);
    };
  }, [enableAutoRefresh]);

  // Auto-refresh logic: refetch data every interval when user is at top
  useEffect(() => {
    // Only enable auto-refresh if callback is provided and user is at top
    if (!enableAutoRefresh || !onRefresh || !isAtTop) {
      return;
    }

    // Set up interval to refetch data
    const timerId = setInterval(() => {
      onRefresh();
    }, autoRefreshInterval);

    // Cleanup function clears the interval
    return () => {
      clearInterval(timerId);
    };
  }, [enableAutoRefresh, onRefresh, isAtTop, autoRefreshInterval]);

  // Get sortable IDs for drag and drop
  const sortableIds = useMemo(() => {
    if (!enableDragAndDrop || !getRowId) return [];
    return data.map((row) => getRowId(row));
  }, [enableDragAndDrop, data, getRowId]);

  const tableContent = (
    <div className={cn('w-full', enableInfiniteScroll && 'h-full flex flex-col', className)}>
      <div
        className={cn(
          'rounded-lg border border-[var(--color-border-border)] overflow-hidden',
          enableInfiniteScroll && 'flex-1 flex flex-col min-h-0',
          tableFrameClassName
        )}
      >
        <div
          ref={tableContainerRef}
          className={cn('relative overflow-auto', enableInfiniteScroll && 'flex-1')}
          style={{
            ...(enableInfiniteScroll || stickyHeader
              ? {
                  maxHeight: maxHeight || 'calc(100vh - 200px)',
                  height: enableInfiniteScroll ? '100%' : undefined,
                }
              : {}),
          }}
        >
          <table
            className={cn('w-full border-collapse text-small', color, tableClassName)}
            style={{
              width: '100%',
              tableLayout: 'auto',
            }}
          >
            {showHeader ? (
              <DataTableHeader
                headerGroups={table.getHeaderGroups()}
                color={color}
                headerTextColor={headerTextColor}
                sortIconColor={sortIconColor}
                stickyHeader={stickyHeader}
                enableColumnResizing={enableColumnResizing}
                enableColumnFiltering={enableColumnFiltering}
                onFilterChange={onFilterChange}
                data={data}
                renderSortIcon={renderSortIcon}
                headerBackgroundColor={headerBackgroundColor}
              />
            ) : null}
            <DataTableBody
              rows={rows}
              bodyColumnSpan={bodyColumnSpan}
              enableInfiniteScroll={shouldVirtualize}
              virtualRows={virtualRows}
              rowVirtualizer={rowVirtualizer}
              paddingTop={paddingTop}
              paddingBottom={paddingBottom}
              hasNextPage={hasNextPage}
              isFetchingNextPage={isFetchingNextPage}
              loading={loading}
              emptyStateMessage={emptyStateMessage}
              hoverColor={hoverColor}
              highlightedRowId={highlightedRowId}
              highlightedRowColor={highlightedRowColor}
              expandedRows={expandedRows}
              getRowId={getRowId}
              renderExpandedContent={renderExpandedContent}
              expandedContentPadding={expandedContentPadding}
              expandedContentBackground={expandedContentBackground}
              onRowClick={onRowClick}
              enableDragAndDrop={enableDragAndDrop}
              dragHandleColumn={dragHandleColumn}
              rowClassName={rowClassName}
              rowClassNameWhenExpanded={rowClassNameWhenExpanded}
              expandedRowClassName={expandedRowClassName}
              cellClassName={cellClassName}
              cellClassNameWhenExpanded={cellClassNameWhenExpanded}
              disableDefaultRowBorders={disableDefaultRowBorders}
              disableDefaultCellBorders={disableDefaultCellBorders}
              trailingCardMarginClassName={trailingCardMarginClassName}
              expandableRowPresentation={expandableRowPresentation}
              singleCellExpandableWrapperClassName={singleCellExpandableWrapperClassName}
              singleCellLeadingContent={singleCellLeadingContent}
              getRowStyle={getRowStyle}
            />
          </table>
        </div>
      </div>
      {enablePagination && (
        <div className="flex justify-center py-4">
          <TailwindPagination
            currentPage={table.getState().pagination.pageIndex + 1}
            totalPages={table.getPageCount()}
            onPageChange={(page) => table.setPageIndex(page - 1)}
            siblingCount={1}
            showPreviousNext={true}
            activeColor={paginationActiveColor}
          />
        </div>
      )}
    </div>
  );

  // Wrap with DndContext if drag and drop is enabled
  if (enableDragAndDrop && getRowId) {
    return (
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={sortableIds} strategy={verticalListSortingStrategy}>
          {tableContent}
        </SortableContext>
      </DndContext>
    );
  }

  return tableContent;
}
