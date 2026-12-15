import React from 'react';

export const SVG_MATH_SERIF = '"Times New Roman", Times, "KaTeX_Main", Georgia, serif';
export const SVG_SANS_UI = 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';

type MathToken =
  | { type: 'text'; value: string }
  | { type: 'sub'; value: string }
  | { type: 'sup'; value: string }
  | { type: 'vec'; sym: string; sub?: string }
  | { type: 'overline'; sym: string; sub?: string };

/**
 * Tách chuỗi biểu thức dạng mini-LaTeX thành các token:
 * - \overrightarrow{AB}, \vec{u}, \vec{n}_1, \vec{F}_{1}
 * - \overline{E}, \overline{a}
 * - _{min}, _0, _1, _S, _e, _a, _Ω
 * - ^{2}, ^2, ^{n}, ^\circ
 */
function tokenizeSvgMath(expr: string): MathToken[] {
  const tokens: MathToken[] = [];
  let i = 0;
  let plainBuf = '';

  const flushPlain = () => {
    if (plainBuf) {
      tokens.push({ type: 'text', value: plainBuf });
      plainBuf = '';
    }
  };

  const readBracedOrSingle = (startIdx: number): { value: string; nextIdx: number } => {
    if (startIdx >= expr.length) return { value: '', nextIdx: startIdx };
    if (expr[startIdx] === '{') {
      let depth = 1;
      let j = startIdx + 1;
      while (j < expr.length && depth > 0) {
        if (expr[j] === '{') depth++;
        else if (expr[j] === '}') depth--;
        j++;
      }
      return { value: expr.slice(startIdx + 1, j - 1), nextIdx: j };
    }
    return { value: expr[startIdx], nextIdx: startIdx + 1 };
  };

  while (i < expr.length) {
    if (expr.startsWith('\\overrightarrow{', i) || expr.startsWith('\\vec{', i)) {
      flushPlain();
      const cmdLen = expr.startsWith('\\overrightarrow{', i) ? '\\overrightarrow'.length : '\\vec'.length;
      const { value: sym, nextIdx } = readBracedOrSingle(i + cmdLen);
      i = nextIdx;
      let sub: string | undefined;
      if (expr[i] === '_') {
        const subRes = readBracedOrSingle(i + 1);
        sub = subRes.value;
        i = subRes.nextIdx;
      }
      tokens.push({ type: 'vec', sym, sub });
      continue;
    }

    if (expr.startsWith('\\overline{', i) || expr.startsWith('\\bar{', i)) {
      flushPlain();
      const cmdLen = expr.startsWith('\\overline{', i) ? '\\overline'.length : '\\bar'.length;
      const { value: sym, nextIdx } = readBracedOrSingle(i + cmdLen);
      i = nextIdx;
      let sub: string | undefined;
      if (expr[i] === '_') {
        const subRes = readBracedOrSingle(i + 1);
        sub = subRes.value;
        i = subRes.nextIdx;
      }
      tokens.push({ type: 'overline', sym, sub });
      continue;
    }

    if (expr[i] === '_' && i + 1 < expr.length) {
      flushPlain();
      const { value, nextIdx } = readBracedOrSingle(i + 1);
      i = nextIdx;
      if (value) tokens.push({ type: 'sub', value });
      continue;
    }

    if (expr[i] === '^' && i + 1 < expr.length) {
      flushPlain();
      if (expr.startsWith('^{\\circ}', i)) {
        plainBuf += '°';
        i += '^{\\circ}'.length;
        continue;
      }
      if (expr.startsWith('^\\circ', i)) {
        plainBuf += '°';
        i += '^\\circ'.length;
        continue;
      }
      const { value, nextIdx } = readBracedOrSingle(i + 1);
      i = nextIdx;
      if (value) tokens.push({ type: 'sup', value });
      continue;
    }

    plainBuf += expr[i];
    i++;
  }

  flushPlain();
  return tokens;
}

