import React, { useMemo } from 'react';
import katex from 'katex';

export const KATEX_MACROS: Record<string, string> = {
  '\\R': '\\mathbb{R}',
  '\\N': '\\mathbb{N}',
  '\\Z': '\\mathbb{Z}',
  '\\Q': '\\mathbb{Q}',
  '\\C': '\\mathbb{C}',
  '\\wideparen': '\\widehat{#1}',
  '\\tg': '\\tan',
  '\\cotg': '\\cot',
};

const UNICODE_SUB_MAP: Record<string, string> = {
  '₀': '0',
  '₁': '1',
  '₂': '2',
  '₃': '3',
  '₄': '4',
  '₅': '5',
  '₆': '6',
  '₇': '7',
  '₈': '8',
  '₉': '9',
  'ₐ': 'a',
  'ₑ': 'e',
  'ᵢ': 'i',
  'ₘ': 'm',
  'ₙ': 'n',
  'ₒ': 'o',
  'ₚ': 'p',
  'ᵣ': 'r',
  'ₛ': 's',
  'ₜ': 't',
  'ᵤ': 'u',
  'ᵥ': 'v',
  'ₓ': 'x',
};

const UNICODE_SUP_MAP: Record<string, string> = {
  '⁰': '0',
  '¹': '1',
  '²': '2',
  '³': '3',
  '⁴': '4',
  '⁵': '5',
  '⁶': '6',
  '⁷': '7',
  '⁸': '8',
  '⁹': '9',
  'ⁿ': 'n',
};

/**
 * Chuẩn hóa chuỗi công thức bên trong $...$ để mọi ký hiệu đều được KaTeX hiển thị đúng chuẩn SGK
 */
