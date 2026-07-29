import React, { useState, useRef, useLayoutEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import PreBlock from './PreBlock';
import ParagraphBlock from './ParagraphBlock';
import { cn } from '@/lib/utils';

export type MarkdownProps = {
  children: string;
  collapsedHeight?: number; // Default collapse height
  enableExpand?: boolean; // Toggle for expand/collapse behavior
  isEllipsis?: boolean; // Enable single-line ellipsis on paragraph tags
  /** Clamp paragraph tags to this many lines with a trailing ellipsis instead of the
   * single-line truncation `isEllipsis` applies. Takes precedence over `isEllipsis` when set. */
  ellipsisLines?: number;
  color?: string;
  className?: string;
};

export const Markdown: React.FC<MarkdownProps> = ({
  children,
  collapsedHeight = 150,
  enableExpand = false, // 👈 Default is false
  isEllipsis = false,
  ellipsisLines,
  color = 'var(--color-text-primary)',
  className = '',
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showToggle, setShowToggle] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const shouldShow =
      enableExpand && !!contentRef.current && contentRef.current.scrollHeight > collapsedHeight;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setShowToggle(shouldShow);
  }, [children, collapsedHeight, enableExpand]);

  return (
    <div>
      <div
        ref={contentRef}
        style={{
          maxHeight: !enableExpand || isExpanded ? 'none' : `${collapsedHeight}px`,
          transition: 'max-height 0.3s ease',
        }}
        className={cn(
          `prose text-title2 text-[${color}] react-markdown overflow-hidden`,
          {
            'inline-grid': isEllipsis && !ellipsisLines,
          },
          className
        )}
      >
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={{
            pre: PreBlock,
            p: (props) => (
              <ParagraphBlock {...props} isEllipsis={isEllipsis} ellipsisLines={ellipsisLines} />
            ),
            strong: ({ node, ...props }) => <strong className={`text-[${color}]`} {...props} />,
            h1: ({ node, ...props }) => <h1 className={`!text-[${color}]`} {...props} />,
            h2: ({ node, ...props }) => <h2 className={`!text-[${color}]`} {...props} />,
            h3: ({ node, ...props }) => <h3 className={`!text-[${color}]`} {...props} />,
            h4: ({ node, ...props }) => <h4 className={`!text-[${color}]`} {...props} />,
            h5: ({ node, ...props }) => <h5 className={`!text-[${color}]`} {...props} />,
            h6: ({ node, ...props }) => <h6 className={`!text-[${color}]`} {...props} />,
          }}
        >
          {children}
        </ReactMarkdown>
      </div>
      {enableExpand && showToggle && (
        <button
          onClick={() => setIsExpanded((prev) => !prev)}
          style={{
            marginTop: '8px',
            background: 'none',
            border: 'none',
            color: 'var(--color-text-link)',
            cursor: 'pointer',
            fontSize: '0.875rem',
            padding: 0,
          }}
        >
          {isExpanded ? 'Show less' : 'Show more'}
        </button>
      )}
    </div>
  );
};

export default Markdown;
