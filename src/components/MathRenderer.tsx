import React, { useMemo } from 'react';
import { TikzFigure } from './TikzFigure';
import {
  sanitizeLatexFormula,
  preprocessRawMathContent,
  renderLatexCached,
} from '../utils/inlineKatex';

interface MathRendererProps {
  content: string;
  className?: string;
  inline?: boolean;
}

interface MathPart {
  type: 'text' | 'inline-math' | 'block-math' | 'tikz' | 'image';
  value: string;
}

export const MathRenderer: React.FC<MathRendererProps> = React.memo(({
  content,
  className = '',
}) => {
  const renderedContent = useMemo<MathPart[]>(() => {
    if (!content) return [];

    const normalized = preprocessRawMathContent(content);
    const parts: MathPart[] = [];

    // Phân tách theo \begin{tikzpicture}...\end{tikzpicture}, <img src="..." />, $$...$$ (display math) hoặc $...$ (inline math)
    const regex =
      /(\\begin\{tikzpicture\}[\s\S]*?\\end\{tikzpicture\})|<img\b[^>]*src=["']([^"']+)["'][^>]*>|\$\$([\s\S]*?)\$\$|\$([\s\S]+?)\$/gi;
    let lastIndex = 0;
    let match;

    while ((match = regex.exec(normalized)) !== null) {
      if (match.index > lastIndex) {
        parts.push({
          type: 'text',
          value: normalized.substring(lastIndex, match.index),
        });
      }

      if (match[1] !== undefined) {
        parts.push({
          type: 'tikz',
          value: match[1],
        });
      } else if (match[2] !== undefined) {
        parts.push({
          type: 'image',
          value: match[2],
        });
      } else if (match[3] !== undefined) {
        parts.push({
          type: 'block-math',
          value: match[3],
        });
      } else if (match[4] !== undefined) {
        parts.push({
          type: 'inline-math',
          value: match[4],
        });
      }

      lastIndex = regex.lastIndex;
    }

    if (lastIndex < normalized.length) {
      parts.push({
        type: 'text',
        value: normalized.substring(lastIndex),
      });
    }

    return parts;
  }, [content]);

  return (
    <span
      className={`leading-relaxed font-times break-words max-w-full ${className}`}
      style={{ fontFamily: "'Times New Roman', Times, Georgia, serif" }}
    >
      {renderedContent.map((part, index) => {
        if (part.type === 'tikz') {
          return (
            <span key={index} className="block my-2 max-w-full overflow-x-auto">
              <TikzFigure type="custom" tikzCode={part.value} />
            </span>
          );
        }

        if (part.type === 'image') {
          return (
            <span key={index} className="block my-2.5 text-center">
              <img
                src={part.value}
                alt="Hình vẽ câu hỏi"
                className="mx-auto max-h-60 max-w-full rounded-xl border border-slate-300 bg-white p-2 shadow-xs object-contain"
              />
            </span>
          );
        }

        if (part.type === 'text') {
          const lines = part.value.split('\n');
          const renderFormattedLine = (lineText: string) => {
            if (!lineText.includes('*')) return lineText;
            const tokens = lineText.split(/(\*\*[^*\n]+?\*\*|\*[^*\s][^*\n]*?\*)/g);
            return tokens.map((tok, tIdx) => {
              if (tok.startsWith('**') && tok.endsWith('**') && tok.length > 4) {
                return (
                  <strong key={tIdx} className="font-bold">
                    {tok.slice(2, -2)}
                  </strong>
                );
              }
              if (tok.startsWith('*') && tok.endsWith('*') && tok.length > 2) {
                return (
                  <em key={tIdx} className="italic">
                    {tok.slice(1, -1)}
                  </em>
                );
              }
              return <React.Fragment key={tIdx}>{tok}</React.Fragment>;
            });
          };
          return (
            <React.Fragment key={index}>
              {lines.map((line, lineIdx) => (
                <React.Fragment key={lineIdx}>
                  {renderFormattedLine(line)}
                  {lineIdx < lines.length - 1 && <br />}
                </React.Fragment>
              ))}
            </React.Fragment>
          );
        }

        const isDisplay = part.type === 'block-math';
        const cleanMath = sanitizeLatexFormula(part.value);

        try {
          const html = renderLatexCached(cleanMath, isDisplay);

          return isDisplay ? (
            <span
              key={index}
              className="block my-2 text-center overflow-x-auto max-w-full py-1 font-math"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          ) : (
            <span
              key={index}
              className="inline-math mx-0.5 align-baseline max-w-full"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          );
        } catch {
          return (
            <code
              key={index}
              className="text-amber-300 bg-amber-950/50 px-1 py-0.5 rounded text-sm font-mono break-all"
            >
              ${cleanMath}$
            </code>
          );
        }
      })}
    </span>
  );
});


