import { useState } from 'react';
import { CodeBlock, Button } from '../shared';
import type { TutorialBlock, ConceptBlock, CodeBlock as CodeBlockType, CommandBlock, HintBlock, CalloutBlock, CheckpointBlock } from '../../types';
import './TutorialBlocks.css';

// Render any tutorial block
export function TutorialBlockRenderer({ block }: { block: TutorialBlock }) {
  switch (block.type) {
    case 'concept':
      return <ConceptBlockComponent {...block} />;
    case 'code':
      return <CodeBlockComponent {...block} />;
    case 'command':
      return <CommandBlockComponent {...block} />;
    case 'hint':
      return <HintBlockComponent {...block} />;
    case 'callout':
      return <CalloutBlockComponent {...block} />;
    case 'checkpoint':
      return <CheckpointBlockComponent {...block} />;
    default:
      return null;
  }
}

// Simple text parser that handles inline code
function parseText(text: string): React.ReactNode[] {
  const parts = text.split(/(`[^`]+`)/g);
  return parts.map((part, i) => {
    if (part.startsWith('`') && part.endsWith('`')) {
      return <code key={i}>{part.slice(1, -1)}</code>;
    }
    return part;
  });
}

// Concept block with icon and category
function ConceptBlockComponent({ icon, title, body, category }: ConceptBlock) {
  const categoryColors = {
    docker: 'var(--lab-primary)',
    fastapi: 'var(--lab-success)',
    stats: 'var(--lab-accent)',
    general: 'var(--lab-text-muted)',
  };

  return (
    <div className="concept-block" style={{ '--category-color': categoryColors[category] } as React.CSSProperties}>
      <div className="concept-block__header">
        <span className="concept-block__icon">{icon}</span>
        <span className="concept-block__category">{category}</span>
      </div>
      <h4 className="concept-block__title">{title}</h4>
      <div className="concept-block__body">
        {body.split('\n\n').map((paragraph, i) => (
          <p key={i}>{parseText(paragraph)}</p>
        ))}
      </div>
    </div>
  );
}

// Code block with syntax highlighting
function CodeBlockComponent({ code, language, filename, highlights, addedLines, removedLines }: CodeBlockType) {
  return (
    <CodeBlock
      code={code}
      language={language}
      filename={filename}
      highlights={highlights}
      addedLines={addedLines}
      removedLines={removedLines}
      showLineNumbers={true}
    />
  );
}

// Terminal command block
function CommandBlockComponent({ command, description, output }: CommandBlock) {
  const [copied, setCopied] = useState(false);
  const [showOutput, setShowOutput] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(command);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="command-block">
      <div className="command-block__header">
        <span className="command-block__label">Terminal</span>
        <button className="command-block__copy" onClick={handleCopy}>
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
      <div className="command-block__command">
        <span className="command-block__prompt">$</span>
        <code>{command}</code>
      </div>
      {description && (
        <p className="command-block__description">{description}</p>
      )}
      {output && (
        <>
          <button
            className="command-block__output-toggle"
            onClick={() => setShowOutput(!showOutput)}
          >
            {showOutput ? 'Hide' : 'Show'} expected output
          </button>
          {showOutput && (
            <pre className="command-block__output">{output}</pre>
          )}
        </>
      )}
    </div>
  );
}

// Progressive hint block with solution reveal
function HintBlockComponent({ hints, solution }: HintBlock) {
  const [revealedHints, setRevealedHints] = useState(0);
  const [showSolution, setShowSolution] = useState(false);

  const handleRevealHint = () => {
    if (revealedHints < hints.length) {
      setRevealedHints(revealedHints + 1);
    }
  };

  return (
    <div className="hint-block">
      <div className="hint-block__header">
        <LightbulbIcon />
        <span>Need help?</span>
      </div>

      {hints.slice(0, revealedHints).map((hint, i) => (
        <div key={i} className="hint-block__hint">
          <span className="hint-block__hint-label">Hint {i + 1}:</span>
          <p>{parseText(hint)}</p>
        </div>
      ))}

      <div className="hint-block__actions">
        {revealedHints < hints.length && (
          <Button variant="ghost" size="sm" onClick={handleRevealHint}>
            Show Hint {revealedHints + 1}
          </Button>
        )}
        {solution && revealedHints === hints.length && !showSolution && (
          <Button variant="secondary" size="sm" onClick={() => setShowSolution(true)}>
            Show Solution
          </Button>
        )}
      </div>

      {showSolution && solution && (
        <div className="hint-block__solution">
          <CodeBlock code={solution} language="python" filename="Solution" />
        </div>
      )}
    </div>
  );
}

// Callout block for tips, warnings, etc.
function CalloutBlockComponent({ variant, title, content }: CalloutBlock) {
  const icons = {
    info: <InfoIcon />,
    warning: <WarningIcon />,
    tip: <LightbulbIcon />,
    success: <CheckIcon />,
  };

  return (
    <div className={`callout-block callout-block--${variant}`}>
      <div className="callout-block__icon">{icons[variant]}</div>
      <div className="callout-block__content">
        {title && <strong className="callout-block__title">{title}</strong>}
        <p>{parseText(content)}</p>
      </div>
    </div>
  );
}

// Checkpoint block showing endpoint status
function CheckpointBlockComponent({ endpoints, message }: CheckpointBlock) {
  return (
    <div className="checkpoint-block">
      <div className="checkpoint-block__header">
        <FlagIcon />
        <span>Checkpoint</span>
      </div>
      <p className="checkpoint-block__message">{message}</p>
      <div className="checkpoint-block__endpoints">
        {endpoints.map((endpoint) => (
          <code key={endpoint} className="checkpoint-block__endpoint">
            /{endpoint}
          </code>
        ))}
      </div>
      <p className="checkpoint-block__instruction">
        Check the Dashboard tab to see if these endpoints are working!
      </p>
    </div>
  );
}

// Icons
function LightbulbIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M9 18h6M10 22h4M12 2v1M4.22 4.22l.77.77M1 12h1M20.78 4.22l-.77.77M22 12h1M18 12a6 6 0 11-12 0 6 6 0 0112 0v0z" />
    </svg>
  );
}

function InfoIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="16" x2="12" y2="12" />
      <line x1="12" y1="8" x2="12.01" y2="8" />
    </svg>
  );
}

function WarningIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
      <line x1="12" y1="9" x2="12" y2="13" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  );
}

function FlagIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
      <line x1="4" y1="22" x2="4" y2="15" />
    </svg>
  );
}
