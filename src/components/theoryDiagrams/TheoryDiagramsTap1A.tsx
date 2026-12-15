import React from 'react';
import { SvgMath } from '../svgMath';

const MATH_SERIF = '"Times New Roman", Times, "KaTeX_Main", Georgia, serif';
const MATH_BB = '"KaTeX_AMS", "Cambria Math", "Times New Roman", serif';
const SANS_UI = 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
const SVG_CLS = 'w-full max-w-xl mx-auto h-auto select-none rounded-lg bg-white border border-slate-300 shadow-xs';

export const THEORY_TIKZ_TAP1A: Record<string, string> = {
  theory_bai2_subset_venn: `% Hình 1.1 & Quan hệ các tập hợp số (SGK Toán 10 Tập 1, trang 14–15)
\\begin{tikzpicture}[scale=1]
  % Biểu đồ Ven tập con T \\subset S
  \\draw[thick, fill=sky!10] (0,0) ellipse (1.8 and 1.15);
  \\draw[thick, fill=amber!20] (0.25,-0.05) ellipse (0.95 and 0.62);
  \\node at (-1.15,0.55) {$S$};
  \\node at (0.25,-0.05) {$T$};
  \\node[below] at (0,-1.35) {$T \\subset S$};
  % Quan hệ bao hàm N \\subset Z \\subset Q \\subset R
  \\draw[thick, fill=blue!6] (5.2,0) ellipse (2.1 and 1.25);
  \\draw[thick, fill=blue!12] (5.0,0) ellipse (1.6 and 0.95);
  \\draw[thick, fill=blue!20] (4.8,0) ellipse (1.1 and 0.65);
  \\draw[thick, fill=blue!30] (4.6,0) ellipse (0.55 and 0.35);
  \\node at (4.6,0) {$\\mathbb{N}$};
  \\node at (5.5,0) {$\\mathbb{Z}$};
  \\node at (6.2,0) {$\\mathbb{Q}$};
  \\node at (6.95,0) {$\\mathbb{R}$};
\\end{tikzpicture}`,

  theory_bai2_intervals_axis: `% Các tập con thường dùng của R biểu diễn trên trục số (SGK Toán 10 Tập 1, trang 16)
\\begin{tikzpicture}[>=stealth, scale=0.95]
  \\draw[->, thick] (0,3) -- (6.5,3); \\node at (1.8,3) {$($}; \\node at (4.6,3) {$)$};
  \\draw[very thick, blue] (1.8,3) -- (4.6,3);
  \\node[below] at (1.8,2.8) {$a$}; \\node[below] at (4.6,2.8) {$b$};
  \\node[left] at (-0.2,3) {$(a; b)$};
  \\draw[->, thick] (0,2) -- (6.5,2); \\node at (1.8,2) {$[$}; \\node at (4.6,2) {$]$};
  \\draw[very thick, blue] (1.8,2) -- (4.6,2);
  \\node[left] at (-0.2,2) {$[a; b]$};
  \\draw[->, thick] (0,1) -- (6.5,1); \\node at (1.8,1) {$[$}; \\node at (4.6,1) {$)$};
  \\draw[very thick, blue] (1.8,1) -- (4.6,1);
  \\node[left] at (-0.2,1) {$[a; b)$};
  \\draw[->, thick] (0,0) -- (6.5,0); \\node at (2.8,0) {$($};
  \\draw[very thick, blue] (2.8,0) -- (6.3,0);
  \\node[left] at (-0.2,0) {$(a; +\\infty)$};
\\end{tikzpicture}`,

  theory_bai2_set_ops_venn: `% Biểu đồ Ven các phép toán tập hợp (Hình 1.2 - 1.5, SGK Toán 10 Tập 1, trang 17–18)
\\begin{tikzpicture}[scale=0.85]
  % Giao S \\cap T
  \\begin{scope}[shift={(0,0)}]
    \\begin{scope}\\clip (-0.55,0) circle (0.95); \\fill[cyan!45] (0.55,0) circle (0.95); \\end{scope}
    \\draw[thick] (-0.55,0) circle (0.95) (0.55,0) circle (0.95);
    \\node at (-1.1,0.85) {$S$}; \\node at (1.1,0.85) {$T$};
    \\node[below] at (0,-1.15) {$S \\cap T$};
  \\end{scope}
  % Hợp S \\cup T
  \\begin{scope}[shift={(3.8,0)}]
    \\fill[cyan!35] (-0.55,0) circle (0.95) (0.55,0) circle (0.95);
    \\draw[thick] (-0.55,0) circle (0.95) (0.55,0) circle (0.95);
    \\node[below] at (0,-1.15) {$S \\cup T$};
  \\end{scope}
  % Hiệu S \\setminus T
  \\begin{scope}[shift={(7.6,0)}]
    \\fill[cyan!40] (-0.55,0) circle (0.95);
    \\fill[white] (0.55,0) circle (0.95);
    \\draw[thick] (-0.55,0) circle (0.95) (0.55,0) circle (0.95);
    \\node[below] at (0,-1.15) {$S \\setminus T$};
  \\end{scope}
  % Phần bù C_S T
  \\begin{scope}[shift={(11.4,0)}]
    \\fill[orange!35] (0,0) ellipse (1.25 and 0.9);
    \\fill[white] (0.2,0) ellipse (0.6 and 0.45);
    \\draw[thick] (0,0) ellipse (1.25 and 0.9) (0.2,0) ellipse (0.6 and 0.45);
    \\node[below] at (0,-1.15) {$C_S T\\;(T \\subset S)$};
  \\end{scope}
\\end{tikzpicture}`,

  theory_bai3_bpt_halfplane: `% Biểu diễn miền nghiệm BPT bậc nhất hai ẩn ax + by <= c (SGK Toán 10 Tập 1, trang 24)
\\begin{tikzpicture}[>=stealth, scale=0.9]
  \\fill[pattern=north east lines, pattern color=gray!60] (0,3.2) -- (3.8,3.2) -- (3.8,-0.8) -- (2.8,-0.8) -- (-0.4,2.4) -- cycle;
  \\draw[->, thick] (-1.2,0) -- (3.9,0) node[below] {$x$};
  \\draw[->, thick] (0,-1.0) -- (0,3.3) node[left] {$y$};
  \\draw[very thick, red] (-0.6,2.6) -- (2.8,-0.8) node[right] {$d: ax + by = c$};
  \\fill[blue] (0,0) circle (2pt) node[below left] {$O(0;0)$};
  \\node[blue] at (-0.6,-0.55) {Miền nghiệm};
\\end{tikzpicture}`,

  theory_bai4_system_feasible: `% Miền nghiệm đa giác OABC của hệ BPT bậc nhất hai ẩn (SGK Toán 10 Tập 1, trang 28)
\\begin{tikzpicture}[>=stealth, scale=0.85]
  \\fill[cyan!22] (0,0) -- (3,0) -- (2,2) -- (0,2.5) -- cycle;
  \\draw[->, thick] (-0.8,0) -- (4.8,0) node[below] {$x$};
  \\draw[->, thick] (0,-0.8) -- (0,3.8) node[left] {$y$};
  \\draw[thick, red] (-0.4,2.6) -- (4.2,1.45);
  \\draw[thick, blue] (1.2,3.6) -- (3.4,-0.8);
  \\draw[very thick, teal] (0,0) -- (3,0) -- (2,2) -- (0,2.5) -- cycle;
  \\foreach \\P/\\L in {(0,0)/O,(3,0)/A,(2,2)/B,(0,2.5)/C}
    \\fill \\P circle (2pt) node[above right] {$\\L$};
\\end{tikzpicture}`,

  theory_bai4_linear_opt: `% Tìm GTLN, GTNN của F(x;y) = ax + by tại các đỉnh miền đa giác (SGK Toán 10 Tập 1, trang 29)
\\begin{tikzpicture}[>=stealth, scale=0.9]
  \\fill[amber!20] (0,0) -- (3.2,0) -- (2.2,2.1) -- (0,2.6) -- cycle;
  \\draw[very thick, orange!80!black] (0,0) -- (3.2,0) -- (2.2,2.1) -- (0,2.6) -- cycle;
  \\draw[->, thick] (-0.7,0) -- (4.2,0) node[below] {$x$};
  \\draw[->, thick] (0,-0.7) -- (0,3.4) node[left] {$y$};
  \\draw[dashed, blue, thick] (0.5,3.2) -- (3.5,1.2) node[right] {$F(x;y)=\\max$};
  \\fill[red] (2.2,2.1) circle (2.5pt) node[above right] {$B(x_B; y_B)$};
\\end{tikzpicture}`,

  theory_bai5_unit_semicircle: `% Hình 3.1: Nửa đường tròn đơn vị xác định sin, cos góc alpha (SGK Toán 10 Tập 1, trang 33)
\\begin{tikzpicture}[>=stealth, scale=1.8]
  \\draw[->, thick] (-1.35,0) -- (1.45,0) node[below] {$x$};
  \\draw[->, thick] (0,-0.25) -- (0,1.35) node[left] {$y$};
  \\draw[very thick, red] (1,0) arc (0:180:1);
  \\coordinate (M) at (52:1);
  \\draw[thick, blue] (0,0) -- (M);
  \\draw[dashed, gray] (M) -- ({cos(52)},0) node[below] {$x_0 = \\cos\\alpha$};
  \\draw[dashed, gray] (M) -- (0,{sin(52)}) node[left] {$y_0 = \\sin\\alpha$};
  \\draw[thick, blue] (0.28,0) arc (0:52:0.28);
  \\node[blue] at (26:0.42) {$\\alpha$};
  \\fill[blue] (M) circle (1.3pt) node[above right] {$M(x_0; y_0)$};
  \\node[below right] at (1,0) {$1$}; \\node[below left] at (-1,0) {$-1$}; \\node[above right] at (0,1) {$1$};
\\end{tikzpicture}`,

  theory_bai5_supplementary_angles: `% Hình 3.3: Hai góc bù nhau alpha và 180^\\circ - alpha trên nửa đường tròn đơn vị (SGK Tập 1, trang 36)
\\begin{tikzpicture}[>=stealth, scale=1.8]
  \\draw[->, thick] (-1.35,0) -- (1.45,0) node[below] {$x$};
  \\draw[->, thick] (0,-0.25) -- (0,1.35) node[left] {$y$};
  \\draw[very thick, red] (1,0) arc (0:180:1);
  \\coordinate (M) at (42:1);
  \\coordinate (Mp) at (138:1);
  \\draw[thick, blue] (0,0) -- (M);
  \\draw[thick, orange!90!black] (0,0) -- (Mp);
  \\draw[dashed, gray] (Mp) -- (M);
  \\draw[dashed, gray] (M) -- ({cos(42)},0) node[below] {$x_0$};
  \\draw[dashed, gray] (Mp) -- ({-cos(42)},0) node[below] {$-x_0$};
  \\fill[blue] (M) circle (1.3pt) node[above right] {$M(x_0; y_0)$};
  \\fill[orange!90!black] (Mp) circle (1.3pt) node[above left] {$M'(-x_0; y_0)$};
\\end{tikzpicture}`,

  theory_bai6_cosine_triangle: `% Tam giác ABC minh hoạ Định lí côsin (SGK Toán 10 Tập 1, trang 38–39)
\\begin{tikzpicture}[scale=1]
  \\coordinate (B) at (0,0);
  \\coordinate (C) at (4.6,0);
  \\coordinate (A) at (1.5,2.6);
  \\draw[very thick] (B) -- (C) -- (A) -- cycle;
  \\node[below left] at (B) {$B$}; \\node[below right] at (C) {$C$}; \\node[above] at (A) {$A$};
  \\node[below] at (2.3,0) {$a$};
  \\node[above right] at (3.05,1.35) {$b$};
  \\node[above left] at (0.72,1.35) {$c$};
\\end{tikzpicture}`,

  theory_bai6_sine_circumcircle: `% Hình 3.7: Tam giác ABC nội tiếp đường tròn (O; R) — Định lí sin (SGK Tập 1, trang 39)
\\begin{tikzpicture}[scale=1.1]
  \\draw[thick, red] (0,0) circle (1.55);
  \\coordinate (A) at (110:1.55);
  \\coordinate (B) at (215:1.55);
  \\coordinate (C) at (-25:1.55);
  \\draw[very thick] (A) -- (B) -- (C) -- cycle;
  \\draw[dashed, blue] (0,0) -- (C) node[midway, above] {$R$};
  \\fill[blue] (0,0) circle (1.8pt) node[below] {$O$};
  \\node[above] at (A) {$A$}; \\node[below left] at (B) {$B$}; \\node[below right] at (C) {$C$};
\\end{tikzpicture}`,

  theory_bai6_solve_triangle_app: `% Ứng dụng giải tam giác đo khoảng cách qua sông (SGK Toán 10 Tập 1, trang 40)
\\begin{tikzpicture}[scale=1]
  \\fill[cyan!12] (-0.5,0.35) rectangle (5.2,1.85);
  \\coordinate (A) at (0.5,0.2);
  \\coordinate (C) at (4.5,0.2);
  \\coordinate (B) at (1.9,2.45);
  \\draw[very thick] (A) -- (C) -- (B) -- cycle;
  \\node[below left] at (A) {$A$}; \\node[below right] at (C) {$C$}; \\node[above] at (B) {$B$};
  \\node[below] at (2.5,0.15) {$b$ (đo trực tiếp)};
  \\node[left] at (1.05,1.4) {$c = ?$};
\\end{tikzpicture}`,

  theory_bai6_area_incircle: `% Tam giác ABC với đường cao h_a và đường tròn nội tiếp (I; r) (SGK Tập 1, trang 41)
\\begin{tikzpicture}[scale=1]
  \\coordinate (B) at (0,0);
  \\coordinate (C) at (4.8,0);
  \\coordinate (A) at (1.7,2.8);
  \\coordinate (H) at (1.7,0);
  \\draw[very thick] (B) -- (C) -- (A) -- cycle;
  \\draw[dashed, blue, thick] (A) -- (H) node[midway, left] {$h_a$};
  \\draw[thick, red] (1.98,0.88) circle (0.88);
  \\fill[red] (1.98,0.88) circle (1.5pt) node[above right] {$I$};
  \\draw[red, thick] (1.98,0.88) -- (1.98,0) node[midway, right] {$r$};
  \\node[below left] at (B) {$B$}; \\node[below right] at (C) {$C$}; \\node[above] at (A) {$A$};
\\end{tikzpicture}`,
};

