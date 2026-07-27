import React, { useCallback } from 'react';
import { flexRender, Row } from '@tanstack/react-table';
import { Virtualizer, VirtualItem } from '@tanstack/react-virtual';
import { cn } from '@/lib/utils';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

/** Inner wrapper around cell content (default alignment; checkbox columns center in their own markup). */
const DATA_TABLE_CELL_INNER_CLASS = 'flex w-full items-center overflow-hidden';

interface SingleCellExpandableRowProps<T> {
  row: Row<T>;
  /** Stable id for `data-row-id` / diagnostics (from {@link DataTableBodyProps.getRowId}). */
  rowId: string;
  isExpanded: boolean;
  isHighlighted: boolean;
  virtualIndex?: number;
  measureRef?: (node: Element | null) => void;
  trStyle?: React.CSSProperties;
  onRowClick?: (row: T) => void;
  renderExpandedContent: (row: T) => React.ReactNode;
  expandedContentPadding: string;
  expandedContentBackground: string;
  singleCellExpandableWrapperClassName?: string;
  rowClassName?: string;
  rowClassNameWhenExpanded?: string;
  cellClassName?: string;
  cellClassNameWhenExpanded?: string;
  disableDefaultRowBorders?: boolean;
  disableDefaultCellBorders?: boolean;
  hoverColor: string;
  highlightedRowColor: string;
  trailingCardMarginClassName?: string;
  singleCellLeadingContent?: (row: T) => React.ReactNode;
}

