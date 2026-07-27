import React from 'react';

interface ParagraphBlockProps {
  children?: React.ReactNode;
  className?: string;
  isEllipsis?: boolean;
  /** Clamp the paragraph to this many lines with a trailing ellipsis instead of the
   * single-line truncation `isEllipsis` applies. Takes precedence over `isEllipsis` when set. */
  ellipsisLines?: number;
  [key: string]: unknown;
}

// Explicit (statically analyzable) line-clamp classes — Tailwind can't extract a
// `line-clamp-${n}` template, so the utilities are spelled out here.
const LINE_CLAMP_CLASSES: Record<number, string> = {
  1: 'line-clamp-1',
  2: 'line-clamp-2',
  3: 'line-clamp-3',
  4: 'line-clamp-4',
  5: 'line-clamp-5',
  6: 'line-clamp-6',
};

function getEllipsisClasses(ellipsisLines: number | undefined, isEllipsis: boolean): string {
  // Only clamp for a supported line count; an unsupported value (e.g. 7) falls through
  // rather than silently clamping to an arbitrary default — predictable behavior.
  if (ellipsisLines && LINE_CLAMP_CLASSES[ellipsisLines]) {
    return `${LINE_CLAMP_CLASSES[ellipsisLines]} overflow-hidden`;
  }
  if (isEllipsis) {
    return 'overflow-hidden whitespace-nowrap text-ellipsis';
  }
  return '';
}

const ParagraphBlock: React.FC<ParagraphBlockProps> = ({
  children,
  className,
  isEllipsis = false,
  ellipsisLines,
  ...props
}) => {
  const ellipsisClasses = getEllipsisClasses(ellipsisLines, isEllipsis);

  return (
    <p className={`${className || ''} ${ellipsisClasses}`.trim()} {...props}>
      {children}
    </p>
  );
};

export default ParagraphBlock;
