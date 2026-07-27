/**
 * @fileoverview Compact button showing an icon with a numeric count (IOC filters and similar).
 *
 * @notice This file was written manually and refactored using GAI
 *
 * @author Timir Hazarika<timir@ciroos.ai>
 *
 * Copyright (c) 2026 Ciroos, Inc. All rights reserved.
 */

import React from 'react';
import { Text } from '@/components/atoms/Text/Text';
import { cn } from '@/lib/utils';

export interface IconCountPillProps {
  icon: React.ReactNode;
  count: number;
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  className?: string;
  disabled?: boolean;
  dataTestId?: string;
}

export const IconCountPill: React.FC<IconCountPillProps> = ({
  icon,
  count,
  onClick,
  className,
  disabled = false,
  dataTestId,
}) => {
  return (
    <button
      type="button"
      className={cn(
        'inline-flex items-center gap-xs rounded-xs bg-[var(--color-card-card-2)] px-xs py-xxxs',
        disabled ? 'opacity-50 cursor-not-allowed' : 'hover:bg-[var(--color-card-card-3)]',
        className
      )}
      onClick={onClick}
      disabled={disabled}
      data-test-id={dataTestId}
    >
      {icon}
      <Text variant="micro" color="secondary">
        {count}
      </Text>
    </button>
  );
};