function SingleCellExpandableRow<T>({
  row,
  rowId,
  isExpanded,
  isHighlighted,
  virtualIndex,
  measureRef,
  trStyle,
  onRowClick,
  renderExpandedContent,
  expandedContentPadding,
  expandedContentBackground,
  singleCellExpandableWrapperClassName,
  rowClassName,
  rowClassNameWhenExpanded,
  cellClassName,
  cellClassNameWhenExpanded,
  disableDefaultRowBorders = false,
  disableDefaultCellBorders = false,
  hoverColor,
  highlightedRowColor,
  trailingCardMarginClassName,
  singleCellLeadingContent,
}: SingleCellExpandableRowProps<T>) {
  const cells = row.getVisibleCells();
  const colSpan = cells.length;
  const leading = singleCellLeadingContent?.(row.original);

  const mainAndDetail = (
    <>
      <div className={cn(isExpanded && 'border-b-0 [&_.table-cell]:border-b-0')}>
        <div className="table w-full table-fixed">
          <div className="table-row">
            {cells.map((cell, cellIndex) => (
              <div
                key={cell.id}
                className={cn(
                  'table-cell p-custom12 align-middle text-[var(--color-text-primary)]',
                  !disableDefaultCellBorders &&
                    cellIndex < cells.length - 1 &&
                    'border-r border-[var(--color-border-border)]',
                  cellClassName,
                  isExpanded && cellClassNameWhenExpanded
                )}
                style={{
                  width: cell.column.getSize() - 10,
                  minWidth: cell.column.columnDef.minSize || 100,
                  maxWidth: `${cell.column.getSize()}px`,
                }}
              >
                <div className={DATA_TABLE_CELL_INNER_CLASS}>
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {isExpanded ? (
        <div
          className={cn(
            expandedContentPadding,
            expandedContentBackground,
            'text-[var(--color-text-primary)] text-title2'
          )}
          onClick={(e) => e.stopPropagation()}
        >
          {renderExpandedContent(row.original)}
        </div>
      ) : null}
    </>
  );

  let cardInner: React.ReactNode;
  if (leading) {
    cardInner = (
      <>
        <div className="flex shrink-0 flex-col self-stretch pl-custom12 pt-custom12 pb-custom12">
          <div className="flex min-h-0 flex-1 flex-col">{leading}</div>
        </div>
        <div className="flex min-h-0 min-w-0 flex-1 flex-col">{mainAndDetail}</div>
      </>
    );
  } else {
    cardInner = mainAndDetail;
  }

  return (
    <tr
      data-row-id={rowId}
      ref={(node) => {
        measureRef?.(node);
      }}
      data-index={virtualIndex}
      style={trStyle}
      className={cn(
        'group transition-colors',
        !disableDefaultRowBorders && 'border-b border-[var(--color-border-border)]',
        isHighlighted ? `bg-[${highlightedRowColor}]` : `hover:bg-[${hoverColor}]`,
        onRowClick && 'cursor-pointer',
        rowClassName,
        isExpanded && rowClassNameWhenExpanded
      )}
      onClick={() => onRowClick?.(row.original)}
    >
      <td colSpan={colSpan} className={cn('p-0 align-top', trailingCardMarginClassName)}>
        <div
          className={cn(
            singleCellExpandableWrapperClassName,
            leading && 'flex min-h-0 flex-row items-stretch gap-xs'
          )}
        >
          {cardInner}
        </div>
      </td>
    </tr>
  );
}

interface DataTableBodyProps<T> {
  rows: Row<T>[];
  /** Visible column count (matches `<th>` count, including optional selection column). */
  bodyColumnSpan: number;
  enableInfiniteScroll: boolean;
  virtualRows?: VirtualItem[];
  rowVirtualizer?: Virtualizer<HTMLDivElement, Element>;
  paddingTop?: number;
  paddingBottom?: number;
  hasNextPage?: boolean;
  isFetchingNextPage?: boolean;
  loading?: boolean;
  emptyStateMessage: string;
  hoverColor: string;
  highlightedRowId?: string | null;
  highlightedRowColor: string;
  expandedRows?: Set<string>;
  /** Stable id per row; rendered as `data-row-id` on `<tr>` for tests and selection (identity, not timing). */
  getRowId?: (row: T) => string;
  renderExpandedContent?: (row: T) => React.ReactNode;
  expandedContentPadding: string;
  expandedContentBackground: string;
  onRowClick?: (row: T) => void;
  enableDragAndDrop?: boolean;
  dragHandleColumn?: string;
  rowClassName?: string;
  cellClassName?: string;
  cellClassNameWhenExpanded?: string;
  disableDefaultRowBorders?: boolean;
  disableDefaultCellBorders?: boolean;
  rowClassNameWhenExpanded?: string;
  expandedRowClassName?: string;
  trailingCardMarginClassName?: string;
  expandableRowPresentation?: 'default' | 'single-cell';
  singleCellExpandableWrapperClassName?: string;
  singleCellLeadingContent?: (row: T) => React.ReactNode;
  getRowStyle?: (row: T) => React.CSSProperties;
}

export function DataTableBody<T>({
  rows,
  bodyColumnSpan,
  enableInfiniteScroll,
  virtualRows,
  rowVirtualizer,
  paddingTop = 0,
  paddingBottom = 0,
  hasNextPage,
  isFetchingNextPage,
  loading,
  emptyStateMessage,
  hoverColor,
  highlightedRowId,
  highlightedRowColor,
  expandedRows,
  getRowId,
  renderExpandedContent,
  expandedContentPadding,
  expandedContentBackground,
  onRowClick,
  enableDragAndDrop = false,
  dragHandleColumn,
  rowClassName,
  cellClassName,
  cellClassNameWhenExpanded,
  disableDefaultRowBorders = false,
  disableDefaultCellBorders = false,
  rowClassNameWhenExpanded,
  expandedRowClassName,
  trailingCardMarginClassName,
  expandableRowPresentation = 'default',
  singleCellExpandableWrapperClassName,
  singleCellLeadingContent,
  getRowStyle,
}: DataTableBodyProps<T>) {
  const useSingleCellExpandable =
    expandableRowPresentation === 'single-cell' &&
    Boolean(renderExpandedContent) &&
    !enableDragAndDrop;

  // Sortable Row Component
  const SortableRow: React.FC<{
    row: Row<T>;
    rowIndex: number;
    virtualIndex?: number;
    measureRef?: (node: Element | null) => void;
  }> = ({ row, rowIndex, virtualIndex, measureRef }) => {
    const rowId = getRowId ? getRowId(row.original) : String(rowIndex);
    const isExpanded = expandedRows?.has(rowId);
    const isHighlighted =
      highlightedRowId && getRowId && getRowId(row.original) === highlightedRowId;

    // Use sortable hook if drag and drop is enabled
    const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
      id: rowId,
      disabled: !enableDragAndDrop,
    });

    const style = {
      ...(enableDragAndDrop
        ? {
            transform: CSS.Transform.toString(transform),
            transition,
            opacity: isDragging ? 0.5 : 1,
          }
        : {}),
      ...getRowStyle?.(row.original),
    };

    return (
      <React.Fragment key={row.id}>
        <tr
          data-row-id={rowId}
          ref={(node) => {
            if (enableDragAndDrop) setNodeRef(node);
            measureRef?.(node);
          }}
          data-index={virtualIndex}
          style={style}
          className={cn(
            'group transition-colors',
            !disableDefaultRowBorders && 'border-b border-[var(--color-border-border)]',
            isHighlighted ? `bg-[${highlightedRowColor}]` : `hover:bg-[${hoverColor}]`,
            onRowClick && 'cursor-pointer',
            rowClassName,
            isExpanded && rowClassNameWhenExpanded
          )}
          onClick={() => onRowClick?.(row.original)}
        >
          {row.getVisibleCells().map((cell, cellIndex) => {
            const isDragHandleCell =
              enableDragAndDrop && dragHandleColumn && cell.column.id === dragHandleColumn;

            const isSelectionCell = cell.column.id === 'select';

            return (
              <td
                key={cell.id}
                {...(isDragHandleCell ? { ...attributes, ...listeners } : {})}
                className={cn(
                  'p-custom12 align-middle text-[var(--color-text-primary)]',
                  !disableDefaultCellBorders &&
                    cellIndex < row.getVisibleCells().length - 1 &&
                    'border-r border-[var(--color-border-border)]',
                  isDragHandleCell && 'cursor-grab active:cursor-grabbing',
                  trailingCardMarginClassName && !isExpanded && trailingCardMarginClassName,
                  cellClassName,
                  isExpanded && cellClassNameWhenExpanded
                )}
                style={{
                  width: cell.column.getSize() - 10,
                  minWidth: cell.column.columnDef.minSize || 100,
                  maxWidth: `${cell.column.getSize()}px`,
                }}
                onClick={isSelectionCell ? (e) => e.stopPropagation() : undefined}
              >
                <div className={DATA_TABLE_CELL_INNER_CLASS}>
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </div>
              </td>
            );
          })}
        </tr>
        {isExpanded && renderExpandedContent && (
          <tr
            className={cn(
              'relative z-10',
              expandedRowClassName ?? 'border-b border-[var(--color-border-border)]'
            )}
          >
            <td
              colSpan={bodyColumnSpan}
              className={cn(
                expandedContentPadding,
                expandedContentBackground,
                'text-[var(--color-text-primary)] text-title2',
                trailingCardMarginClassName && trailingCardMarginClassName
              )}
            >
              {renderExpandedContent(row.original)}
            </td>
          </tr>
        )}
      </React.Fragment>
    );
  };

  const renderRow = (row: Row<T>, rowIndex: number) => {
    // Use SortableRow if drag and drop is enabled, otherwise render regular row
    if (enableDragAndDrop) {
      return <SortableRow key={row.id} row={row} rowIndex={rowIndex} />;
    }

    // Regular non-sortable row
    const rowId = getRowId ? getRowId(row.original) : String(rowIndex);
    const isExpanded = expandedRows?.has(rowId) ?? false;
    const isHighlighted =
      highlightedRowId && getRowId && getRowId(row.original) === highlightedRowId;

    if (useSingleCellExpandable && renderExpandedContent) {
      return (
        <SingleCellExpandableRow<T>
          key={row.id}
          row={row}
          rowId={rowId}
          isExpanded={isExpanded}
          isHighlighted={Boolean(isHighlighted)}
          onRowClick={onRowClick}
          renderExpandedContent={renderExpandedContent}
          expandedContentPadding={expandedContentPadding}
          expandedContentBackground={expandedContentBackground}
          singleCellExpandableWrapperClassName={singleCellExpandableWrapperClassName}
          rowClassName={rowClassName}
          rowClassNameWhenExpanded={rowClassNameWhenExpanded}
          cellClassName={cellClassName}
          cellClassNameWhenExpanded={cellClassNameWhenExpanded}
          disableDefaultRowBorders={disableDefaultRowBorders}
          disableDefaultCellBorders={disableDefaultCellBorders}
          hoverColor={hoverColor}
          highlightedRowColor={highlightedRowColor}
          trailingCardMarginClassName={trailingCardMarginClassName}
          singleCellLeadingContent={singleCellLeadingContent}
        />
      );
    }

    return (
      <React.Fragment key={row.id}>
        <tr
          data-row-id={rowId}
          style={getRowStyle?.(row.original)}
          className={cn(
            'group transition-colors',
            !disableDefaultRowBorders && 'border-b border-[var(--color-border-border)]',
            isHighlighted ? `bg-[${highlightedRowColor}]` : `hover:bg-[${hoverColor}]`,
            onRowClick && 'cursor-pointer',
            rowClassName,
            isExpanded && rowClassNameWhenExpanded
          )}
          onClick={() => onRowClick?.(row.original)}
        >
          {row.getVisibleCells().map((cell, cellIndex) => (
            <td
              key={cell.id}
              className={cn(
                'p-custom12 align-middle text-[var(--color-text-primary)]',
                !disableDefaultCellBorders &&
                  cellIndex < row.getVisibleCells().length - 1 &&
                  'border-r border-[var(--color-border-border)]',
                trailingCardMarginClassName && !isExpanded && trailingCardMarginClassName,
                cellClassName,
                isExpanded && cellClassNameWhenExpanded
              )}
              style={{
                width: cell.column.getSize() - 10,
                minWidth: cell.column.columnDef.minSize || 100,
                maxWidth: `${cell.column.getSize()}px`,
              }}
              onClick={cell.column.id === 'select' ? (e) => e.stopPropagation() : undefined}
            >
              <div className={DATA_TABLE_CELL_INNER_CLASS}>
                {flexRender(cell.column.columnDef.cell, cell.getContext())}
              </div>
            </td>
          ))}
        </tr>
        {isExpanded && renderExpandedContent && (
          <tr
            className={cn(
              'relative z-10',
              expandedRowClassName ?? 'border-b border-[var(--color-border-border)]'
            )}
          >
            <td
              colSpan={bodyColumnSpan}
              className={cn(
                expandedContentPadding,
                expandedContentBackground,
                'text-[var(--color-text-primary)] text-title2',
                trailingCardMarginClassName && trailingCardMarginClassName
              )}
            >
              {renderExpandedContent(row.original)}
            </td>
          </tr>
        )}
      </React.Fragment>
    );
  };

  const measureElement = useCallback(
    (node: Element | null) => {
      if (node) rowVirtualizer?.measureElement(node);
    },
    [rowVirtualizer]
  );

  return (
    <tbody>
      {!enableInfiniteScroll ? (
        <>
          {rows?.length ? (
            rows.map((row, rowIndex) => {
              return renderRow(row, rowIndex);
            })
          ) : (
            <tr>
              <td
                colSpan={bodyColumnSpan}
                className="h-24 px-4 text-center text-[var(--color-text-primary)]"
              >
                {emptyStateMessage}
              </td>
            </tr>
          )}
          {(loading || (hasNextPage && isFetchingNextPage)) && (
            <tr>
              <td
                colSpan={bodyColumnSpan}
                className="h-12 px-4 text-center text-[var(--color-text-primary)]"
              >
                Loading more...
              </td>
            </tr>
          )}
        </>
      ) : (
        <>
          {paddingTop > 0 && (
            <tr>
              <td style={{ height: `${paddingTop}px` }} />
            </tr>
          )}
          {virtualRows?.map((virtualRow) => {
            const isLoaderRow = virtualRow.index > rows.length - 1;

            if (isLoaderRow) {
              return hasNextPage && isFetchingNextPage ? (
                <tr key={'loader'}>
                  <td
                    colSpan={bodyColumnSpan}
                    className="h-12 px-4 text-center text-[var(--color-text-primary)]"
                  >
                    Loading more...
                  </td>
                </tr>
              ) : null;
            }

            const row = rows[virtualRow.index];
            if (enableDragAndDrop) {
              return (
                <SortableRow
                  key={row.id}
                  row={row}
                  rowIndex={virtualRow.index}
                  virtualIndex={virtualRow.index}
                  measureRef={measureElement}
                />
              );
            }

            const vRowId = getRowId ? getRowId(row.original) : String(virtualRow.index);
            const vIsExpanded = expandedRows?.has(vRowId) ?? false;
            const vIsHighlighted =
              highlightedRowId && getRowId && getRowId(row.original) === highlightedRowId;

            if (useSingleCellExpandable && renderExpandedContent) {
              return (
                <SingleCellExpandableRow<T>
                  key={row.id}
                  row={row}
                  rowId={vRowId}
                  isExpanded={vIsExpanded}
                  isHighlighted={Boolean(vIsHighlighted)}
                  virtualIndex={virtualRow.index}
                  measureRef={measureElement}
                  onRowClick={onRowClick}
                  renderExpandedContent={renderExpandedContent}
                  expandedContentPadding={expandedContentPadding}
                  expandedContentBackground={expandedContentBackground}
                  singleCellExpandableWrapperClassName={singleCellExpandableWrapperClassName}
                  rowClassName={rowClassName}
                  rowClassNameWhenExpanded={rowClassNameWhenExpanded}
                  cellClassName={cellClassName}
                  cellClassNameWhenExpanded={cellClassNameWhenExpanded}
                  disableDefaultRowBorders={disableDefaultRowBorders}
                  disableDefaultCellBorders={disableDefaultCellBorders}
                  hoverColor={hoverColor}
                  highlightedRowColor={highlightedRowColor}
                  trailingCardMarginClassName={trailingCardMarginClassName}
                  singleCellLeadingContent={singleCellLeadingContent}
                />
              );
            }

            return (
              <React.Fragment key={row.id}>
                <tr
                  data-row-id={vRowId}
                  data-index={virtualRow.index}
                  ref={measureElement}
                  style={getRowStyle?.(row.original)}
                  className={cn(
                    'group transition-colors',
                    !disableDefaultRowBorders && 'border-b border-[var(--color-border-border)]',
                    vIsHighlighted ? `bg-[${highlightedRowColor}]` : `hover:bg-[${hoverColor}]`,
                    onRowClick && 'cursor-pointer',
                    rowClassName,
                    vIsExpanded && rowClassNameWhenExpanded
                  )}
                  onClick={() => onRowClick?.(row.original)}
                >
                  {row.getVisibleCells().map((cell, cellIndex) => (
                    <td
                      key={cell.id}
                      className={cn(
                        'p-custom12 align-middle text-[var(--color-text-primary)]',
                        !disableDefaultCellBorders &&
                          cellIndex < row.getVisibleCells().length - 1 &&
                          'border-r border-[var(--color-border-border)]',
                        trailingCardMarginClassName && !vIsExpanded && trailingCardMarginClassName,
                        cellClassName,
                        vIsExpanded && cellClassNameWhenExpanded
                      )}
                      style={{
                        width: cell.column.getSize() - 10,
                        minWidth: cell.column.columnDef.minSize || 100,
                        maxWidth: `${cell.column.getSize()}px`,
                      }}
                    >
                      <div className={DATA_TABLE_CELL_INNER_CLASS}>
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </div>
                    </td>
                  ))}
                </tr>
                {vIsExpanded && renderExpandedContent && (
                  <tr
                    className={cn(
                      'relative z-10',
                      expandedRowClassName ?? 'border-b border-[var(--color-border-border)]'
                    )}
                  >
                    <td
                      colSpan={bodyColumnSpan}
                      className={cn(
                        expandedContentPadding,
                        expandedContentBackground,
                        'text-[var(--color-text-primary)] text-title2',
                        trailingCardMarginClassName && trailingCardMarginClassName
                      )}
                    >
                      {renderExpandedContent(row.original)}
                    </td>
                  </tr>
                )}
              </React.Fragment>
            );
          })}
          {paddingBottom > 0 && (
            <tr>
              <td style={{ height: `${paddingBottom}px` }} />
            </tr>
          )}
          {rows.length === 0 && (
            <tr>
              <td
                colSpan={bodyColumnSpan}
                className="h-24 px-4 text-center text-[var(--color-text-primary)]"
              >
                {emptyStateMessage}
              </td>
            </tr>
          )}
        </>
      )}
    </tbody>
  );
}
