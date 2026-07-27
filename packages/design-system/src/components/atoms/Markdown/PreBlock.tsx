import React, { useState, useEffect } from 'react';
import type { ExtraProps } from 'react-markdown';
import { TailwindIcon } from '../TailwindIcon';
import { cn } from '@/lib/utils';

interface PreBlockProps extends React.HTMLAttributes<HTMLElement>, ExtraProps {
  children?: React.ReactNode;
  className?: string;
}

const PreBlock: React.FC<PreBlockProps> = ({ children, className, ...props }) => {
  const [isCopied, setIsCopied] = useState(false);

  // Drop react-markdown's AST `node` prop so it is not forwarded to DOM elements.
  // (Destructuring it out trips no-unused-vars, which has ignoreRestSiblings off here.)
  const domProps = { ...props };
  delete domProps.node;

  const getTextContent = (node: React.ReactNode): string => {
    if (typeof node === 'string') return node;
    if (typeof node === 'number') return String(node);
    if (React.isValidElement(node)) {
      return getTextContent(node.props.children);
    }
    if (Array.isArray(node)) {
      return node.map(getTextContent).join('');
    }
    return '';
  };

  const codeContent = getTextContent(children);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(codeContent);
      setIsCopied(true);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;
    if (isCopied) {
      timeoutId = setTimeout(() => {
        setIsCopied(false);
      }, 2000);
    }
    return () => clearTimeout(timeoutId);
  }, [isCopied]);

  return (
    <div className="relative group">
      <pre
        className={cn(
          'rounded-sm border border-[var(--color-border-border)] px-custom12 py-sm bg-[var(--color-card-card)] mt-md mb-md',
          className
        )}
        {...domProps}
      >
        {children}
      </pre>
      <button
        onClick={handleCopy}
        className="absolute top-2 right-2 p-1.5 rounded-md bg-[var(--color-card-card)] hover:bg-[var(--color-card-card-2)]
                   border-none opacity-100 outline-none focus:outline-none"
        title={isCopied ? 'Copied!' : 'Copy code'}
      >
        {isCopied ? (
          <TailwindIcon name="CheckIcon" size="sm" className="text-[var(--color-other-success)]" />
        ) : (
          <TailwindIcon name="CopyIcon" size="sm" className="text-[var(--color-text-secondary)]" />
        )}
      </button>
    </div>
  );
};

export default PreBlock;