export function renderTheoryDiagramTap1A(type: string): React.ReactNode | null {
  switch (type) {
    case 'theory_bai2_subset_venn':
      return (
        <svg viewBox="0 0 540 205" className={SVG_CLS}>
          {/* Panel trái: Hình 1.1 - Tập con T ⊂ S */}
          <ellipse cx="128" cy="96" rx="95" ry="62" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2.2" />
          <ellipse cx="144" cy="100" rx="52" ry="35" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
          <text x="58" y="70" fill="#0369a1" fontFamily={MATH_SERIF} fontSize="18" fontStyle="italic" fontWeight="bold">S</text>
          <text x="144" y="106" textAnchor="middle" fill="#b45309" fontFamily={MATH_SERIF} fontSize="18" fontStyle="italic" fontWeight="bold">T</text>
          <text x="128" y="180" textAnchor="middle" fill="#ea580c" fontFamily={SANS_UI} fontSize="12.5" fontWeight="bold">
            Hình 1.1: Biểu đồ Ven tập con T ⊂ S
          </text>

          {/* Đường phân cách */}
          <line x1="252" y1="22" x2="252" y2="186" stroke="#cbd5e1" strokeWidth="1.2" strokeDasharray="4 4" />

          {/* Panel phải: Quan hệ các tập hợp số N ⊂ Z ⊂ Q ⊂ R */}
          <ellipse cx="396" cy="96" rx="124" ry="68" fill="#eff6ff" stroke="#1d4ed8" strokeWidth="1.8" />
          <ellipse cx="378" cy="96" rx="94" ry="52" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.8" />
          <ellipse cx="360" cy="96" rx="64" ry="37" fill="#bfdbfe" stroke="#0284c7" strokeWidth="1.8" />
          <ellipse cx="342" cy="96" rx="34" ry="22" fill="#93c5fd" stroke="#0369a1" strokeWidth="2" />
          <text x="342" y="102" textAnchor="middle" fill="#0f172a" fontFamily={MATH_BB} fontSize="17" fontWeight="bold">ℕ</text>
          <text x="400" y="102" textAnchor="middle" fill="#0f172a" fontFamily={MATH_BB} fontSize="17" fontWeight="bold">ℤ</text>
          <text x="448" y="102" textAnchor="middle" fill="#0f172a" fontFamily={MATH_BB} fontSize="17" fontWeight="bold">ℚ</text>
          <text x="494" y="102" textAnchor="middle" fill="#0f172a" fontFamily={MATH_BB} fontSize="17" fontWeight="bold">ℝ</text>
          <text x="396" y="180" textAnchor="middle" fill="#0f172a" fontFamily={MATH_BB} fontSize="14.5" fontWeight="bold">
            ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ
          </text>
        </svg>
      );

    case 'theory_bai2_intervals_axis':
      return (
        <svg viewBox="0 0 560 255" className={SVG_CLS}>
          <defs>
            <marker id="t-b2-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#0f172a" />
            </marker>
            <pattern id="t-b2-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <line x1="0" y1="0" x2="0" y2="7" stroke="#94a3b8" strokeWidth="1.5" />
            </pattern>
          </defs>
          {[
            { label: 'Khoảng (a; b)', y: 34, lBr: '(', rBr: ')', lX: 255, rX: 420, hatchL: true, hatchR: true, showA: true, showB: true },
            { label: 'Đoạn [a; b]', y: 78, lBr: '[', rBr: ']', lX: 255, rX: 420, hatchL: true, hatchR: true, showA: true, showB: true },
            { label: 'Nửa khoảng [a; b)', y: 122, lBr: '[', rBr: ')', lX: 255, rX: 420, hatchL: true, hatchR: true, showA: true, showB: true },
            { label: 'Nửa khoảng (a; b]', y: 166, lBr: '(', rBr: ']', lX: 255, rX: 420, hatchL: true, hatchR: true, showA: true, showB: true },
            { label: 'Khoảng (a; +∞)', y: 210, lBr: '(', rBr: '', lX: 295, rX: 520, hatchL: true, hatchR: false, showA: true, showB: false },
          ].map((row, idx) => (
            <g key={idx}>
              <text x="16" y={row.y + 5} fill="#0f172a" fontFamily={SANS_UI} fontSize="13" fontWeight="bold">
                {row.label}
              </text>
              {/* Hatch discarded parts */}
              {row.hatchL && <rect x="165" y={row.y - 8} width={row.lX - 165} height="16" fill="url(#t-b2-hatch)" />}
              {row.hatchR && <rect x={row.rX} y={row.y - 8} width={522 - row.rX} height="16" fill="url(#t-b2-hatch)" />}
              {/* Axis line */}
              <line x1="160" y1={row.y} x2="536" y2={row.y} stroke="#0f172a" strokeWidth="1.5" markerEnd="url(#t-b2-ax)" />
              {/* Highlighted interval */}
              <line x1={row.lX} y1={row.y} x2={row.rX} y2={row.y} stroke="#dc2626" strokeWidth="3.5" />
              {/* Left bracket & label */}
              <text x={row.lX} y={row.y + 6} textAnchor="middle" fill="#dc2626" fontFamily={MATH_SERIF} fontSize="20" fontWeight="bold">
                {row.lBr}
              </text>
              {row.showA && (
                <text x={row.lX} y={row.y + 21} textAnchor="middle" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14" fontStyle="italic" fontWeight="bold">
                  a
                </text>
              )}
              {/* Right bracket & label */}
              {row.rBr && (
                <text x={row.rX} y={row.y + 6} textAnchor="middle" fill="#dc2626" fontFamily={MATH_SERIF} fontSize="20" fontWeight="bold">
                  {row.rBr}
                </text>
              )}
              {row.showB && (
                <text x={row.rX} y={row.y + 21} textAnchor="middle" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14" fontStyle="italic" fontWeight="bold">
                  b
                </text>
              )}
            </g>
          ))}
          <text x="280" y="247" textAnchor="middle" fill="#475569" fontFamily={SANS_UI} fontSize="11.5">
            Phần màu đỏ: thuộc tập hợp • Phần gạch chéo: bị loại bỏ • Ngoặc [ ] lấy đầu mút, ngoặc ( ) không lấy đầu mút
          </text>
        </svg>
      );

    case 'theory_bai2_set_ops_venn':
      return (
        <svg viewBox="0 0 560 225" className={SVG_CLS}>
          <defs>
            <clipPath id="t-b2-clip-s">
              <circle cx="52" cy="52" r="38" />
            </clipPath>
          </defs>
          {/* 1. S ∩ T */}
          <g transform="translate(8,10)">
            <rect x="0" y="0" width="128" height="198" rx="8" fill="#f8fafc" stroke="#e2e8f0" />
            <circle cx="48" cy="78" r="36" fill="#ffffff" stroke="#0f172a" strokeWidth="1.8" />
            <circle cx="80" cy="78" r="36" fill="#ffffff" stroke="#0f172a" strokeWidth="1.8" />
            <g transform="translate(-4,26)" clipPath="url(#t-b2-clip-s)">
              <circle cx="84" cy="52" r="38" fill="#38bdf8" opacity="0.75" />
            </g>
            <circle cx="48" cy="78" r="36" fill="none" stroke="#0f172a" strokeWidth="1.8" />
            <circle cx="80" cy="78" r="36" fill="none" stroke="#0f172a" strokeWidth="1.8" />
            <text x="24" y="42" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold">S</text>
            <text x="98" y="42" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold">T</text>
            <text x="64" y="145" textAnchor="middle" fill="#0284c7" fontFamily={MATH_SERIF} fontSize="16" fontWeight="bold">S ∩ T</text>
            <text x="64" y="166" textAnchor="middle" fill="#475569" fontFamily={SANS_UI} fontSize="11">Giao hai tập hợp</text>
            <text x="64" y="184" textAnchor="middle" fill="#ea580c" fontFamily={SANS_UI} fontSize="10.5" fontWeight="bold">Hình 1.2</text>
          </g>

          {/* 2. S ∪ T */}
          <g transform="translate(146,10)">
            <rect x="0" y="0" width="128" height="198" rx="8" fill="#f8fafc" stroke="#e2e8f0" />
            <circle cx="48" cy="78" r="36" fill="#38bdf8" opacity="0.55" />
            <circle cx="80" cy="78" r="36" fill="#38bdf8" opacity="0.55" />
            <circle cx="48" cy="78" r="36" fill="none" stroke="#0f172a" strokeWidth="1.8" />
            <circle cx="80" cy="78" r="36" fill="none" stroke="#0f172a" strokeWidth="1.8" />
            <text x="24" y="42" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold">S</text>
            <text x="98" y="42" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold">T</text>
            <text x="64" y="145" textAnchor="middle" fill="#0284c7" fontFamily={MATH_SERIF} fontSize="16" fontWeight="bold">S ∪ T</text>
            <text x="64" y="166" textAnchor="middle" fill="#475569" fontFamily={SANS_UI} fontSize="11">Hợp hai tập hợp</text>
            <text x="64" y="184" textAnchor="middle" fill="#ea580c" fontFamily={SANS_UI} fontSize="10.5" fontWeight="bold">Hình 1.3</text>
          </g>

          {/* 3. S \ T */}
          <g transform="translate(284,10)">
            <rect x="0" y="0" width="128" height="198" rx="8" fill="#f8fafc" stroke="#e2e8f0" />
            <circle cx="48" cy="78" r="36" fill="#38bdf8" opacity="0.65" />
            <circle cx="80" cy="78" r="36" fill="#ffffff" />
            <circle cx="48" cy="78" r="36" fill="none" stroke="#0f172a" strokeWidth="1.8" />
            <circle cx="80" cy="78" r="36" fill="none" stroke="#0f172a" strokeWidth="1.8" />
            <text x="24" y="42" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold">S</text>
            <text x="98" y="42" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold">T</text>
            <text x="64" y="145" textAnchor="middle" fill="#0284c7" fontFamily={MATH_SERIF} fontSize="16" fontWeight="bold">S \ T</text>
            <text x="64" y="166" textAnchor="middle" fill="#475569" fontFamily={SANS_UI} fontSize="11">Hiệu hai tập hợp</text>
            <text x="64" y="184" textAnchor="middle" fill="#ea580c" fontFamily={SANS_UI} fontSize="10.5" fontWeight="bold">Hình 1.4</text>
          </g>

          {/* 4. C_S T */}
          <g transform="translate(422,10)">
            <rect x="0" y="0" width="128" height="198" rx="8" fill="#f8fafc" stroke="#e2e8f0" />
            <ellipse cx="64" cy="78" rx="48" ry="36" fill="#fb923c" opacity="0.65" stroke="#0f172a" strokeWidth="1.8" />
            <ellipse cx="72" cy="80" rx="23" ry="18" fill="#ffffff" stroke="#0f172a" strokeWidth="1.8" />
            <text x="28" y="66" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold">S</text>
            <text x="72" y="85" textAnchor="middle" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold">T</text>
            <SvgMath x={64} y={145} textAnchor="middle" fill="#ea580c" fontFamily={MATH_SERIF} fontSize={15.5} fontWeight="bold" expr="C_S T (T ⊂ S)" />
            <text x="64" y="166" textAnchor="middle" fill="#475569" fontFamily={SANS_UI} fontSize="11">Phần bù của T trong S</text>
            <text x="64" y="184" textAnchor="middle" fill="#ea580c" fontFamily={SANS_UI} fontSize="10.5" fontWeight="bold">Hình 1.5</text>
          </g>
        </svg>
      );

    case 'theory_bai3_bpt_halfplane':
      return (
        <svg viewBox="0 0 460 255" className={SVG_CLS}>
          <defs>
            <marker id="t-b3-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#0f172a" />
            </marker>
            <pattern id="t-b3-hatch" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <line x1="0" y1="0" x2="0" y2="9" stroke="#94a3b8" strokeWidth="1.4" />
            </pattern>
          </defs>
          {/* Discarded half-plane (above line d: x + y = 2 -> passes (145, 75) and (295, 195)) */}
          <polygon points="95,35 415,35 415,232 342,232" fill="url(#t-b3-hatch)" />
          {/* Valid solution half-plane tint */}
          <polygon points="48,35 95,35 342,232 48,232" fill="#e0f2fe" opacity="0.55" />

          {/* Coordinate Axes: O at (145, 195) */}
          <line x1="48" y1="195" x2="418" y2="195" stroke="#0f172a" strokeWidth="1.8" markerEnd="url(#t-b3-ax)" />
          <line x1="145" y1="236" x2="145" y2="26" stroke="#0f172a" strokeWidth="1.8" markerEnd="url(#t-b3-ax)" />
          <text x="412" y="213" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">x</text>
          <text x="128" y="34" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">y</text>

          {/* Boundary line d: ax + by = c */}
          <line x1="95" y1="35" x2="342" y2="232" stroke="#dc2626" strokeWidth="2.6" />
          <text x="275" y="138" fill="#dc2626" fontFamily={MATH_SERIF} fontSize="15" fontWeight="bold">d: ax + by = c</text>

          {/* Intercept points */}
          <circle cx="145" cy="75" r="3.5" fill="#dc2626" />
          <circle cx="295" cy="195" r="3.5" fill="#dc2626" />

          {/* Test point O(0;0) / M0 */}
          <circle cx="145" cy="195" r="4" fill="#0284c7" />
          <text x="135" y="214" textAnchor="end" fill="#0284c7" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold">O(0; 0)</text>

          {/* Labels */}
          <rect x="62" y="118" width="122" height="40" rx="6" fill="#ffffff" fillOpacity="0.92" stroke="#0284c7" strokeWidth="1.2" />
          <text x="123" y="135" textAnchor="middle" fill="#0369a1" fontFamily={SANS_UI} fontSize="11.5" fontWeight="bold">Miền nghiệm</text>
          <text x="123" y="151" textAnchor="middle" fill="#0369a1" fontFamily={MATH_SERIF} fontSize="12.5">(kể cả bờ d)</text>

          <rect x="290" y="54" width="114" height="36" rx="6" fill="#ffffff" fillOpacity="0.92" stroke="#64748b" strokeWidth="1.2" />
          <text x="347" y="70" textAnchor="middle" fill="#475569" fontFamily={SANS_UI} fontSize="11" fontWeight="bold">Miền gạch bỏ</text>
          <text x="347" y="84" textAnchor="middle" fill="#64748b" fontFamily={SANS_UI} fontSize="10">(không thoả BPT)</text>
        </svg>
      );

    case 'theory_bai4_system_feasible':
      return (
        <svg viewBox="0 0 470 260" className={SVG_CLS}>
          <defs>
            <marker id="t-b4-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#0f172a" />
            </marker>
            <pattern id="t-b4-hatch" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <line x1="0" y1="0" x2="0" y2="9" stroke="#cbd5e1" strokeWidth="1.5" />
            </pattern>
          </defs>
          {/* Discarded region background */}
          <rect x="42" y="24" width="386" height="214" fill="url(#t-b4-hatch)" />

          {/* Feasible polygon O(100,200) - A(300,200) - B(240,105) - C(100,72) */}
          <polygon points="100,200 300,200 240,105 100,72" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2.6" />

          {/* Axes */}
          <line x1="42" y1="200" x2="424" y2="200" stroke="#0f172a" strokeWidth="1.8" markerEnd="url(#t-b4-ax)" />
          <line x1="100" y1="238" x2="100" y2="22" stroke="#0f172a" strokeWidth="1.8" markerEnd="url(#t-b4-ax)" />
          <text x="418" y="218" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">x</text>
          <text x="84" y="30" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">y</text>

          {/* Extended constraint lines d1, d2 */}
          <line x1="60" y1="62" x2="395" y2="142" stroke="#dc2626" strokeWidth="2" />
          <line x1="190" y1="26" x2="322" y2="235" stroke="#7c3aed" strokeWidth="2" />
          <SvgMath x={342} y={122} fill="#dc2626" fontFamily={MATH_SERIF} fontSize={14.5} fontStyle="italic" fontWeight="bold" expr="d_1" />
          <SvgMath x={208} y={46} fill="#7c3aed" fontFamily={MATH_SERIF} fontSize={14.5} fontStyle="italic" fontWeight="bold" expr="d_2" />

          {/* Vertices */}
          {[
            { x: 100, y: 200, label: 'O', dx: -14, dy: 16 },
            { x: 300, y: 200, label: 'A', dx: 6, dy: 17 },
            { x: 240, y: 105, label: 'B', dx: 9, dy: -6 },
            { x: 100, y: 72, label: 'C', dx: -16, dy: -4 },
          ].map((v) => (
            <g key={v.label}>
              <circle cx={v.x} cy={v.y} r="4.2" fill="#dc2626" stroke="#ffffff" strokeWidth="1.2" />
              <text x={v.x + v.dx} y={v.y + v.dy} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15.5" fontStyle="italic" fontWeight="bold">
                {v.label}
              </text>
            </g>
          ))}

          {/* Label inside feasible region */}
          <text x="178" y="148" textAnchor="middle" fill="#0369a1" fontFamily={SANS_UI} fontSize="12.5" fontWeight="bold">
            Miền nghiệm
          </text>
          <text x="178" y="165" textAnchor="middle" fill="#0369a1" fontFamily={SANS_UI} fontSize="11.5">
            (Tứ giác OABC)
          </text>
          <text x="345" y="185" fill="#475569" fontFamily={SANS_UI} fontSize="11">Phần bị gạch: loại</text>
        </svg>
      );

    case 'theory_bai4_linear_opt':
      return (
        <svg viewBox="0 0 470 250" className={SVG_CLS}>
          <defs>
            <marker id="t-b4o-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#0f172a" />
            </marker>
          </defs>
          {/* Axes */}
          <line x1="45" y1="205" x2="425" y2="205" stroke="#0f172a" strokeWidth="1.8" markerEnd="url(#t-b4o-ax)" />
          <line x1="95" y1="235" x2="95" y2="22" stroke="#0f172a" strokeWidth="1.8" markerEnd="url(#t-b4o-ax)" />
          <text x="418" y="223" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">x</text>
          <text x="79" y="30" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">y</text>

          {/* Convex polygon */}
          <polygon points="95,205 275,205 310,122 215,65 95,95" fill="#fef3c7" stroke="#d97706" strokeWidth="2.4" />

          {/* Level lines F(x;y) = const */}
          <line x1="125" y1="225" x2="295" y2="115" stroke="#94a3b8" strokeWidth="1.4" strokeDasharray="5 4" />
          <line x1="185" y1="220" x2="368" y2="88" stroke="#dc2626" strokeWidth="2.2" strokeDasharray="6 3" />
          <text x="328" y="96" fill="#dc2626" fontFamily={MATH_SERIF} fontSize="13.5" fontWeight="bold">F(x; y) = max</text>

          {/* Highlighted vertices */}
          {[
            { x: 95, y: 205, lbl: 'A_1', dx: -16, dy: 16, peak: false },
            { x: 275, y: 205, lbl: 'A_2', dx: 6, dy: 17, peak: false },
            { x: 310, y: 122, lbl: 'A_3 (Đỉnh đạt GTLN)', dx: 10, dy: 5, peak: true },
            { x: 215, y: 65, lbl: 'A_4', dx: 6, dy: -8, peak: false },
            { x: 95, y: 95, lbl: 'A_5', dx: -22, dy: 4, peak: false },
          ].map((v) => (
            <g key={v.lbl}>
              <circle cx={v.x} cy={v.y} r={v.peak ? 5.5 : 4} fill={v.peak ? '#dc2626' : '#0284c7'} stroke="#ffffff" strokeWidth="1.4" />
              <SvgMath x={v.x + v.dx} y={v.y + v.dy} fill={v.peak ? '#dc2626' : '#0f172a'} fontFamily={v.peak ? SANS_UI : MATH_SERIF} fontSize={v.peak ? 12 : 14.5} fontWeight="bold" expr={v.lbl} />
            </g>
          ))}
          <text x="195" y="148" textAnchor="middle" fill="#92400e" fontFamily={SANS_UI} fontSize="12" fontWeight="bold">
            Miền đa giác nghiệm
          </text>
        </svg>
      );

    case 'theory_bai5_unit_semicircle':
      return (
        <svg viewBox="0 0 460 250" className={SVG_CLS}>
          <defs>
            <marker id="t-b5-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#0f172a" />
            </marker>
          </defs>
          {/* Center O(230, 195), R = 140 */}
          <line x1="45" y1="195" x2="422" y2="195" stroke="#0f172a" strokeWidth="1.8" markerEnd="url(#t-b5-ax)" />
          <line x1="230" y1="225" x2="230" y2="24" stroke="#0f172a" strokeWidth="1.8" markerEnd="url(#t-b5-ax)" />
          <text x="415" y="213" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">x</text>
          <text x="214" y="32" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">y</text>

          {/* Unit semicircle */}
          <path d="M 90 195 A 140 140 0 0 1 370 195" fill="#fef2f2" fillOpacity="0.4" stroke="#dc2626" strokeWidth="2.5" />

          {/* Point M at angle 54 deg: cos54=0.5878 -> x=312.3; sin54=0.8090 -> y=81.7 */}
          <line x1="230" y1="195" x2="312.3" y2="81.7" stroke="#0284c7" strokeWidth="2.4" />
          {/* Dashed projections */}
          <line x1="312.3" y1="81.7" x2="312.3" y2="195" stroke="#64748b" strokeWidth="1.5" strokeDasharray="5 4" />
          <line x1="312.3" y1="81.7" x2="230" y2="81.7" stroke="#64748b" strokeWidth="1.5" strokeDasharray="5 4" />
          {/* Right angle ticks */}
          <polyline points="304,195 304,187 312.3,187" fill="none" stroke="#64748b" strokeWidth="1.2" />

          {/* Angle arc alpha */}
          <path d="M 268 195 A 38 38 0 0 0 252.3 164.3" fill="none" stroke="#0284c7" strokeWidth="1.8" />
          <text x="275" y="179" fill="#0284c7" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">α</text>

          {/* Points & labels */}
          <circle cx="312.3" cy="81.7" r="4.5" fill="#0284c7" stroke="#ffffff" strokeWidth="1.2" />
          <SvgMath x={320} y={76} fill="#0284c7" fontFamily={MATH_SERIF} fontSize={15.5} fontStyle="italic" fontWeight="bold" expr="M(x_0; y_0)" />

          <SvgMath x={312.3} y={214} textAnchor="middle" fill="#0f172a" fontFamily={MATH_SERIF} fontSize={14.5} fontWeight="bold" expr="x_0 = cos α" />
          <SvgMath x={222} y={86} textAnchor="end" fill="#0f172a" fontFamily={MATH_SERIF} fontSize={14.5} fontWeight="bold" expr="y_0 = sin α" />

          <text x="218" y="213" textAnchor="end" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold">O</text>
          <text x="374" y="213" fill="#dc2626" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold">1</text>
          <text x="86" y="213" textAnchor="end" fill="#dc2626" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold">−1</text>
          <text x="240" y="52" fill="#dc2626" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold">1</text>
          <text x="230" y="241" textAnchor="middle" fill="#ea580c" fontFamily={SANS_UI} fontSize="12" fontWeight="bold">
            Hình 3.1: Nửa đường tròn đơn vị (R = 1) xác định giá trị lượng giác của góc α
          </text>
        </svg>
      );

    case 'theory_bai5_supplementary_angles':
      return (
        <svg viewBox="0 0 470 250" className={SVG_CLS}>
          <defs>
            <marker id="t-b5s-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#0f172a" />
            </marker>
          </defs>
          {/* Center O(235, 195), R = 138 */}
          <line x1="45" y1="195" x2="428" y2="195" stroke="#0f172a" strokeWidth="1.8" markerEnd="url(#t-b5s-ax)" />
          <line x1="235" y1="224" x2="235" y2="22" stroke="#0f172a" strokeWidth="1.8" markerEnd="url(#t-b5s-ax)" />
          <text x="421" y="213" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">x</text>
          <text x="220" y="30" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">y</text>

          <path d="M 97 195 A 138 138 0 0 1 373 195" fill="none" stroke="#dc2626" strokeWidth="2.4" />

          {/* M at 40°: dx=105.7, dy=88.7 -> M(340.7, 106.3), M'(129.3, 106.3) */}
          <line x1="235" y1="195" x2="340.7" y2="106.3" stroke="#0284c7" strokeWidth="2.3" />
          <line x1="235" y1="195" x2="129.3" y2="106.3" stroke="#ea580c" strokeWidth="2.3" />

          {/* Symmetry dashed lines */}
          <line x1="129.3" y1="106.3" x2="340.7" y2="106.3" stroke="#64748b" strokeWidth="1.5" strokeDasharray="5 4" />
          <line x1="340.7" y1="106.3" x2="340.7" y2="195" stroke="#64748b" strokeWidth="1.4" strokeDasharray="4 4" />
          <line x1="129.3" y1="106.3" x2="129.3" y2="195" stroke="#64748b" strokeWidth="1.4" strokeDasharray="4 4" />

          {/* Angle arcs: alpha (blue) and 180-alpha (orange) */}
          <path d="M 273 195 A 38 38 0 0 0 264.1 170.6" fill="none" stroke="#0284c7" strokeWidth="1.8" />
          <text x="281" y="182" fill="#0284c7" fontFamily={MATH_SERIF} fontSize="15.5" fontStyle="italic" fontWeight="bold">α</text>

          <path d="M 289 195 A 54 54 0 0 0 193.6 160.3" fill="none" stroke="#ea580c" strokeWidth="1.6" />
          <text x="200" y="143" textAnchor="end" fill="#ea580c" fontFamily={MATH_SERIF} fontSize="13.5" fontWeight="bold">180° − α</text>

          {/* Points & labels */}
          <circle cx="340.7" cy="106.3" r="4.2" fill="#0284c7" />
          <circle cx="129.3" cy="106.3" r="4.2" fill="#ea580c" />
          <SvgMath x={348} y={102} fill="#0284c7" fontFamily={MATH_SERIF} fontSize={14.5} fontStyle="italic" fontWeight="bold" expr="M(x_0; y_0)" />
          <SvgMath x={122} y={102} textAnchor="end" fill="#ea580c" fontFamily={MATH_SERIF} fontSize={14.5} fontStyle="italic" fontWeight="bold" expr="M'(−x_0; y_0)" />

          <SvgMath x={340.7} y={213} textAnchor="middle" fill="#0284c7" fontFamily={MATH_SERIF} fontSize={14.5} fontWeight="bold" expr="x_0" />
          <SvgMath x={129.3} y={213} textAnchor="middle" fill="#ea580c" fontFamily={MATH_SERIF} fontSize={14.5} fontWeight="bold" expr="−x_0" />
          <SvgMath x={242} y={100} fill="#0f172a" fontFamily={MATH_SERIF} fontSize={14} fontWeight="bold" expr="y_0" />
          <text x="235" y="213" textAnchor="middle" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14.5" fontStyle="italic" fontWeight="bold">O</text>
          <text x="235" y="241" textAnchor="middle" fill="#ea580c" fontFamily={SANS_UI} fontSize="12" fontWeight="bold">
            Hình 3.3: M và M&apos; đối xứng qua Oy ⇒ sin(180° − α) = sin α, cos(180° − α) = −cos α
          </text>
        </svg>
      );

    case 'theory_bai6_cosine_triangle':
      return (
        <svg viewBox="0 0 440 225" className={SVG_CLS}>
          {/* Triangle A(165, 38), B(75, 185), C(365, 185) */}
          <polygon points="165,38 75,185 365,185" fill="#f0f9ff" stroke="#0f172a" strokeWidth="2.3" strokeLinejoin="round" />
          {/* Angle arcs at A, B, C */}
          <path d="M 149.2 63.8 A 30 30 0 0 0 189.1 55.8" fill="none" stroke="#dc2626" strokeWidth="1.8" />
          <path d="M 105 185 A 30 30 0 0 0 90.8 159.2" fill="none" stroke="#0284c7" strokeWidth="1.6" />
          <path d="M 339.2 165.8 A 32 32 0 0 0 333 185" fill="none" stroke="#059669" strokeWidth="1.6" />

          {/* Vertices */}
          <circle cx="165" cy="38" r="3.5" fill="#0f172a" />
          <circle cx="75" cy="185" r="3.5" fill="#0f172a" />
          <circle cx="365" cy="185" r="3.5" fill="#0f172a" />
          <text x="165" y="26" textAnchor="middle" fill="#dc2626" fontFamily={MATH_SERIF} fontSize="17" fontStyle="italic" fontWeight="bold">A</text>
          <text x="60" y="196" textAnchor="end" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="17" fontStyle="italic" fontWeight="bold">B</text>
          <text x="377" y="196" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="17" fontStyle="italic" fontWeight="bold">C</text>

          {/* Sides a, b, c */}
          <text x="220" y="205" textAnchor="middle" fill="#dc2626" fontFamily={MATH_SERIF} fontSize="17" fontStyle="italic" fontWeight="bold">a</text>
          <text x="278" y="103" fill="#0284c7" fontFamily={MATH_SERIF} fontSize="17" fontStyle="italic" fontWeight="bold">b</text>
          <text x="106" y="106" textAnchor="end" fill="#059669" fontFamily={MATH_SERIF} fontSize="17" fontStyle="italic" fontWeight="bold">c</text>

          {/* Formula badge */}
          <rect x="275" y="30" width="150" height="32" rx="6" fill="#fef2f2" stroke="#fca5a5" />
          <SvgMath x={350} y={51} textAnchor="middle" fill="#b91c1c" fontFamily={MATH_SERIF} fontSize={14.5} fontWeight="bold" expr="a^2 = b^2 + c^2 − 2bc cos A" />
        </svg>
      );

    case 'theory_bai6_sine_circumcircle':
      return (
        <svg viewBox="0 0 440 245" className={SVG_CLS}>
          {/* Circumcircle center O(210, 122), R = 92 */}
          <circle cx="210" cy="122" r="92" fill="#fffbeb" fillOpacity="0.45" stroke="#dc2626" strokeWidth="2.2" />
          {/* Vertices on circle: A(178, 35.7) [-110°], B(132.5, 171.5) [147°], C(294.7, 158.1) [23°] */}
          <polygon points="178,35.7 132.5,171.5 294.7,158.1" fill="#e0f2fe" fillOpacity="0.5" stroke="#0f172a" strokeWidth="2.2" strokeLinejoin="round" />

          {/* Radius OC */}
          <line x1="210" y1="122" x2="294.7" y2="158.1" stroke="#0284c7" strokeWidth="2" strokeDasharray="5 3" />
          <circle cx="210" cy="122" r="3.8" fill="#0284c7" />
          <text x="200" y="128" textAnchor="end" fill="#0284c7" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">O</text>
          <text x="256" y="133" fill="#0284c7" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">R</text>

          {/* Vertex labels */}
          <circle cx="178" cy="35.7" r="3.5" fill="#0f172a" />
          <circle cx="132.5" cy="171.5" r="3.5" fill="#0f172a" />
          <circle cx="294.7" cy="158.1" r="3.5" fill="#0f172a" />
          <text x="176" y="25" textAnchor="middle" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16.5" fontStyle="italic" fontWeight="bold">A</text>
          <text x="118" y="184" textAnchor="end" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16.5" fontStyle="italic" fontWeight="bold">B</text>
          <text x="307" y="168" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16.5" fontStyle="italic" fontWeight="bold">C</text>

          {/* Side labels */}
          <text x="215" y="182" textAnchor="middle" fill="#dc2626" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">a</text>
          <text x="249" y="88" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">b</text>
          <text x="143" y="102" textAnchor="end" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">c</text>

          <text x="220" y="234" textAnchor="middle" fill="#ea580c" fontFamily={SANS_UI} fontSize="12" fontWeight="bold">
            Hình 3.7: Đường tròn ngoại tiếp (O; R) của ΔABC — a / sin A = b / sin B = c / sin C = 2R
          </text>
        </svg>
      );

    case 'theory_bai6_solve_triangle_app':
      return (
        <svg viewBox="0 0 460 230" className={SVG_CLS}>
          {/* River band */}
          <rect x="24" y="68" width="412" height="96" fill="#bae6fd" opacity="0.55" />
          <path d="M 24 68 Q 127 58 230 68 T 436 68" fill="none" stroke="#0284c7" strokeWidth="1.5" />
          <path d="M 24 164 Q 127 174 230 164 T 436 164" fill="none" stroke="#0284c7" strokeWidth="1.5" />
          <text x="385" y="120" fill="#0369a1" fontFamily={SANS_UI} fontSize="12" fontStyle="italic">Dòng sông</text>

          {/* Points A(85, 178), C(335, 178), B(175, 44) */}
          <polygon points="85,178 335,178 175,44" fill="none" stroke="#0f172a" strokeWidth="2.3" strokeLinejoin="round" />
          <line x1="85" y1="178" x2="175" y2="44" stroke="#dc2626" strokeWidth="2.6" strokeDasharray="6 3" />

          {/* Angle arcs at A and C */}
          <path d="M 122 178 A 37 37 0 0 0 105.6 147.2" fill="none" stroke="#059669" strokeWidth="1.8" />
          <path d="M 304 152 A 40 40 0 0 0 295 178" fill="none" stroke="#059669" strokeWidth="1.8" />
          <text x="126" y="167" fill="#047857" fontFamily={MATH_SERIF} fontSize="14.5" fontStyle="italic" fontWeight="bold">α</text>
          <text x="285" y="169" textAnchor="end" fill="#047857" fontFamily={MATH_SERIF} fontSize="14.5" fontStyle="italic" fontWeight="bold">β</text>

          {/* Points & labels */}
          <circle cx="85" cy="178" r="4" fill="#0f172a" />
          <circle cx="335" cy="178" r="4" fill="#0f172a" />
          <circle cx="175" cy="44" r="4.2" fill="#dc2626" />
          <text x="72" y="190" textAnchor="end" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">A</text>
          <text x="348" y="190" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">C</text>
          <text x="175" y="33" textAnchor="middle" fill="#dc2626" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">B (Bờ bên kia)</text>

          <text x="210" y="197" textAnchor="middle" fill="#0f172a" fontFamily={SANS_UI} fontSize="12.5" fontWeight="bold">
            Đoạn đáy b = AC (đo trực tiếp)
          </text>
          <text x="115" y="106" textAnchor="end" fill="#dc2626" fontFamily={MATH_SERIF} fontSize="15.5" fontWeight="bold">AB = ?</text>
          <text x="230" y="219" textAnchor="middle" fill="#475569" fontFamily={SANS_UI} fontSize="11.5">
            Tìm góc B = 180° − (α + β), áp dụng Định lí sin: AB = b·sin β / sin B
          </text>
        </svg>
      );

    case 'theory_bai6_area_incircle':
      return (
        <svg viewBox="0 0 460 230" className={SVG_CLS}>
          {/* Triangle B(65,190), C(395,190), A(185,35) */}
          {/* Exact incenter calculation: a=330, b=sqrt(210^2+155^2)=261.008, c=sqrt(120^2+155^2)=196.023 */}
          {/* Perimeter P=787.031 -> Ix=(330*185+261.008*65+196.023*395)/787.031 = 197.5, Iy=(330*35+261.008*190+196.023*190)/787.031 = 125.0, r=65.0 */}
          <polygon points="185,35 65,190 395,190" fill="#f8fafc" stroke="#0f172a" strokeWidth="2.3" strokeLinejoin="round" />

          {/* Incircle (I; r) */}
          <circle cx="197.5" cy="125" r="65" fill="#fef2f2" fillOpacity="0.65" stroke="#dc2626" strokeWidth="2.1" />
          <line x1="197.5" y1="125" x2="197.5" y2="190" stroke="#dc2626" strokeWidth="1.9" />
          <polyline points="197.5,180 207.5,180 207.5,190" fill="none" stroke="#dc2626" strokeWidth="1.3" />
          <circle cx="197.5" cy="125" r="3.5" fill="#dc2626" />
          <text x="206" y="122" fill="#dc2626" fontFamily={MATH_SERIF} fontSize="15.5" fontStyle="italic" fontWeight="bold">I</text>
          <text x="205" y="163" fill="#dc2626" fontFamily={MATH_SERIF} fontSize="15.5" fontStyle="italic" fontWeight="bold">r</text>

          {/* Altitude AH = h_a */}
          <line x1="185" y1="35" x2="185" y2="190" stroke="#0284c7" strokeWidth="1.9" strokeDasharray="5 4" />
          <polyline points="175,190 175,180 185,180" fill="none" stroke="#0284c7" strokeWidth="1.3" />
          <SvgMath x={176} y={102} textAnchor="end" fill="#0284c7" fontFamily={MATH_SERIF} fontSize={15.5} fontStyle="italic" fontWeight="bold" expr="h_a" />
          <text x="180" y="207" textAnchor="middle" fill="#0284c7" fontFamily={MATH_SERIF} fontSize="14" fontStyle="italic" fontWeight="bold">H</text>

          {/* Vertices & side labels */}
          <text x="185" y="24" textAnchor="middle" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16.5" fontStyle="italic" fontWeight="bold">A</text>
          <text x="53" y="200" textAnchor="end" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16.5" fontStyle="italic" fontWeight="bold">B</text>
          <text x="406" y="200" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16.5" fontStyle="italic" fontWeight="bold">C</text>
          <text x="295" y="209" textAnchor="middle" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">a</text>
          <text x="305" y="106" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">b</text>
          <text x="112" y="106" textAnchor="end" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">c</text>

          <rect x="290" y="28" width="154" height="36" rx="6" fill="#eff6ff" stroke="#93c5fd" />
          <SvgMath x={367} y={51} textAnchor="middle" fill="#1d4ed8" fontFamily={MATH_SERIF} fontSize={14.5} fontWeight="bold" expr="S = (1/2)ah_a = pr" />
        </svg>
      );

    default:
      return null;
  }
}
