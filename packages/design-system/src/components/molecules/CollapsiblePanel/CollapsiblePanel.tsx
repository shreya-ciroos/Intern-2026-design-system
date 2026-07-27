/**
 * @fileoverview Collapsible panel shell, provides header and animated body.
 *
 * @notice This file was written manually and refactored using GAI
 *
 * @author Timir Hazarika<timir@ciroos.ai>
 *
 * Copyright (c) 2026 Ciroos, Inc. All rights reserved.
 */

import React, { useId, useState } from 'react';
import { ChartPie, ChevronRight } from 'lucide-react';
import { Text } from '../../atoms/Text';
import { CollapsibleContainer } from '../../atoms/CollapsibleContainer';
import { cn } from '@/lib/utils';

const PANEL_ITEM_CLASS = 'relative rounded-[var(--radius-lg)] border-0 bg-[var(--color-card-card)]';
const PANEL_HEADER_CLASS = 'flex w-full items-center justify-between gap-sm py-xs px-md';
/** min-h-7 matches WidgetManager trigger so headers with/without actions share height. */
const PANEL_TRIGGER_CLASS =
  'flex min-h-7 min-w-0 flex-1 cursor-pointer items-center justify-between gap-sm border-0 bg-transparent p-0 text-left font-medium transition-all outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-border-focus)]';
const PANEL_CONTENT_CLASS = cn(
  'px-md pb-sm pt-xs',
  'max-lg:bg-[var(--color-card-card)]',
  'max-lg:border max-lg:border-[var(--color-card-card)]',
  'max-lg:rounded-b-[var(--radius-lg)]',
  'max-lg:p-sm'
);

export interface CollapsiblePanelProps {
  title: string;
  children: React.ReactNode;
  /** Controlled open state. When omitted, uses defaultOpen / internal state. */
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Leading header icon. Defaults to ChartPie. */
  icon?: React.ReactNode;
  /** Trailing header slot (outside the toggle), e.g. a widget manager. */
  headerActions?: React.ReactNode;
  className?: string;
  contentClassName?: string;
  'data-test-id'?: string;
}

export function CollapsiblePanel({
  title,
  children,
  open: openProp,
  defaultOpen = true,
  onOpenChange,
  icon,
  headerActions,
  className,
  contentClassName,
  'data-test-id': dataTestId = 'collapsible-panel',
}: Readonly<CollapsiblePanelProps>): React.ReactElement {
  const contentId = useId();
  const isControlled = openProp !== undefined;
  const [openInternal, setOpenInternal] = useState(defaultOpen);
  const open = isControlled ? openProp : openInternal;

  const handleToggle = () => {
    const next = !open;
    if (!isControlled) {
      setOpenInternal(next);
    }
    onOpenChange?.(next);
  };

  const leadingIcon = icon ?? (
    <ChartPie className="size-3.5 shrink-0 text-[var(--color-text-primary)]" aria-hidden />
  );

  const chevronClassName = cn(
    'h-md w-md shrink-0 text-[var(--color-text-primary)] transition-transform duration-200',
    open && 'rotate-90'
  );

  return (
    <section className={cn(PANEL_ITEM_CLASS, className)} data-test-id={dataTestId}>
      <div className={PANEL_HEADER_CLASS}>
        <button
          type="button"
          className={PANEL_TRIGGER_CLASS}
          aria-expanded={open}
          aria-controls={contentId}
          onClick={handleToggle}
          data-test-id={`${dataTestId}-trigger`}
        >
          <div className="flex min-w-0 items-center gap-sm">
            {leadingIcon}
            <Text variant="small" weight="medium">
              {title}
            </Text>
          </div>
          <ChevronRight className={chevronClassName} aria-hidden />
        </button>
        {headerActions ? <div className="shrink-0">{headerActions}</div> : null}
      </div>
      <div
        className="-mx-md h-px shrink-0 bg-[var(--color-border-border)] opacity-60 max-lg:hidden"
        aria-hidden
      />
      <CollapsibleContainer open={open}>
        <div id={contentId} className={cn(PANEL_CONTENT_CLASS, contentClassName)}>
          {children}
        </div>
      </CollapsibleContainer>
    </section>
  );
}
