/**
 * @fileoverview Row of tone-styled chips showing labeled status counts (IOC header strip).
 *
 * @notice This file was written manually and refactored using GAI
 *
 * @author Timir Hazarika<timir@ciroos.ai>
 *
 * Copyright (c) 2026 Ciroos, Inc. All rights reserved.
 */

import React from 'react';
import { TailwindChip } from '@/components/atoms/TailwindChip/TailwindChip';
import { Text } from '@/components/atoms/Text/Text';
import { cn } from '@/lib/utils';

export type StatusCountPillTone = 'queued' | 'warning' | 'success' | 'neutral';

export interface StatusCountPillItem {
  id: string;
  label: string;
  count: number;
  tone: StatusCountPillTone;
}

export interface StatusCountPillsProps {
  items: StatusCountPillItem[];
  className?: string;
  dataTestId?: string;
  /** When set, pills are focusable and activate on click / Enter / Space. */
  onItemClick?: (item: StatusCountPillItem) => void;
}

const toneClasses: Record<StatusCountPillTone, string> = {
  queued:
    '!bg-[var(--color-other-queued)]/10 !text-[var(--color-other-queued)] !border-[var(--color-other-queued)]/20',
  warning:
    '!bg-[var(--color-other-warning)]/10 !text-[var(--color-other-warning)] !border-[var(--color-other-warning)]/20',
  success:
    '!bg-[var(--color-other-success)]/10 !text-[var(--color-other-success)] !border-[var(--color-other-success)]/20',
  neutral:
    '!bg-[var(--color-card-card-2)] !text-[var(--color-text-secondary)] !border-[var(--color-border-border)]',
};

export const StatusCountPills: React.FC<StatusCountPillsProps> = ({
  items,
  className,
  dataTestId,
  onItemClick,
}) => {
  return (
    <div className={cn('flex items-center gap-sm', className)} data-test-id={dataTestId}>
      {items.map((item) => (
        <TailwindChip
          key={item.id}
          size="micro"
          rounded="full"
          shouldShowIcon={false}
          className={cn(toneClasses[item.tone], onItemClick != null && 'cursor-pointer')}
          data-test-id={`${item.id}-status-pill`}
          aria-label={onItemClick != null ? `Filter by ${item.label}` : undefined}
          role={onItemClick != null ? 'button' : undefined}
          tabIndex={onItemClick != null ? 0 : undefined}
          onClick={onItemClick != null ? () => onItemClick(item) : undefined}
          onKeyDown={
            onItemClick != null
              ? (e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onItemClick(item);
                  }
                }
              : undefined
          }
        >
          <Text variant="micro">{`${item.label} (${item.count})`}</Text>
        </TailwindChip>
      ))}
    </div>
  );
};
