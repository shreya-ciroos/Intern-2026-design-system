/**
 * @fileoverview Compact markdown for inline ticket/description text (ITSM, IOC).
 *
 * @notice This file was written manually and refactored using GAI
 *
 * @author Timir Hazarika<timir@ciroos.ai>
 *
 * Copyright (c) 2026 Ciroos, Inc. All rights reserved.
 */

import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkBreaks from 'remark-breaks';
import PreBlock from './PreBlock';
import ParagraphBlock from './ParagraphBlock';
import { cn } from '@/lib/utils';

/** Overrides global `.react-markdown` heading sizes for dense inline layouts. */
export const INLINE_MARKDOWN_CLASS =
  'text-small !text-[var(--color-text-primary)] break-all ' +
  '[&_h1]:!text-title2 [&_h1]:!leading-title2 ' +
  '[&_h2]:!text-small [&_h2]:!leading-small [&_h2]:!font-medium ' +
  '[&_h3]:!text-small [&_h3]:!leading-small ' +
  '[&_h4]:!text-small [&_h4]:!leading-small ' +
  '[&_h5]:!text-small [&_h5]:!leading-small ' +
  '[&_h6]:!text-small [&_h6]:!leading-small ' +
  '[&_p]:!text-small [&_p]:!leading-small ' +
  '[&_li]:!text-small [&_li]:!leading-small';

export type InlineMarkdownProps = {
  children: string;
  className?: string;
  color?: string;
};

/** Drops react-markdown's AST `node` so it is not forwarded to DOM elements. */
function markdownDomProps<T extends { node?: unknown }>(props: T): Omit<T, 'node'> {
  const rest = { ...props };
  delete (rest as { node?: unknown }).node;
  return rest as Omit<T, 'node'>;
}

export const InlineMarkdown: React.FC<InlineMarkdownProps> = ({
  children,
  className,
  color = 'var(--color-text-primary)',
}) => (
  <div className={cn('prose react-markdown overflow-hidden', INLINE_MARKDOWN_CLASS, className)}>
    <ReactMarkdown
      remarkPlugins={[remarkGfm, remarkBreaks]}
      components={{
        pre: PreBlock,
        p: (props) => <ParagraphBlock {...props} />,
        strong: (props) => <strong className={`text-[${color}]`} {...markdownDomProps(props)} />,
      }}
    >
      {children}
    </ReactMarkdown>
  </div>
);

export default InlineMarkdown;
