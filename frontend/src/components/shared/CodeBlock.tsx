import { useState } from 'react';
import { Highlight } from 'prism-react-renderer';
import './CodeBlock.css';

// Custom laboratory theme
const labTheme = {
  plain: {
    color: '#e8e4df',
    backgroundColor: '#12151a',
  },
  styles: [
    {
      types: ['comment', 'prolog', 'doctype', 'cdata'],
      style: { color: '#6b6660', fontStyle: 'italic' as const },
    },
    {
      types: ['namespace'],
      style: { opacity: 0.7 },
    },
    {
      types: ['string', 'attr-value'],
      style: { color: '#4a9f6e' },
    },
    {
      types: ['punctuation', 'operator'],
      style: { color: '#a8a29d' },
    },
    {
      types: ['entity', 'url', 'symbol', 'number', 'boolean', 'variable', 'constant', 'property', 'regex', 'inserted'],
      style: { color: '#e07c4a' },
    },
    {
      types: ['atrule', 'keyword', 'attr-name', 'selector'],
      style: { color: '#e8a838' },
    },
    {
      types: ['function', 'deleted', 'tag'],
      style: { color: '#4ade80' },
    },
    {
      types: ['function-variable'],
      style: { color: '#4ade80' },
    },
    {
      types: ['tag', 'selector', 'keyword'],
      style: { color: '#e8a838' },
    },
    {
      types: ['builtin', 'class-name'],
      style: { color: '#ffc857' },
    },
  ],
};

interface CodeBlockProps {
  code: string;
  language: string;
  filename?: string;
  showLineNumbers?: boolean;
  highlights?: number[];
  addedLines?: number[];
  removedLines?: number[];
  maxHeight?: string;
}

export function CodeBlock({
  code,
  language,
  filename,
  showLineNumbers = true,
  highlights = [],
  addedLines = [],
  removedLines = [],
  maxHeight,
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    // If there are removed lines, only copy non-removed lines
    if (removedLines.length > 0) {
      const lines = code.split('\n');
      const filteredCode = lines
        .filter((_, i) => !removedLines.includes(i + 1))
        .join('\n');
      await navigator.clipboard.writeText(filteredCode);
    } else {
      await navigator.clipboard.writeText(code);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Check if diff mode is active
  const isDiffMode = addedLines.length > 0 || removedLines.length > 0;

  return (
    <div className="code-block">
      {filename && (
        <div className="code-block__header">
          <span className="code-block__filename">
            <FileIcon language={language} />
            {filename}
          </span>
          <button
            className="code-block__copy"
            onClick={handleCopy}
            aria-label="Copy code"
          >
            {copied ? (
              <CheckIcon />
            ) : (
              <CopyIcon />
            )}
            <span>{copied ? 'Copied!' : 'Copy'}</span>
          </button>
        </div>
      )}
      <div className="code-block__content" style={{ maxHeight }}>
        <Highlight theme={labTheme} code={code.trim()} language={language}>
          {({ className, style, tokens, getLineProps, getTokenProps }) => (
            <pre className={`${className} code-block__pre`} style={style}>
              {tokens.map((line, i) => {
                const lineNumber = i + 1;
                const isHighlighted = highlights.includes(lineNumber);
                const isAdded = addedLines.includes(lineNumber);
                const isRemoved = removedLines.includes(lineNumber);

                // Determine CSS class
                let lineClass = 'code-block__line';
                if (isRemoved) {
                  lineClass += ' code-block__line--removed';
                } else if (isAdded) {
                  lineClass += ' code-block__line--added';
                } else if (isHighlighted) {
                  lineClass += ' code-block__line--highlighted';
                }

                // Determine diff marker
                const diffMarker = isRemoved ? '-' : isAdded ? '+' : ' ';
                const markerType = isRemoved ? 'removed' : isAdded ? 'added' : 'context';

                return (
                  <div
                    key={i}
                    {...getLineProps({ line })}
                    className={lineClass}
                  >
                    {isDiffMode && (
                      <span className={`code-block__diff-marker code-block__diff-marker--${markerType}`}>
                        {diffMarker}
                      </span>
                    )}
                    {showLineNumbers && (
                      <span className="code-block__line-number">{lineNumber}</span>
                    )}
                    <span className="code-block__line-content">
                      {line.map((token, key) => (
                        <span key={key} {...getTokenProps({ token })} />
                      ))}
                    </span>
                  </div>
                );
              })}
            </pre>
          )}
        </Highlight>
      </div>
      {!filename && (
        <button
          className="code-block__copy code-block__copy--floating"
          onClick={handleCopy}
          aria-label="Copy code"
        >
          {copied ? <CheckIcon /> : <CopyIcon />}
        </button>
      )}
    </div>
  );
}

function CopyIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
      <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function FileIcon({ language }: { language: string }) {
  const colors: Record<string, string> = {
    python: '#3776ab',
    dockerfile: '#2496ed',
    bash: '#4eaa25',
    json: '#f5a623',
    yaml: '#cb171e',
    typescript: '#3178c6',
    javascript: '#f7df1e',
  };

  const color = colors[language.toLowerCase()] || 'var(--lab-text-muted)';

  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="2"
      style={{ marginRight: '6px' }}
    >
      <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
      <polyline points="14 2 14 8 20 8" />
    </svg>
  );
}

// Simple inline code
export function InlineCode({ children }: { children: React.ReactNode }) {
  return <code className="inline-code">{children}</code>;
}