function estimateCharWidth(ch: string, fontSize: number, isBold: boolean, isSans: boolean): number {
  const boldFactor = isBold ? 1.05 : 1.0;
  const familyFactor = isSans ? 1.07 : 1.0;
  const f = boldFactor * familyFactor;
  if (ch === ' ') return fontSize * 0.28 * familyFactor;
  if (/[ilI1.,;:!|'íìỉĩịÍÌỈĨỊ]/.test(ch)) return fontSize * 0.29 * f;
  if (/[()\[\]]/.test(ch)) return fontSize * 0.34 * f;
  if (/[ftjr]/.test(ch)) return fontSize * 0.37 * f;
  if (/[MWΩΔ]/.test(ch)) return fontSize * 0.86 * f;
  if (/[mw]/.test(ch)) return fontSize * 0.78 * f;
  if (/[A-ZÀÁÂÃÈÉÊÌÍÒÓÔÕÙÚÝĂĐĨŨƠƯẠẢẤẦẨẪẬẮẰẲẴẶẸẺẼẾỀỂỄỆỌỎỐỒỔỖỘỚỜỞỠỢỤỦỨỪỬỮỰỲỴỶỸ]/.test(ch)) return fontSize * 0.67 * f;
  if (/[+\-=−·×<>≤≥≠≈±⊂∩∪∈∥≡⇒⇔]/.test(ch)) return fontSize * 0.58 * f;
  if (/[0-9]/.test(ch)) return fontSize * 0.54 * f;
  return fontSize * 0.52 * f;
}

function estimateTextWidth(text: string, fontSize: number, isBold: boolean, isSans: boolean): number {
  let w = 0;
  for (const ch of text) {
    w += estimateCharWidth(ch, fontSize, isBold, isSans);
  }
  return w;
}

function isItalicSub(val: string): boolean {
  // Chỉ số là chữ cái đơn (a, e, S, x, y, n) in nghiêng; số (0,1,2) hoặc từ (min, max) hoặc Ω in đứng
  if (/^[0-9+\-]+$/.test(val)) return false;
  if (/^(min|max|tb|TB)$/.test(val)) return false;
  if (/^[ΩΔαβγφπ]$/.test(val)) return false;
  return val.length <= 2 && /^[A-Za-z]+$/.test(val);
}

export interface SvgMathProps {
  x: number;
  y: number;
  expr: string;
  fill?: string;
  fontSize?: number;
  fontFamily?: string;
  fontWeight?: string | number;
  fontStyle?: 'normal' | 'italic';
  textAnchor?: 'start' | 'middle' | 'end';
}

/**
 * Hiển thị công thức & ký hiệu Toán học chuẩn SGK bên trong <svg>:
 * - Không bao giờ dùng ký tự chỉ số Unicode dễ lỗi ô vuông □ (ₛ, ₑ, ₐ, ₘ, ᵢ, ₙ, ₓ, ₀..₉)
 * - Dùng <tspan> chuẩn cho chỉ số dưới/trên và vẽ mũi tên vectơ / gạch ngang hình học phủ đều toàn bộ tên vectơ
 */
export const SvgMath: React.FC<SvgMathProps> = ({
  x,
  y,
  expr,
  fill = '#0f172a',
  fontSize = 14.5,
  fontFamily = SVG_MATH_SERIF,
  fontWeight = 'bold',
  fontStyle = 'normal',
  textAnchor = 'start',
}) => {
  const tokens = tokenizeSvgMath(expr);
  const hasOverlay = tokens.some((t) => t.type === 'vec' || t.type === 'overline');
  const subSize = +(fontSize * 0.72).toFixed(2);
  const subDy = +(fontSize * 0.25).toFixed(2);
  const supDy = +(-fontSize * 0.36).toFixed(2);

  // Fast path: không có mũi tên vectơ / gạch ngang -> dùng 1 thẻ <text> duy nhất với <tspan>, căn lề tuyệt đối chuẩn trình duyệt
  if (!hasOverlay) {
    let baselineShift = 0;
    return (
      <text
        x={x}
        y={y}
        fill={fill}
        fontFamily={fontFamily}
        fontSize={fontSize}
        fontWeight={fontWeight}
        fontStyle={fontStyle}
        textAnchor={textAnchor}
      >
        {tokens.map((tok, idx) => {
          if (tok.type === 'sub') {
            const dy = +(subDy - baselineShift).toFixed(2);
            baselineShift = subDy;
            return (
              <tspan
                key={idx}
                dy={dy}
                fontSize={subSize}
                fontStyle={isItalicSub(tok.value) ? 'italic' : 'normal'}
              >
                {tok.value}
              </tspan>
            );
          }
          if (tok.type === 'sup') {
            const dy = +(supDy - baselineShift).toFixed(2);
            baselineShift = supDy;
            return (
              <tspan
                key={idx}
                dy={dy}
                fontSize={subSize}
                fontStyle={isItalicSub(tok.value) ? 'italic' : 'normal'}
              >
                {tok.value}
              </tspan>
            );
          }
          const dy = +(0 - baselineShift).toFixed(2);
          baselineShift = 0;
          return (
            <tspan key={idx} dy={dy !== 0 ? dy : undefined}>
              {tok.type === 'text' ? tok.value : ''}
            </tspan>
          );
        })}
      </text>
    );
  }

  // Vector / Overline path: tính chiều rộng từng đoạn để đặt mũi tên/gạch ngang chuẩn xác tuyệt đối
  const isBold = fontWeight === 'bold' || Number(fontWeight) >= 600;
  const isSans = fontFamily.includes('system-ui') || fontFamily.includes('sans-serif');
  const measured = tokens.map((tok) => {
    if (tok.type === 'text') {
      return { tok, width: estimateTextWidth(tok.value, fontSize, isBold, isSans), symWidth: 0 };
    }
    if (tok.type === 'sub' || tok.type === 'sup') {
      return { tok, width: estimateTextWidth(tok.value, subSize, isBold, isSans), symWidth: 0 };
    }
    const symWidth = Math.max(fontSize * 0.5, estimateTextWidth(tok.sym, fontSize, isBold, false));
    const subWidth = tok.sub ? estimateTextWidth(tok.sub, subSize, isBold, false) + 0.8 : 0;
    return { tok, width: symWidth + subWidth + 1.8, symWidth };
  });

  const totalWidth = measured.reduce((sum, item) => sum + item.width, 0);
  let curX =
    textAnchor === 'middle'
      ? x - totalWidth / 2
      : textAnchor === 'end'
      ? x - totalWidth
      : x;

  return (
    <g>
      {measured.map((item, idx) => {
        const startX = curX;
        curX += item.width;
        const { tok, symWidth } = item;

        if (tok.type === 'text') {
          return (
            <text
              key={idx}
              x={startX}
              y={y}
              fill={fill}
              fontFamily={fontFamily}
              fontSize={fontSize}
              fontWeight={fontWeight}
              fontStyle={fontStyle}
              textAnchor="start"
            >
              {tok.value}
            </text>
          );
        }

        if (tok.type === 'sub') {
          return (
            <text
              key={idx}
              x={startX}
              y={y + subDy}
              fill={fill}
              fontFamily={fontFamily}
              fontSize={subSize}
              fontWeight={fontWeight}
              fontStyle={isItalicSub(tok.value) ? 'italic' : 'normal'}
              textAnchor="start"
            >
              {tok.value}
            </text>
          );
        }

        if (tok.type === 'sup') {
          return (
            <text
              key={idx}
              x={startX}
              y={y + supDy}
              fill={fill}
              fontFamily={fontFamily}
              fontSize={subSize}
              fontWeight={fontWeight}
              fontStyle={isItalicSub(tok.value) ? 'italic' : 'normal'}
              textAnchor="start"
            >
              {tok.value}
            </text>
          );
        }

        const cx = startX + symWidth / 2;
        const isLower = /^[a-z]+$/.test(tok.sym);
        const isZero = tok.sym === '0';
        const symItalic = isZero ? 'normal' : 'italic';

        if (tok.type === 'vec') {
          const arrowY = y - (isLower ? fontSize * 0.68 : fontSize * 0.94);
          const x1 = startX - 0.3;
          const x2 = startX + symWidth + 1.8;
          const headW = Math.min(3.8, fontSize * 0.25);
          const headH = Math.min(2.2, fontSize * 0.14);
          const strokeW = Math.max(1.1, fontSize * 0.082);

          return (
            <g key={idx}>
              <text
                x={cx}
                y={y}
                fill={fill}
                fontFamily={SVG_MATH_SERIF}
                fontSize={fontSize}
                fontWeight={fontWeight}
                fontStyle={symItalic}
                textAnchor="middle"
              >
                {tok.sym}
              </text>
              <line
                x1={x1}
                y1={arrowY}
                x2={x2 - 0.8}
                y2={arrowY}
                stroke={fill}
                strokeWidth={strokeW}
                strokeLinecap="round"
              />
              <path
                d={`M ${x2 - headW} ${arrowY - headH} L ${x2} ${arrowY} L ${x2 - headW} ${arrowY + headH}`}
                fill="none"
                stroke={fill}
                strokeWidth={strokeW}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {tok.sub && (
                <text
                  x={startX + symWidth + 0.8}
                  y={y + subDy}
                  fill={fill}
                  fontFamily={SVG_MATH_SERIF}
                  fontSize={subSize}
                  fontWeight={fontWeight}
                  fontStyle={isItalicSub(tok.sub) ? 'italic' : 'normal'}
                  textAnchor="start"
                >
                  {tok.sub}
                </text>
              )}
            </g>
          );
        }

        // Overline (\overline{E}, \overline{a}, ...)
        const barY = y - (isLower ? fontSize * 0.64 : fontSize * 0.9);
        const strokeW = Math.max(1.15, fontSize * 0.085);
        return (
          <g key={idx}>
            <text
              x={cx}
              y={y}
              fill={fill}
              fontFamily={SVG_MATH_SERIF}
              fontSize={fontSize}
              fontWeight={fontWeight}
              fontStyle={symItalic}
              textAnchor="middle"
            >
              {tok.sym}
            </text>
            <line
              x1={startX + 0.2}
              y1={barY}
              x2={startX + symWidth - 0.2}
              y2={barY}
              stroke={fill}
              strokeWidth={strokeW}
              strokeLinecap="round"
            />
            {tok.sub && (
              <text
                x={startX + symWidth + 0.8}
                y={y + subDy}
                fill={fill}
                fontFamily={SVG_MATH_SERIF}
                fontSize={subSize}
                fontWeight={fontWeight}
                fontStyle={isItalicSub(tok.sub) ? 'italic' : 'normal'}
                textAnchor="start"
              >
                {tok.sub}
              </text>
            )}
          </g>
        );
      })}
    </g>
  );
};

/**
 * Chuyển đổi nhãn LaTeX trong mã TikZ sang chuỗi sạch tương thích với <SvgMath>
 * (giữ nguyên \vec{...}, \overrightarrow{...}, \overline{...}, _{...}, ^{...} thay vì đổi sang ký tự Unicode lỗi font)
 */
export function normalizeTikzLabelForSvgMath(raw: string): string {
  return raw
    .replace(/^\$+|\$+$/g, '')
    .replace(/\$/g, '')
    .replace(/\\text\{([^{}]*)\}/g, '$1')
    .replace(/\\mathrm\{([^{}]*)\}/g, '$1')
    .replace(/\\mathbf\{([^{}]*)\}/g, '$1')
    .replace(/\\min\b/g, 'min')
    .replace(/\\max\b/g, 'max')
    .replace(/\\mathbb\{R\}/g, 'ℝ')
    .replace(/\\mathbb\{Z\}/g, 'ℤ')
    .replace(/\\mathbb\{N\}/g, 'ℕ')
    .replace(/\\mathbb\{Q\}/g, 'ℚ')
    .replace(/\\Omega/g, 'Ω')
    .replace(/\\Delta/g, 'Δ')
    .replace(/\\alpha/g, 'α')
    .replace(/\\beta/g, 'β')
    .replace(/\\gamma/g, 'γ')
    .replace(/\\varphi|\\phi/g, 'φ')
    .replace(/\\theta/g, 'θ')
    .replace(/\\pi/g, 'π')
    .replace(/\\cap/g, '∩')
    .replace(/\\cup/g, '∪')
    .replace(/\\setminus/g, '\\')
    .replace(/\\subset/g, '⊂')
    .replace(/\\in/g, '∈')
    .replace(/\\infty/g, '∞')
    .replace(/\\le|\\leq/g, '≤')
    .replace(/\\ge|\\geq/g, '≥')
    .replace(/\\neq|\\ne/g, '≠')
    .replace(/\\approx/g, '≈')
    .replace(/\\pm/g, '±')
    .replace(/\\cdot/g, '·')
    .replace(/\\times/g, '×')
    .replace(/\\perp/g, '⊥')
    .replace(/\\parallel/g, '∥')
    .replace(/\\sin/g, 'sin ')
    .replace(/\\cos/g, 'cos ')
    .replace(/\\tan/g, 'tan ')
    .replace(/\\cot/g, 'cot ')
    .replace(/\\widehat\{([^{}]+)\}/g, '∠$1')
    .replace(/\^\{\\circ\}|\^\\circ/g, '°')
    .replace(/\\(?:d|t)?frac\{([^{}]+)\}\{([^{}]+)\}/g, '$1/$2')
    .replace(/\\sqrt\{([^{}]+)\}/g, (_, inner: string) =>
      inner.length <= 2 ? `√${inner}` : `√(${inner})`
    )
    .replace(/\{,\}/g, ',')
    .replace(/\\[,;:!]|\\quad|\\qquad/g, ' ')
    .replace(/\\\s+/g, ' ')
    // Loại bỏ các lệnh LaTeX không phải vec/overrightarrow/overline/bar còn sót lại
    .replace(/\\(?!overrightarrow\b|vec\b|overline\b|bar\b)[a-zA-Z]+/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}