export function sanitizeLatexFormula(rawFormula: string): string {
  const cleaned = rawFormula
    // Chuyển dấu mũi tên kết hợp / gạch ngang kết hợp nếu có lọt vào trong $...$
    .replace(/([A-Za-z0-9']{2,})\u20D7/g, '\\overrightarrow{$1}')
    .replace(/([A-Za-z0-9])\u20D7/g, '\\vec{$1}')
    .replace(/([A-Za-z])\u0304/g, '\\overline{$1}')
    .replace(/ā/g, '\\overline{a}')
    // Chuyển chuỗi chỉ số dưới Unicode (₀₁₂ₑₛ...) thành _{...}
    .replace(/[₀-₉ₐₑᵢₘₙₒₚᵣₛₜᵤᵥₓ]+/g, (m) => {
      const mapped = m
        .split('')
        .map((ch) => UNICODE_SUB_MAP[ch] || ch)
        .join('');
      return `_{${mapped}}`;
    })
    // Chuyển chuỗi số mũ Unicode (⁰¹²³⁴⁵⁶⁷⁸⁹ⁿ) thành ^{...}
    .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹ⁿ]+/g, (m) => {
      const mapped = m
        .split('')
        .map((ch) => UNICODE_SUP_MAP[ch] || ch)
        .join('');
      return `^{${mapped}}`;
    })
    .replace(/∀/g, '\\forall ')
    .replace(/∃/g, '\\exists ')
    .replace(/∉/g, '\\notin ')
    .replace(/∈/g, '\\in ')
    .replace(/⊆/g, '\\subseteq ')
    .replace(/⊇/g, '\\supseteq ')
    .replace(/⊂/g, '\\subset ')
    .replace(/⊃/g, '\\supset ')
    .replace(/∪/g, '\\cup ')
    .replace(/∩/g, '\\cap ')
    .replace(/∅/g, '\\emptyset ')
    .replace(/∖/g, '\\setminus ')
    .replace(/≤|⩽/g, '\\le ')
    .replace(/≥|⩾/g, '\\ge ')
    .replace(/≠/g, '\\neq ')
    .replace(/≈/g, '\\approx ')
    .replace(/±/g, '\\pm ')
    .replace(/∓/g, '\\mp ')
    .replace(/×/g, '\\times ')
    .replace(/÷/g, '\\div ')
    .replace(/⋅|∙|·/g, '\\cdot ')
    .replace(/∞/g, '\\infty ')
    .replace(/⊥/g, '\\perp ')
    .replace(/∥/g, '\\parallel ')
    .replace(/≡/g, '\\equiv ')
    .replace(/⇔|⟺/g, '\\Leftrightarrow ')
    .replace(/⇒|⟹/g, '\\Rightarrow ')
    .replace(/→|⟶/g, '\\to ')
    .replace(/ℝ/g, '\\mathbb{R}')
    .replace(/ℤ/g, '\\mathbb{Z}')
    .replace(/ℕ/g, '\\mathbb{N}')
    .replace(/ℚ/g, '\\mathbb{Q}')
    .replace(/ℂ/g, '\\mathbb{C}')
    .replace(/α/g, '\\alpha ')
    .replace(/β/g, '\\beta ')
    .replace(/γ/g, '\\gamma ')
    .replace(/δ/g, '\\delta ')
    .replace(/ε/g, '\\varepsilon ')
    .replace(/φ/g, '\\varphi ')
    .replace(/π/g, '\\pi ')
    .replace(/Δ/g, '\\Delta ')
    .replace(/Ω/g, '\\Omega ')
    .replace(/°/g, '^\\circ ')
    .replace(/−/g, '-')
    .replace(/(\d),(\d)/g, '$1{,}$2')
    // Chuẩn hóa ký hiệu vectơ:
    // - 1 chữ có chỉ số: \overrightarrow{F_1} -> \vec{F}_{1} (mũi tên chỉ nằm trên chữ F, không kéo dài sang chỉ số)
    .replace(/\\overrightarrow\{([A-Za-z])_\{([^{}]+)\}\}/g, '\\vec{$1}_{$2}')
    .replace(/\\overrightarrow\{([A-Za-z])_([A-Za-z0-9])\}/g, '\\vec{$1}_{$2}')
    .replace(/\\vec\{([A-Za-z])_\{([^{}]+)\}\}/g, '\\vec{$1}_{$2}')
    .replace(/\\vec\{([A-Za-z])_([A-Za-z0-9])\}/g, '\\vec{$1}_{$2}')
    // - 2+ ký tự dùng \overrightarrow{AB}, 1 ký tự (a, u, F, 0...) dùng \vec{a}
    .replace(/\\vec\{([A-Za-z0-9']{2,})\}/g, '\\overrightarrow{$1}')
    .replace(/\\overrightarrow\{([A-Za-z0-9])\}/g, '\\vec{$1}')
    .trim();

  // Tự động cân bằng dấu ngoặc nhọn { } không bị escape (\{ hoặc \}) để tránh lỗi KaTeX
  let balanced = '';
  let depth = 0;
  for (let i = 0; i < cleaned.length; i++) {
    const ch = cleaned[i];
    let bsCount = 0;
    for (let j = i - 1; j >= 0 && cleaned[j] === '\\'; j--) {
      bsCount++;
    }
    const isEscaped = bsCount % 2 === 1;
    if (ch === '{' && !isEscaped) {
      depth++;
      balanced += ch;
    } else if (ch === '}' && !isEscaped) {
      if (depth > 0) {
        depth--;
        balanced += ch;
      }
    } else {
      balanced += ch;
    }
  }
  if (depth > 0) {
    balanced += '}'.repeat(depth);
  }
  return balanced;
}

/**
 * Tự động bọc $...$ cho các biểu thức LaTeX hoặc ký hiệu toán học bị viết trần ngoài cặp dấu $...$
 */
export function preprocessRawMathContent(input: string): string {
  if (!input) return '';

  // 1. Chuyển \[ ... \] -> $$ ... $$ và \( ... \) -> $ ... $
  let s = input
    .replace(/\\\[([\s\S]*?)\\\]/g, '$$$$$1$$$$')
    .replace(/\\\(([\s\S]*?)\\\)/g, '$$$1$$');

  // 2. Bảo vệ các khối \begin{tikzpicture}...\end{tikzpicture}, thẻ <img ...>, $$...$$ và $...$ đã có sẵn
  const saved: string[] = [];
  s = s.replace(
    /\\begin\{tikzpicture\}[\s\S]*?\\end\{tikzpicture\}|<img\b[^>]*>|\$\$[\s\S]*?\$\$|\$[\s\S]+?\$/g,
    (m) => {
      const idx = saved.length;
      saved.push(m);
      return `__SAVED_MATH_${idx}__`;
    }
  );

  // 3. Tự động bọc $...$ cho các lệnh LaTeX & ký hiệu toán học Unicode bị viết trần ngoài dấu $
  s = s
    .replace(
      /(\\begin\{(?:cases|aligned|matrix|pmatrix|bmatrix|vmatrix)\}[\s\S]*?\\end\{(?:cases|aligned|matrix|pmatrix|bmatrix|vmatrix)\})/g,
      '$$$1$$'
    )
    .replace(/(\\frac\{[^{}]+\}\{[^{}]+\})/g, '$$$1$$')
    .replace(/(\\sqrt(?:\[[^\]]+\])?\{[^{}]+\})/g, '$$$1$$')
    .replace(/(\\(?:widehat|overrightarrow|vec|overline|underline)\{[^{}]+\})/g, '$$$1$$')
    .replace(/(\\mathbb\{[RZNQC]\})/g, '$$$1$$')
    // Vectơ có dấu mũi tên kết hợp viết trần ngoài $...$: MN⃗, u⃗, n⃗₁
    .replace(/([A-Za-z0-9]{2,})\u20D7/g, '$$\\overrightarrow{$1}$$')
    .replace(/([A-Za-z0-9])\u20D7([₀-₉]+)/g, (_, sym: string, sub: string) => {
      const m = sub
        .split('')
        .map((c) => UNICODE_SUB_MAP[c] || c)
        .join('');
      return `$\\vec{${sym}}_{${m}}$`;
    })
    .replace(/([A-Za-z0-9])\u20D7/g, '$$\\vec{$1}$$')
    // Biến cố đối / số trung bình viết trần: Ē, x̄, P̄, ā, ā
    .replace(/([A-Za-z])\u0304/g, '$$\\overline{$1}$$')
    .replace(/\bā\b/g, '$\\overline{a}$')
    // Ký hiệu có chỉ số dưới Unicode viết trần: Q₁, Mₑ, x₀, Δ₁, CₛT
    .replace(/([A-Za-zΔΩ])([₀-₉ₐₑᵢₘₙₒₚᵣₛₜᵤᵥₓ]+)/g, (_, base: string, sub: string) => {
      const b = base === 'Δ' ? '\\Delta' : base === 'Ω' ? '\\Omega' : base;
      const m = sub
        .split('')
        .map((c) => UNICODE_SUB_MAP[c] || c)
        .join('');
      return `$${b}_{${m}}$`;
    })
    .replace(/(\d+)\s*°/g, '$$$1^\\circ$$')
    .replace(/([a-zA-Z0-9\)\}])\s*([²³⁴⁵⁶ⁿ])/g, (_, base: string, sup: string) => {
      return `$${base}^{${UNICODE_SUP_MAP[sup] || sup}}$`;
    })
    .replace(/∀/g, '$$\\forall$$')
    .replace(/∃/g, '$$\\exists$$')
    .replace(/∉/g, '$$\\notin$$')
    .replace(/∈/g, '$$\\in$$')
    .replace(/⊆/g, '$$\\subseteq$$')
    .replace(/⊂/g, '$$\\subset$$')
    .replace(/∪/g, '$$\\cup$$')
    .replace(/∩/g, '$$\\cap$$')
    .replace(/∅/g, '$$\\emptyset$$')
    .replace(/≤|⩽/g, '$$\\le$$')
    .replace(/≥|⩾/g, '$$\\ge$$')
    .replace(/≠/g, '$$\\neq$$')
    .replace(/≈/g, '$$\\approx$$')
    .replace(/±/g, '$$\\pm$$')
    .replace(/∞/g, '$$\\infty$$')
    .replace(/⊥/g, '$$\\perp$$')
    .replace(/∥/g, '$$\\parallel$$')
    .replace(/⇔|⟺/g, '$$\\Leftrightarrow$$')
    .replace(/⇒|⟹/g, '$$\\Rightarrow$$')
    .replace(/ℝ/g, '$$\\mathbb{R}$$')
    .replace(/ℤ/g, '$$\\mathbb{Z}$$')
    .replace(/ℕ/g, '$$\\mathbb{N}$$')
    .replace(/ℚ/g, '$$\\mathbb{Q}$$');

  // 4. Khôi phục các khối đã bảo vệ
  s = s.replace(/__SAVED_MATH_(\d+)__/g, (_, idxStr) => {
    return saved[parseInt(idxStr, 10)] || '';
  });

  return s;
}

const inlineKatexCache = new Map<string, string>();

export function renderLatexCached(cleanMath: string, isDisplay: boolean): string {
  const cacheKey = `${isDisplay ? 'D:' : 'I:'}${cleanMath}`;
  const cached = inlineKatexCache.get(cacheKey);
  if (cached !== undefined) {
    return cached;
  }
  const html = katex.renderToString(cleanMath, {
    displayMode: isDisplay,
    throwOnError: false,
    errorColor: 'currentColor',
    strict: false,
    trust: true,
    macros: KATEX_MACROS,
    output: 'htmlAndMathml',
  });
  inlineKatexCache.set(cacheKey, html);
  return html;
}

/**
 * Component hiển thị văn bản có chứa $...$ bằng KaTeX, không phụ thuộc TikzFigure (tránh circular import)
 */
export const InlineKatexText: React.FC<{ content: string; className?: string }> = React.memo(
  ({ content, className = '' }) => {
    const parts = useMemo(() => {
      if (!content) return [];
      const normalized = preprocessRawMathContent(content);
      const out: Array<{ type: 'text' | 'math'; value: string }> = [];
      const regex = /\$([\s\S]+?)\$/g;
      let lastIdx = 0;
      let m: RegExpExecArray | null;
      while ((m = regex.exec(normalized)) !== null) {
        if (m.index > lastIdx) {
          out.push({ type: 'text', value: normalized.slice(lastIdx, m.index) });
        }
        out.push({ type: 'math', value: m[1] });
        lastIdx = regex.lastIndex;
      }
      if (lastIdx < normalized.length) {
        out.push({ type: 'text', value: normalized.slice(lastIdx) });
      }
      return out;
    }, [content]);

    return (
      <span className={className}>
        {parts.map((p, idx) => {
          if (p.type === 'text') {
            return <React.Fragment key={idx}>{p.value}</React.Fragment>;
          }
          const clean = sanitizeLatexFormula(p.value);
          const html = renderLatexCached(clean, false);
          return (
            <span
              key={idx}
              className="inline-math mx-0.5 align-baseline"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          );
        })}
      </span>
    );
  }
);
