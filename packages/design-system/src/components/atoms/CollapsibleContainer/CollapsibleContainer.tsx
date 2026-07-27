/**
 * @fileoverview CollapsibleContainer — animates panel height with CSS grid (0fr → 1fr).
 *
 * @notice This file was written manually and refactored using GAI
 *
 * @author Timir Hazarika<timir@ciroos.ai>
 *
 * Copyright (c) 2026 Ciroos, Inc. All rights reserved.
 */

import React, { useEffect, useState } from 'react';
import { useEventBoundary } from '@/hooks/useEventBoundary';
import { cn } from '@/lib/utils';

/** Keep in sync with DataTable virtualizer collapse height hold. */
export const COLLAPSIBLE_TRANSITION_MS = 300;
const DEFAULT_DURATION_MS = COLLAPSIBLE_TRANSITION_MS;

export interface CollapsibleContainerProps {
  open: boolean;
  className?: string;
  innerClassName?: string;
  children: React.ReactNode;
  durationMs?: number;
  /** When true, clicks inside the panel do not bubble (e.g. inside clickable table rows). */
  stopPropagationOnClick?: boolean;
}

/**
 * Animates panel height with CSS grid (0fr → 1fr).
 * Close waits one frame at 1fr before animating to 0fr to avoid end-of-collapse pixel snap.
 */
export function CollapsibleContainer({
  open,
  className,
  innerClassName,
  children,
  durationMs = DEFAULT_DURATION_MS,
  stopPropagationOnClick = false,
}: Readonly<CollapsibleContainerProps>) {
  const [keepMounted, setKeepMounted] = useState(false);
  const [gridExpanded, setGridExpanded] = useState(open);
  const [prevOpen, setPrevOpen] = useState(open);
  const eventBoundaryProps = useEventBoundary<HTMLDivElement>(stopPropagationOnClick);

  if (open !== prevOpen) {
    setPrevOpen(open);
    setKeepMounted(!open);
    if (open) {
      setGridExpanded(false);
    }
  }

  const mounted = open || keepMounted;

  useEffect(() => {
    if (open && !gridExpanded) {
      const frame = requestAnimationFrame(() => {
        requestAnimationFrame(() => setGridExpanded(true));
      });
      return () => cancelAnimationFrame(frame);
    }
  }, [open, gridExpanded]);

  useEffect(() => {
    if (!open && keepMounted) {
      const frame = requestAnimationFrame(() => {
        requestAnimationFrame(() => setGridExpanded(false));
      });
      const timeout = window.setTimeout(() => setKeepMounted(false), durationMs);
      return () => {
        cancelAnimationFrame(frame);
        clearTimeout(timeout);
      };
    }
  }, [open, keepMounted, durationMs]);

  if (!mounted) {
    return null;
  }

  return (
    <div
      className={cn(
        'grid transition-[grid-template-rows] ease-out',
        gridExpanded ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
        className
      )}
      style={{ transitionDuration: `${durationMs}ms` }}
    >
      <div className="min-h-0 overflow-hidden" {...eventBoundaryProps}>
        <div className={innerClassName}>{children}</div>
      </div>
    </div>
  );
}
