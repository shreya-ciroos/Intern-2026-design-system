/**
 * @fileoverview Hook that stops React synthetic events from bubbling past a boundary (e.g. clickable table rows).
 *
 * @notice This file was written manually and refactored using GAI
 *
 * @author Timir Hazarika<timir@ciroos.ai>
 *
 * Copyright (c) 2026 Ciroos, Inc. All rights reserved.
 */

import { useMemo, type MouseEvent } from 'react';

const DEFAULT_EVENT_TYPES: (keyof HTMLElementEventMap)[] = ['click'];

export interface EventBoundaryProps<E extends HTMLElement = HTMLDivElement> {
  onClick?: (event: MouseEvent<E>) => void;
}

/**
 * Returns optional React handlers so events do not reach parent React listeners
 * (e.g. DataTable row onClick) while internal controls still receive their own handlers.
 */
export function useEventBoundary<E extends HTMLElement = HTMLDivElement>(
  enabled: boolean,
  eventTypes: (keyof HTMLElementEventMap)[] = DEFAULT_EVENT_TYPES
): EventBoundaryProps<E> {
  const eventTypesKey = JSON.stringify(eventTypes);

  const onClick = useMemo(() => {
    if (!enabled || !eventTypes.includes('click')) {
      return undefined;
    }
    return (event: MouseEvent<E>) => {
      event.stopPropagation();
    };
  }, [enabled, eventTypesKey]);

  return { onClick };
}
