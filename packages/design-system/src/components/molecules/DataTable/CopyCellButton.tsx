import React, { useCallback, useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { TailwindTooltip } from '@/components/atoms/TailwindTooltip/TailwindTooltip';

export interface CopyCellButtonProps {
  text: string;
  /** Column-specific noun (e.g. "Incident ID") used to build "Copy {label}" / "{label} copied!" tooltips. */
  label?: string;
}

/** Icon-only copy-to-clipboard button auto-attached by DataTable to cells with a resolvable value. */
export const CopyCellButton: React.FC<CopyCellButtonProps> = ({ text, label }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(
    async (e: React.MouseEvent) => {
      e.stopPropagation();
      try {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 1000);
      } catch {
        // Silently fail
      }
    },
    [text]
  );

  const tooltipTitle = copied
    ? label
      ? `${label} copied!`
      : 'Copied!'
    : label
      ? `Copy ${label}`
      : 'Click to copy';

  return (
    <TailwindTooltip title={tooltipTitle} side="top">
      <button
        type="button"
        onClick={handleCopy}
        className="invisible group-hover/copy:visible shrink-0 cursor-pointer p-0.5 rounded hover:bg-[var(--color-background-secondary)]"
        data-test-id="copy-button"
      >
        {copied ? (
          <Check size={14} className="text-[var(--color-other-success)]" />
        ) : (
          <Copy
            size={14}
            className="text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
          />
        )}
      </button>
    </TailwindTooltip>
  );
};
