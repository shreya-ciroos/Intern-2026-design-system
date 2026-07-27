/**
 * @fileoverview Summary line + compact item chips with optional expand for long selections.
 *
 * @author Timir Hazarika<timir@ciroos.ai>
 *
 * Copyright (c) 2026 Ciroos, Inc. All rights reserved.
 */

import React, { useId, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Text } from '../../atoms/Text';
import { TailwindButton } from '../../atoms/TailwindButton/TailwindButton';
import { CollapsibleContainer } from '../../atoms/CollapsibleContainer';
import { cn } from '@/lib/utils';

export interface ExpandableSelectionItem {
  id: string;
  label: string;
}

export interface ExpandableSelectionSummaryProps {
  summary?: string;
  items: ExpandableSelectionItem[];
  previewLimit?: number;
  /** Extra classes for the expanded scrollable list (e.g. max-height). */
  listClassName?: string;
  renderItem?: (item: ExpandableSelectionItem) => React.ReactNode;
  expanded?: boolean;
  onExpandedChange?: (expanded: boolean) => void;
  title?: string;
  'data-test-id'?: string;
}

export const ExpandableSelectionSummary: React.FC<ExpandableSelectionSummaryProps> = ({
  summary,
  items,
  previewLimit = 3,
  listClassName = 'max-h-[min(240px,35vh)]',
  renderItem,
  expanded: expandedProp,
  onExpandedChange,
  title = 'Selected',
  'data-test-id': dataTestId,
}) => {
  const listId = useId();
  const [expandedInternal, setExpandedInternal] = useState(false);
  const isControlled = expandedProp !== undefined;
  const expanded = isControlled ? expandedProp : expandedInternal;
  const setExpanded = (next: boolean) => {
    if (!isControlled) {
      setExpandedInternal(next);
    }
    onExpandedChange?.(next);
  };

  const hiddenCount = Math.max(0, items.length - previewLimit);
  const previewItems = items.slice(0, previewLimit);
  const canExpand = items.length > previewLimit;

  const renderChip = (item: ExpandableSelectionItem) => {
    if (renderItem) {
      return <React.Fragment key={item.id}>{renderItem(item)}</React.Fragment>;
    }
    return (
      <span
        key={item.id}
        className="inline-flex items-center rounded-sm border border-[var(--color-border-border)] bg-[var(--color-card-card-3)] px-xs py-xxxs"
      >
        <Text variant="micro" weight="medium">
          {item.label}
        </Text>
      </span>
    );
  };

  return (
    <div
      className="flex flex-col gap-sm rounded-md border border-[var(--color-border-border)] bg-[var(--color-card-card-2)] p-sm"
      data-test-id={dataTestId}
    >
      <div className="flex flex-wrap items-center justify-between gap-xs">
        <Text variant="small" weight="medium" color="primary">
          {title} ({items.length})
        </Text>
        {summary ? (
          <Text variant="micro" color="secondary" className="min-w-0 flex-1 text-right">
            {summary}
          </Text>
        ) : null}
      </div>
      <div className="flex flex-wrap items-center gap-xs">
        {!expanded ? previewItems.map(renderChip) : null}
        {canExpand ? (
          <TailwindButton
            type="button"
            variant="ghost"
            size="sm"
            className={cn(
              'h-auto px-xs py-xxxs',
              expanded ? undefined : 'text-[var(--color-accent-primary)]'
            )}
            onClick={() => setExpanded(!expanded)}
            aria-expanded={expanded}
            aria-controls={listId}
            data-test-id={
              dataTestId ? `${dataTestId}-${expanded ? 'collapse' : 'expand'}` : undefined
            }
          >
            {expanded ? (
              <Text variant="micro" weight="medium" color="secondary">
                Show less
              </Text>
            ) : (
              <>
                <Text
                  variant="micro"
                  weight="medium"
                  className="text-[var(--color-accent-primary)]"
                >
                  +{hiddenCount} more
                </Text>
                <ChevronDown className="h-3 w-3 text-[var(--color-accent-primary)]" aria-hidden />
              </>
            )}
          </TailwindButton>
        ) : null}
      </div>
      <CollapsibleContainer
        open={expanded && canExpand}
        innerClassName={cn('pt-xs', listClassName, 'overflow-y-auto')}
      >
        <div id={listId} className="flex flex-col gap-xs">
          {items.map((item) => (
            <div key={item.id} className="min-w-0">
              {renderChip(item)}
            </div>
          ))}
        </div>
      </CollapsibleContainer>
    </div>
  );
};
