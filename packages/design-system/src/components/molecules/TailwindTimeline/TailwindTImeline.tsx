import React from 'react';
import { cn } from '@/lib/utils';
import { TailwindSeparator } from '@/components';

export interface TailwindTimelineProps {
  items: React.ReactNode[];
  className?: string;
}

export const TailwindTimeline: React.FC<TailwindTimelineProps> = ({ items, className }) => {
  return (
    <div className={cn('relative mx-auto', className)}>
      <TailwindSeparator orientation="vertical" className="absolute top-0 left-sm" />
      {items.map((item, index) => (
        <div key={index} className="relative mb-custom20 pl-8">
          <div className="absolute top-custom20 left-1.25 flex w-[8px] h-[8px] items-center justify-center rounded-full bg-[var(--color-accent-secondary)]" />
          {item}
        </div>
      ))}
    </div>
  );
};
