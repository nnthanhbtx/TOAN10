import React from 'react';
import { SvgMath } from '../svgMath';

const MATH_SERIF = '"Times New Roman", Times, "KaTeX_Main", Georgia, serif';
const SANS_UI = 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
const SVG_CLS = 'w-full max-w-xl mx-auto h-auto select-none rounded-lg bg-white border border-slate-300 shadow-xs';

export const THEORY_TIKZ_TAP1B: Record<string, string> = {
  theory_bai7_vector_def: `% Hình 4.2: Khái niệm vectơ AB và độ dài |AB| = AB (SGK Toán 10 Tập 1, trang 47)
\\begin{tikzpicture}[>=stealth, scale=1]
  \\draw[->, very thick, blue] (0,0) -- (3.6,1.3);
  \\fill[blue] (0,0) circle (2pt) node[below left] {$A$ (điểm đầu)};
  \\node[above right] at (3.6,1.3) {$B$ (điểm cuối)};
  \\node[above, sloped, blue] at (1.8,0.8) {$\\overrightarrow{AB}$};
  \\draw[->, very thick, red] (5.2,0.2) -- (7.6,1.1) node[midway, above] {$\\vec{a}$};
\\end{tikzpicture}`,

  theory_bai7_collinear_equal: `% Hình 4.5 - 4.7: Hai vectơ cùng phương, cùng hướng, ngược hướng và bằng nhau (SGK Tập 1, trang 48–49)
\\begin{tikzpicture}[>=stealth, scale=0.9]
  % Cùng hướng & ngược hướng
  \\draw[dashed, gray] (-0.3,1.2) -- (3.8,1.2);
  \\draw[->, very thick, blue] (0.2,1.2) -- (2.2,1.2) node[midway, above] {$\\vec{a}$};
  \\draw[dashed, gray] (-0.3,0.4) -- (3.8,0.4);
  \\draw[->, very thick, blue] (0.5,0.4) -- (2.9,0.4) node[midway, above] {$\\vec{b}$};
  \\draw[->, very thick, red] (3.4,-0.4) -- (1.2,-0.4) node[midway, below] {$\\vec{c}$};
  % Hình bình hành ABCD: AB = DC
  \\coordinate (A) at (5.5,-0.5); \\coordinate (B) at (8.2,-0.5);
  \\coordinate (D) at (6.4,1.2);  \\coordinate (C) at (9.1,1.2);
  \\draw[thick] (A) -- (D) (B) -- (C);
  \\draw[->, very thick, teal] (A) -- (B);
  \\draw[->, very thick, teal] (D) -- (C);
  \\node[below] at (7.3,-0.8) {$\\overrightarrow{AB} = \\overrightarrow{DC}$};
\\end{tikzpicture}`,

  theory_bai8_vector_sum: `% Hình 4.12 - 4.14: Quy tắc ba điểm và Quy tắc hình bình hành (SGK Toán 10 Tập 1, trang 52)
\\begin{tikzpicture}[>=stealth, scale=0.9]
  % Quy tắc 3 điểm
  \\coordinate (A) at (0,0); \\coordinate (B) at (2.2,1.8); \\coordinate (C) at (4.4,0.2);
  \\draw[->, very thick, blue] (A) -- (B);
  \\draw[->, very thick, teal] (B) -- (C);
  \\draw[->, very thick, red] (A) -- (C);
  \\node[below left] at (A) {$A$}; \\node[above] at (B) {$B$}; \\node[below right] at (C) {$C$};
  % Quy tắc hình bình hành
  \\coordinate (A1) at (6.0,0); \\coordinate (B1) at (8.7,0);
  \\coordinate (D1) at (6.9,1.8); \\coordinate (C1) at (9.6,1.8);
  \\draw[dashed, gray] (B1) -- (C1) -- (D1);
  \\draw[->, very thick, blue] (A1) -- (B1);
  \\draw[->, very thick, teal] (A1) -- (D1);
  \\draw[->, very thick, red] (A1) -- (C1);
\\end{tikzpicture}`,

  theory_bai8_vector_diff: `% Hình 4.16 - 4.17: Vectơ đối và Quy tắc hiệu OB - OA = AB (SGK Toán 10 Tập 1, trang 53)
\\begin{tikzpicture}[>=stealth, scale=0.9]
  \\draw[->, very thick, blue] (0,1.1) -- (2.8,1.1) node[midway, above] {$\\vec{a}$};
  \\draw[->, very thick, red] (2.8,0.2) -- (0,0.2) node[midway, below] {$-\\vec{a}$};
  \\coordinate (O) at (5.2,0); \\coordinate (A) at (8.2,0.2); \\coordinate (B) at (7.0,2.0);
  \\draw[->, very thick, blue] (O) -- (A);
  \\draw[->, very thick, teal] (O) -- (B);
  \\draw[->, very thick, red] (A) -- (B);
  \\node[below left] at (O) {$O$}; \\node[below right] at (A) {$A$}; \\node[above] at (B) {$B$};
\\end{tikzpicture}`,

  theory_bai9_scalar_mult: `% Hình 4.21: Tích của một vectơ với một số k > 0 và k < 0 (SGK Toán 10 Tập 1, trang 55)
\\begin{tikzpicture}[>=stealth, scale=0.95]
  \\draw[->, very thick, blue] (0,1.6) -- (2.0,1.6) node[midway, above] {$\\vec{a}$};
  \\draw[->, very thick, teal] (0,0.8) -- (4.0,0.8) node[midway, above] {$2\\vec{a}\\;(k = 2 > 0)$};
  \\draw[->, very thick, red] (3.0,0) -- (0,0) node[midway, below] {$-\\frac{3}{2}\\vec{a}\\;(k = -\\frac{3}{2} < 0)$};
\\end{tikzpicture}`,

  theory_bai9_midpoint_centroid: `% Hệ thức trung điểm I và trọng tâm G (SGK Toán 10 Tập 1, trang 57)
\\begin{tikzpicture}[>=stealth, scale=0.9]
  \\coordinate (O) at (0,0); \\coordinate (A) at (1.2,2.1); \\coordinate (B) at (3.6,1.3);
  \\coordinate (I) at (2.4,1.7);
  \\draw[thick] (A) -- (B);
  \\draw[->, thick, blue] (O) -- (A); \\draw[->, thick, blue] (O) -- (B);
  \\draw[->, very thick, red] (O) -- (I);
  \\coordinate (A2) at (6.5,2.2); \\coordinate (B2) at (5.2,0); \\coordinate (C2) at (8.6,0);
  \\coordinate (M2) at (6.9,0); \\coordinate (G2) at (6.77,0.73);
  \\draw[thick] (A2) -- (B2) -- (C2) -- cycle;
  \\draw[dashed, gray] (A2) -- (M2);
  \\fill[red] (G2) circle (2pt) node[right] {$G$};
\\end{tikzpicture}`,

  theory_bai10_coord_plane: `% Hình 4.30 - 4.31: Mặt phẳng toạ độ Oxy và toạ độ vectơ OM = x0 i + y0 j (SGK Tập 1, trang 60–61)
\\begin{tikzpicture}[>=stealth, scale=0.9]
  \\draw[->, thick] (-0.6,0) -- (4.4,0) node[below] {$x$};
  \\draw[->, thick] (0,-0.6) -- (0,3.2) node[left] {$y$};
  \\draw[->, very thick, red] (0,0) -- (1,0) node[below] {$\\vec{i}$};
  \\draw[->, very thick, red] (0,0) -- (0,1) node[left] {$\\vec{j}$};
  \\draw[->, very thick, blue] (0,0) -- (3.2,2.2) node[above right] {$M(x_0; y_0)$};
  \\draw[dashed, gray] (3.2,2.2) -- (3.2,0) node[below] {$x_0$};
  \\draw[dashed, gray] (3.2,2.2) -- (0,2.2) node[left] {$y_0$};
\\end{tikzpicture}`,

  theory_bai10_vector_mn: `% Biểu thức toạ độ vectơ MN và độ dài MN trên Oxy (SGK Toán 10 Tập 1, trang 63)
\\begin{tikzpicture}[>=stealth, scale=0.9]
  \\draw[->, thick] (-0.5,0) -- (4.8,0) node[below] {$x$};
  \\draw[->, thick] (0,-0.5) -- (0,3.2) node[left] {$y$};
  \\coordinate (M) at (1.1,0.9); \\coordinate (N) at (3.8,2.5);
  \\draw[->, very thick, blue] (M) -- (N);
  \\draw[dashed, gray] (M) -- (3.8,0.9) -- (N);
  \\fill[blue] (M) circle (2pt) node[left] {$M(x;y)$};
  \\fill[red] (N) circle (2pt) node[above] {$N(x';y')$};
\\end{tikzpicture}`,

  theory_bai11_vector_angle: `% Hình 4.39: Góc giữa hai vectơ (u, v) = BAC khi đưa về chung điểm đầu A (SGK Tập 1, trang 66)
\\begin{tikzpicture}[>=stealth, scale=0.95]
  \\coordinate (A) at (0,0); \\coordinate (B) at (2.8,0); \\coordinate (C) at (55:2.5);
  \\draw[->, very thick, blue] (A) -- (B) node[midway, below] {$\\vec{u}$};
  \\draw[->, very thick, red] (A) -- (C) node[midway, left] {$\\vec{v}$};
  \\draw[thick, orange] (0.7,0) arc (0:55:0.7);
  \\node[orange] at (27:1.05) {$(\\vec{u},\\vec{v})$};
  \\node[below left] at (A) {$A$}; \\node[right] at (B) {$B$}; \\node[above] at (C) {$C$};
\\end{tikzpicture}`,

  theory_bai11_dot_work: `% Hình 4.41: Công của lực F làm vật dịch chuyển theo vectơ MN (SGK Toán 10 Tập 1, trang 67)
\\begin{tikzpicture}[>=stealth, scale=0.95]
  \\draw[thick] (-0.5,0) -- (6.2,0);
  \\draw[fill=blue!15, thick] (0.5,0) rectangle (1.6,0.75);
  \\draw[dashed, fill=blue!5] (4.3,0) rectangle (5.4,0.75);
  \\draw[->, very thick, red] (1.05,0.4) -- (2.8,1.7) node[above right] {$\\vec{F}$};
  \\draw[->, very thick, blue] (1.05,0.4) -- (4.85,0.4) node[midway, below] {$\\overrightarrow{MN}$};
  \\draw[thick, orange] (1.85,0.4) arc (0:36:0.8);
  \\node[orange] at (2.05,0.68) {$\\alpha$};
\\end{tikzpicture}`,

  theory_bai12_approx_interval: `% Biểu diễn số đúng nằm trong đoạn [a - d; a + d] trên trục số (SGK Toán 10 Tập 1, trang 75)
\\begin{tikzpicture}[>=stealth, scale=1]
  \\draw[->, thick] (-3.5,0) -- (3.8,0);
  \\draw[very thick, blue] (-1.8,0) -- (1.8,0);
  \\node at (-1.8,0) {$[$}; \\node at (1.8,0) {$]$};
  \\fill[red] (0,0) circle (2.2pt) node[below=4pt] {$a$};
  \\node[below=4pt] at (-1.8,0) {$a - d$};
  \\node[below=4pt] at (1.8,0) {$a + d$};
  \\draw[<->, orange] (-1.8,0.45) -- (0,0.45) node[midway, above] {$d$};
  \\draw[<->, orange] (0,0.45) -- (1.8,0.45) node[midway, above] {$d$};
\\end{tikzpicture}`,

  theory_bai13_quartiles_bar: `% Sơ đồ tứ phân vị Q1, Q2, Q3 chia mẫu số liệu thành 4 phần 25% (SGK Toán 10 Tập 1, trang 80)
\\begin{tikzpicture}[scale=1]
  \\draw[thick, fill=sky!12] (0,0) rectangle (8,0.8);
  \\foreach \\x in {2,4,6} \\draw[very thick, red] (\\x,0) -- (\\x,0.8);
  \\foreach \\x/\\t in {1/25\\%,3/25\\%,5/25\\%,7/25\\%} \\node at (\\x,0.4) {\\t};
  \\node[below] at (0,0) {$x_{\\min}$};
  \\node[below, red] at (2,0) {$Q_1$};
  \\node[below, red] at (4,0) {$Q_2 = M_e$};
  \\node[below, red] at (6,0) {$Q_3$};
  \\node[below] at (8,0) {$x_{\\max}$};
\\end{tikzpicture}`,

  theory_bai14_boxplot_outliers: `% Biểu đồ hộp và hai ngưỡng giá trị bất thường (SGK Toán 10 Tập 1, trang 87)
\\begin{tikzpicture}[>=stealth, scale=0.9]
  \\draw[->, thick] (0,0) -- (10.5,0);
  \\draw[dashed, red] (1.4,0) -- (1.4,2.0) node[above] {$Q_1 - 1{,}5\\Delta_Q$};
  \\draw[dashed, red] (8.6,0) -- (8.6,2.0) node[above] {$Q_3 + 1{,}5\\Delta_Q$};
  \\draw[thick, blue] (2.4,1.0) -- (3.8,1.0) (6.2,1.0) -- (7.6,1.0);
  \\draw[thick, fill=cyan!25] (3.8,0.6) rectangle (6.2,1.4);
  \\draw[very thick, red] (5.1,0.6) -- (5.1,1.4);
  \\fill[red] (0.6,1.0) circle (2.5pt) (9.5,1.0) circle (2.5pt);
\\end{tikzpicture}`,
};

export function renderTheoryDiagramTap1B(type: string): React.ReactNode | null {
  switch (type) {
    case 'theory_bai7_vector_def':
      return (
        <svg viewBox="0 0 480 185" className={SVG_CLS}>
          <defs>
            <marker id="t-b7-bl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M 0 1.2 L 9.5 5 L 0 8.8 L 2.2 5 z" fill="#0284c7" />
            </marker>
            <marker id="t-b7-rd" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M 0 1.2 L 9.5 5 L 0 8.8 L 2.2 5 z" fill="#dc2626" />
            </marker>
          </defs>
          {/* Vector AB */}
          <line x1="65" y1="120" x2="245" y2="55" stroke="#0284c7" strokeWidth="2.8" markerEnd="url(#t-b7-bl)" />
          <circle cx="65" cy="120" r="4" fill="#0284c7" />
          <text x="58" y="142" textAnchor="middle" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">A</text>
          <text x="65" y="159" textAnchor="middle" fill="#475569" fontFamily={SANS_UI} fontSize="11">(Điểm đầu)</text>
          <text x="256" y="54" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">B</text>
          <text x="256" y="71" fill="#475569" fontFamily={SANS_UI} fontSize="11">(Điểm cuối)</text>
          <SvgMath x={148} y={72} fill="#0284c7" fontFamily={MATH_SERIF} fontSize={16} fontWeight="bold" expr="\overrightarrow{AB}" />

          {/* Vector a */}
          <line x1="322" y1="115" x2="435" y2="62" stroke="#dc2626" strokeWidth="2.8" markerEnd="url(#t-b7-rd)" />
          <SvgMath x={372} y={77} fill="#dc2626" fontFamily={MATH_SERIF} fontSize={17} fontStyle="italic" fontWeight="bold" expr="\vec{a}" />

          <SvgMath x={240} y={176} textAnchor="middle" fill="#ea580c" fontFamily={SANS_UI} fontSize={12} fontWeight="bold" expr="Hình 4.2: Vectơ \overrightarrow{AB} (độ dài |\overrightarrow{AB}| = AB) và vectơ \vec{a}" />
        </svg>
      );

    case 'theory_bai7_collinear_equal':
      return (
        <svg viewBox="0 0 540 205" className={SVG_CLS}>
          <defs>
            <marker id="t-b7c-bl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
              <path d="M 0 1.2 L 9.5 5 L 0 8.8 L 2.2 5 z" fill="#0284c7" />
            </marker>
            <marker id="t-b7c-rd" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
              <path d="M 0 1.2 L 9.5 5 L 0 8.8 L 2.2 5 z" fill="#dc2626" />
            </marker>
            <marker id="t-b7c-tl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
              <path d="M 0 1.2 L 9.5 5 L 0 8.8 L 2.2 5 z" fill="#0d9488" />
            </marker>
          </defs>
          {/* Left panel: Parallel lines (giá song song) */}
          <line x1="25" y1="52" x2="255" y2="52" stroke="#cbd5e1" strokeWidth="1.4" strokeDasharray="5 4" />
          <line x1="45" y1="52" x2="155" y2="52" stroke="#0284c7" strokeWidth="2.8" markerEnd="url(#t-b7c-bl)" />
          <SvgMath x={100} y={42} textAnchor="middle" fill="#0284c7" fontFamily={MATH_SERIF} fontSize={16} fontStyle="italic" fontWeight="bold" expr="\vec{a}" />

          <line x1="25" y1="98" x2="255" y2="98" stroke="#cbd5e1" strokeWidth="1.4" strokeDasharray="5 4" />
          <line x1="65" y1="98" x2="215" y2="98" stroke="#0284c7" strokeWidth="2.8" markerEnd="url(#t-b7c-bl)" />
          <SvgMath x={140} y={88} textAnchor="middle" fill="#0284c7" fontFamily={MATH_SERIF} fontSize={16} fontStyle="italic" fontWeight="bold" expr="\vec{b}" />

          <line x1="25" y1="142" x2="255" y2="142" stroke="#cbd5e1" strokeWidth="1.4" strokeDasharray="5 4" />
          <line x1="210" y1="142" x2="82" y2="142" stroke="#dc2626" strokeWidth="2.8" markerEnd="url(#t-b7c-rd)" />
          <SvgMath x={148} y={132} textAnchor="middle" fill="#dc2626" fontFamily={MATH_SERIF} fontSize={16} fontStyle="italic" fontWeight="bold" expr="\vec{c}" />

          <SvgMath x={140} y={175} textAnchor="middle" fill="#0f172a" fontFamily={SANS_UI} fontSize={11.5} fontWeight="bold" expr="\vec{a}, \vec{b} cùng hướng; \vec{a}, \vec{c} ngược hướng" />
          <text x="140" y="192" textAnchor="middle" fill="#64748b" fontFamily={SANS_UI} fontSize="10.5">
            (Cả 3 vectơ cùng phương vì có giá song song)
          </text>

          {/* Divider */}
          <line x1="274" y1="20" x2="274" y2="190" stroke="#cbd5e1" strokeWidth="1.2" strokeDasharray="4 4" />

          {/* Right panel: Parallelogram ABCD -> AB = DC */}
          <polygon points="305,142 455,142 495,58 345,58" fill="#f0fdfa" stroke="#94a3b8" strokeWidth="1.6" />
          <line x1="305" y1="142" x2="452" y2="142" stroke="#0d9488" strokeWidth="3" markerEnd="url(#t-b7c-tl)" />
          <line x1="345" y1="58" x2="492" y2="58" stroke="#0d9488" strokeWidth="3" markerEnd="url(#t-b7c-tl)" />
          <text x="295" y="156" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15.5" fontStyle="italic" fontWeight="bold">A</text>
          <text x="458" y="156" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15.5" fontStyle="italic" fontWeight="bold">B</text>
          <text x="500" y="54" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15.5" fontStyle="italic" fontWeight="bold">C</text>
          <text x="332" y="54" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15.5" fontStyle="italic" fontWeight="bold">D</text>
          <SvgMath x={405} y={176} textAnchor="middle" fill="#0f766e" fontFamily={MATH_SERIF} fontSize={15.5} fontWeight="bold" expr="\overrightarrow{AB} = \overrightarrow{DC}" />
          <text x="405" y="193" textAnchor="middle" fill="#64748b" fontFamily={SANS_UI} fontSize="10.5">
            (Cùng độ dài và cùng hướng)
          </text>
        </svg>
      );

    case 'theory_bai8_vector_sum':
      return (
        <svg viewBox="0 0 550 215" className={SVG_CLS}>
          <defs>
            <marker id="t-b8-bl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
              <path d="M 0 1.2 L 9.5 5 L 0 8.8 L 2.2 5 z" fill="#0284c7" />
            </marker>
            <marker id="t-b8-tl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
              <path d="M 0 1.2 L 9.5 5 L 0 8.8 L 2.2 5 z" fill="#0d9488" />
            </marker>
            <marker id="t-b8-rd" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
              <path d="M 0 1.2 L 9.5 5 L 0 8.8 L 2.2 5 z" fill="#dc2626" />
            </marker>
          </defs>
          {/* Left: Quy tắc 3 điểm A(45,148), B(130,45), C(240,128) */}
          <line x1="45" y1="148" x2="128" y2="47" stroke="#0284c7" strokeWidth="2.6" markerEnd="url(#t-b8-bl)" />
          <line x1="130" y1="45" x2="238" y2="126" stroke="#0d9488" strokeWidth="2.6" markerEnd="url(#t-b8-tl)" />
          <line x1="45" y1="148" x2="237" y2="128" stroke="#dc2626" strokeWidth="2.8" markerEnd="url(#t-b8-rd)" />
          <text x="33" y="156" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">A</text>
          <text x="128" y="34" textAnchor="middle" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">B</text>
          <text x="246" y="136" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">C</text>
          <SvgMath x={140} y={182} textAnchor="middle" fill="#dc2626" fontFamily={MATH_SERIF} fontSize={15.5} fontWeight="bold" expr="\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}" />
          <text x="140" y="201" textAnchor="middle" fill="#ea580c" fontFamily={SANS_UI} fontSize="11.5" fontWeight="bold">a) Quy tắc ba điểm</text>

          {/* Divider */}
          <line x1="274" y1="20" x2="274" y2="198" stroke="#cbd5e1" strokeWidth="1.2" strokeDasharray="4 4" />

          {/* Right: Quy tắc hình bình hành A(308,148), B(445,148), D(358,52), C(495,52) */}
          <line x1="445" y1="148" x2="495" y2="52" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="5 4" />
          <line x1="358" y1="52" x2="495" y2="52" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="5 4" />
          <line x1="308" y1="148" x2="442" y2="148" stroke="#0284c7" strokeWidth="2.6" markerEnd="url(#t-b8-bl)" />
          <line x1="308" y1="148" x2="356" y2="54" stroke="#0d9488" strokeWidth="2.6" markerEnd="url(#t-b8-tl)" />
          <line x1="308" y1="148" x2="492" y2="54" stroke="#dc2626" strokeWidth="2.8" markerEnd="url(#t-b8-rd)" />
          <text x="296" y="158" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">A</text>
          <text x="450" y="158" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">B</text>
          <text x="502" y="52" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">C</text>
          <text x="348" y="45" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">D</text>
          <SvgMath x={412} y={182} textAnchor="middle" fill="#dc2626" fontFamily={MATH_SERIF} fontSize={15.5} fontWeight="bold" expr="\overrightarrow{AB} + \overrightarrow{AD} = \overrightarrow{AC}" />
          <text x="412" y="201" textAnchor="middle" fill="#ea580c" fontFamily={SANS_UI} fontSize="11.5" fontWeight="bold">b) Quy tắc hình bình hành</text>
        </svg>
      );

    case 'theory_bai8_vector_diff':
      return (
        <svg viewBox="0 0 540 205" className={SVG_CLS}>
          <defs>
            <marker id="t-b8d-bl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
              <path d="M 0 1.2 L 9.5 5 L 0 8.8 L 2.2 5 z" fill="#0284c7" />
            </marker>
            <marker id="t-b8d-tl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
              <path d="M 0 1.2 L 9.5 5 L 0 8.8 L 2.2 5 z" fill="#0d9488" />
            </marker>
            <marker id="t-b8d-rd" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
              <path d="M 0 1.2 L 9.5 5 L 0 8.8 L 2.2 5 z" fill="#dc2626" />
            </marker>
          </defs>
          {/* Left: Vectơ đối */}
          <line x1="55" y1="70" x2="205" y2="70" stroke="#0284c7" strokeWidth="2.8" markerEnd="url(#t-b8d-bl)" />
          <SvgMath x={130} y={58} textAnchor="middle" fill="#0284c7" fontFamily={MATH_SERIF} fontSize={16.5} fontStyle="italic" fontWeight="bold" expr="\vec{a}" />

          <line x1="205" y1="115" x2="55" y2="115" stroke="#dc2626" strokeWidth="2.8" markerEnd="url(#t-b8d-rd)" />
          <SvgMath x={130} y={138} textAnchor="middle" fill="#dc2626" fontFamily={MATH_SERIF} fontSize={16.5} fontStyle="italic" fontWeight="bold" expr="−\vec{a}" />

          <SvgMath x={130} y={172} textAnchor="middle" fill="#0f172a" fontFamily={MATH_SERIF} fontSize={14.5} fontWeight="bold" expr="\vec{a} + (−\vec{a}) = \vec{0}" />
          <text x="130" y="191" textAnchor="middle" fill="#ea580c" fontFamily={SANS_UI} fontSize="11.5" fontWeight="bold">a) Hai vectơ đối nhau</text>

          <line x1="258" y1="20" x2="258" y2="190" stroke="#cbd5e1" strokeWidth="1.2" strokeDasharray="4 4" />

          {/* Right: Quy tắc hiệu O(298,145), A(472,145), B(412,42) */}
          <line x1="298" y1="145" x2="468" y2="145" stroke="#0284c7" strokeWidth="2.6" markerEnd="url(#t-b8d-bl)" />
          <line x1="298" y1="145" x2="410" y2="45" stroke="#0d9488" strokeWidth="2.6" markerEnd="url(#t-b8d-tl)" />
          <line x1="472" y1="145" x2="414" y2="46" stroke="#dc2626" strokeWidth="2.8" markerEnd="url(#t-b8d-rd)" />
          <text x="285" y="155" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">O</text>
          <text x="480" y="155" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">A</text>
          <text x="412" y="32" textAnchor="middle" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">B</text>
          <SvgMath x={398} y={174} textAnchor="middle" fill="#dc2626" fontFamily={MATH_SERIF} fontSize={15.5} fontWeight="bold" expr="\overrightarrow{OB} − \overrightarrow{OA} = \overrightarrow{AB}" />
          <text x="398" y="192" textAnchor="middle" fill="#ea580c" fontFamily={SANS_UI} fontSize="11.5" fontWeight="bold">b) Quy tắc hiệu (chung điểm đầu O)</text>
        </svg>
      );

    case 'theory_bai9_scalar_mult':
      return (
        <svg viewBox="0 0 500 195" className={SVG_CLS}>
          <defs>
            <marker id="t-b9-bl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
              <path d="M 0 1.2 L 9.5 5 L 0 8.8 L 2.2 5 z" fill="#0284c7" />
            </marker>
            <marker id="t-b9-tl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
              <path d="M 0 1.2 L 9.5 5 L 0 8.8 L 2.2 5 z" fill="#0d9488" />
            </marker>
            <marker id="t-b9-rd" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
              <path d="M 0 1.2 L 9.5 5 L 0 8.8 L 2.2 5 z" fill="#dc2626" />
            </marker>
          </defs>
          {/* Unit grid reference ticks (each 100px = |a|) */}
          <line x1="65" y1="22" x2="65" y2="160" stroke="#e2e8f0" strokeWidth="1.2" strokeDasharray="3 3" />
          <line x1="165" y1="22" x2="165" y2="160" stroke="#e2e8f0" strokeWidth="1.2" strokeDasharray="3 3" />
          <line x1="265" y1="22" x2="265" y2="160" stroke="#e2e8f0" strokeWidth="1.2" strokeDasharray="3 3" />

          {/* a */}
          <line x1="65" y1="44" x2="165" y2="44" stroke="#0284c7" strokeWidth="3" markerEnd="url(#t-b9-bl)" />
          <SvgMath x={115} y={34} textAnchor="middle" fill="#0284c7" fontFamily={MATH_SERIF} fontSize={16} fontStyle="italic" fontWeight="bold" expr="\vec{a}" />
          <SvgMath x={295} y={49} fill="#334155" fontFamily={SANS_UI} fontSize={12} fontWeight="normal" expr="Vectơ gốc \vec{a} ≠ \vec{0}" />

          {/* 2a */}
          <line x1="65" y1="92" x2="265" y2="92" stroke="#0d9488" strokeWidth="3" markerEnd="url(#t-b9-tl)" />
          <SvgMath x={165} y={81} textAnchor="middle" fill="#0d9488" fontFamily={MATH_SERIF} fontSize={16} fontWeight="bold" expr="2\vec{a}" />
          <text x="295" y="97" fill="#0f766e" fontFamily={SANS_UI} fontSize="12" fontWeight="bold">k = 2 &gt; 0: cùng hướng, dài gấp 2</text>

          {/* -1.5a */}
          <line x1="215" y1="142" x2="65" y2="142" stroke="#dc2626" strokeWidth="3" markerEnd="url(#t-b9-rd)" />
          <SvgMath x={140} y={131} textAnchor="middle" fill="#dc2626" fontFamily={MATH_SERIF} fontSize={16} fontWeight="bold" expr="−(3/2)\vec{a}" />
          <text x="295" y="147" fill="#b91c1c" fontFamily={SANS_UI} fontSize="12" fontWeight="bold">k = −3/2 &lt; 0: ngược hướng, dài gấp 1,5</text>

          <SvgMath x={250} y={182} textAnchor="middle" fill="#ea580c" fontFamily={SANS_UI} fontSize={12} fontWeight="bold" expr="Hình 4.21: Minh hoạ tích k·\vec{a} với k > 0 và k < 0" />
        </svg>
      );

    case 'theory_bai9_midpoint_centroid':
      return (
        <svg viewBox="0 0 540 215" className={SVG_CLS}>
          <defs>
            <marker id="t-b9m-bl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
              <path d="M 0 1.2 L 9.5 5 L 0 8.8 L 2.2 5 z" fill="#0284c7" />
            </marker>
            <marker id="t-b9m-rd" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
              <path d="M 0 1.2 L 9.5 5 L 0 8.8 L 2.2 5 z" fill="#dc2626" />
            </marker>
          </defs>
          {/* Left: Trung điểm I of AB with point O(50,152), A(100,45), B(232,115), I(166,80) */}
          <line x1="100" y1="45" x2="232" y2="115" stroke="#0f172a" strokeWidth="2" />
          <line x1="50" y1="152" x2="99" y2="48" stroke="#0284c7" strokeWidth="2.2" markerEnd="url(#t-b9m-bl)" />
          <line x1="50" y1="152" x2="229" y2="116" stroke="#0284c7" strokeWidth="2.2" markerEnd="url(#t-b9m-bl)" />
          <line x1="50" y1="152" x2="164" y2="82" stroke="#dc2626" strokeWidth="2.6" markerEnd="url(#t-b9m-rd)" />
          <circle cx="166" cy="80" r="3.8" fill="#dc2626" />
          <text x="38" y="160" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15.5" fontStyle="italic" fontWeight="bold">O</text>
          <text x="95" y="36" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15.5" fontStyle="italic" fontWeight="bold">A</text>
          <text x="238" y="122" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15.5" fontStyle="italic" fontWeight="bold">B</text>
          <text x="172" y="74" fill="#dc2626" fontFamily={MATH_SERIF} fontSize="15.5" fontStyle="italic" fontWeight="bold">I</text>
          <SvgMath x={135} y={182} textAnchor="middle" fill="#dc2626" fontFamily={MATH_SERIF} fontSize={14.5} fontWeight="bold" expr="\overrightarrow{OA} + \overrightarrow{OB} = 2\overrightarrow{OI}" />
          <text x="135" y="201" textAnchor="middle" fill="#ea580c" fontFamily={SANS_UI} fontSize="11.5" fontWeight="bold">a) Trung điểm I của AB</text>

          <line x1="268" y1="20" x2="268" y2="196" stroke="#cbd5e1" strokeWidth="1.2" strokeDasharray="4 4" />

          {/* Right: Trọng tâm G of ΔABC: A(395,35), B(305,152), C(505,152), M(405,152), G(401.7,113) */}
          <polygon points="395,35 305,152 505,152" fill="#f8fafc" stroke="#0f172a" strokeWidth="2.1" strokeLinejoin="round" />
          <line x1="395" y1="35" x2="405" y2="152" stroke="#64748b" strokeWidth="1.6" strokeDasharray="4 3" />
          <line x1="305" y1="152" x2="450" y2="93.5" stroke="#94a3b8" strokeWidth="1.3" strokeDasharray="4 3" />
          <line x1="395" y1="35" x2="401.5" y2="110" stroke="#dc2626" strokeWidth="2.6" markerEnd="url(#t-b9m-rd)" />
          <circle cx="401.7" cy="113" r="4.2" fill="#dc2626" />
          <text x="395" y="24" textAnchor="middle" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15.5" fontStyle="italic" fontWeight="bold">A</text>
          <text x="293" y="160" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15.5" fontStyle="italic" fontWeight="bold">B</text>
          <text x="511" y="160" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15.5" fontStyle="italic" fontWeight="bold">C</text>
          <text x="405" y="168" textAnchor="middle" fill="#475569" fontFamily={MATH_SERIF} fontSize="14" fontStyle="italic" fontWeight="bold">M</text>
          <text x="412" y="118" fill="#dc2626" fontFamily={MATH_SERIF} fontSize="15.5" fontStyle="italic" fontWeight="bold">G</text>
          <SvgMath x={405} y={185} textAnchor="middle" fill="#dc2626" fontFamily={MATH_SERIF} fontSize={14.5} fontWeight="bold" expr="\overrightarrow{GA} + \overrightarrow{GB} + \overrightarrow{GC} = \vec{0}" />
          <SvgMath x={405} y={202} textAnchor="middle" fill="#ea580c" fontFamily={SANS_UI} fontSize={11.5} fontWeight="bold" expr="b) Trọng tâm G (\overrightarrow{AG} = (2/3)\overrightarrow{AM})" />
        </svg>
      );

    case 'theory_bai10_coord_plane':
      return (
        <svg viewBox="0 0 460 250" className={SVG_CLS}>
          <defs>
            <marker id="t-b10-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#0f172a" />
            </marker>
            <marker id="t-b10-rd" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
              <path d="M 0 1.2 L 9.5 5 L 0 8.8 L 2.2 5 z" fill="#dc2626" />
            </marker>
            <marker id="t-b10-bl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
              <path d="M 0 1.2 L 9.5 5 L 0 8.8 L 2.2 5 z" fill="#0284c7" />
            </marker>
          </defs>
          {/* Grid */}
          {[140, 200, 260, 320, 380].map((x) => (
            <line key={x} x1={x} y1="26" x2={x} y2="215" stroke="#f1f5f9" strokeWidth="1" />
          ))}
          {[60, 100, 140, 180].map((y) => (
            <line key={y} x1="48" y1={y} x2="418" y2={y} stroke="#f1f5f9" strokeWidth="1" />
          ))}

          {/* Axes: O(100, 190), unit=60px */}
          <line x1="45" y1="190" x2="418" y2="190" stroke="#0f172a" strokeWidth="1.8" markerEnd="url(#t-b10-ax)" />
          <line x1="100" y1="226" x2="100" y2="24" stroke="#0f172a" strokeWidth="1.8" markerEnd="url(#t-b10-ax)" />
          <text x="412" y="209" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">x</text>
          <text x="84" y="32" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">y</text>
          <text x="84" y="209" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15.5" fontStyle="italic" fontWeight="bold">O</text>

          {/* Unit vectors i and j */}
          <line x1="100" y1="190" x2="158" y2="190" stroke="#dc2626" strokeWidth="3.2" markerEnd="url(#t-b10-rd)" />
          <line x1="100" y1="190" x2="100" y2="132" stroke="#dc2626" strokeWidth="3.2" markerEnd="url(#t-b10-rd)" />
          <SvgMath x={130} y={209} textAnchor="middle" fill="#dc2626" fontFamily={MATH_SERIF} fontSize={16} fontStyle="italic" fontWeight="bold" expr="\vec{i}" />
          <SvgMath x={84} y={162} textAnchor="end" fill="#dc2626" fontFamily={MATH_SERIF} fontSize={16} fontStyle="italic" fontWeight="bold" expr="\vec{j}" />

          {/* Vector OM to M(320, 72) */}
          <line x1="320" y1="72" x2="320" y2="190" stroke="#64748b" strokeWidth="1.5" strokeDasharray="5 4" />
          <line x1="320" y1="72" x2="100" y2="72" stroke="#64748b" strokeWidth="1.5" strokeDasharray="5 4" />
          <line x1="100" y1="190" x2="316" y2="74" stroke="#0284c7" strokeWidth="2.8" markerEnd="url(#t-b10-bl)" />
          <circle cx="320" cy="72" r="4" fill="#0284c7" />
          <SvgMath x={328} y={68} fill="#0284c7" fontFamily={MATH_SERIF} fontSize={15.5} fontStyle="italic" fontWeight="bold" expr="M(x_0; y_0)" />
          <SvgMath x={320} y={209} textAnchor="middle" fill="#0f172a" fontFamily={MATH_SERIF} fontSize={15} fontStyle="italic" fontWeight="bold" expr="x_0" />
          <SvgMath x={90} y={77} textAnchor="end" fill="#0f172a" fontFamily={MATH_SERIF} fontSize={15} fontStyle="italic" fontWeight="bold" expr="y_0" />

          <rect x="212" y="138" width="190" height="32" rx="6" fill="#eff6ff" stroke="#93c5fd" />
          <SvgMath x={307} y={159} textAnchor="middle" fill="#1d4ed8" fontFamily={MATH_SERIF} fontSize={14.5} fontWeight="bold" expr="\overrightarrow{OM} = x_0\vec{i} + y_0\vec{j} = (x_0; y_0)" />
        </svg>
      );

    case 'theory_bai10_vector_mn':
      return (
        <svg viewBox="0 0 470 250" className={SVG_CLS}>
          <defs>
            <marker id="t-b10m-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#0f172a" />
            </marker>
            <marker id="t-b10m-bl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M 0 1.2 L 9.5 5 L 0 8.8 L 2.2 5 z" fill="#0284c7" />
            </marker>
          </defs>
          {/* Axes O(78, 195) */}
          <line x1="42" y1="195" x2="432" y2="195" stroke="#0f172a" strokeWidth="1.8" markerEnd="url(#t-b10m-ax)" />
          <line x1="78" y1="228" x2="78" y2="24" stroke="#0f172a" strokeWidth="1.8" markerEnd="url(#t-b10m-ax)" />
          <text x="425" y="213" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">x</text>
          <text x="62" y="32" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">y</text>
          <text x="64" y="213" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold">O</text>

          {/* M(155, 145) and N(355, 58) */}
          <line x1="155" y1="145" x2="155" y2="195" stroke="#94a3b8" strokeWidth="1.3" strokeDasharray="4 4" />
          <line x1="78" y1="145" x2="155" y2="145" stroke="#94a3b8" strokeWidth="1.3" strokeDasharray="4 4" />
          <line x1="355" y1="58" x2="355" y2="195" stroke="#94a3b8" strokeWidth="1.3" strokeDasharray="4 4" />
          <line x1="78" y1="58" x2="355" y2="58" stroke="#94a3b8" strokeWidth="1.3" strokeDasharray="4 4" />

          {/* Right triangle legs for Δx, Δy */}
          <line x1="155" y1="145" x2="355" y2="145" stroke="#dc2626" strokeWidth="1.8" strokeDasharray="5 3" />
          <line x1="355" y1="145" x2="355" y2="58" stroke="#dc2626" strokeWidth="1.8" strokeDasharray="5 3" />
          <polyline points="344,145 344,134 355,134" fill="none" stroke="#dc2626" strokeWidth="1.3" />

          {/* Vector MN */}
          <line x1="155" y1="145" x2="351" y2="60" stroke="#0284c7" strokeWidth="2.8" markerEnd="url(#t-b10m-bl)" />
          <circle cx="155" cy="145" r="4" fill="#0284c7" />
          <circle cx="355" cy="58" r="4" fill="#dc2626" />

          <text x="148" y="138" textAnchor="end" fill="#0284c7" fontFamily={MATH_SERIF} fontSize="14.5" fontStyle="italic" fontWeight="bold">M(x; y)</text>
          <text x="362" y="54" fill="#dc2626" fontFamily={MATH_SERIF} fontSize="14.5" fontStyle="italic" fontWeight="bold">N(x&apos;; y&apos;)</text>

          <text x="255" y="164" textAnchor="middle" fill="#dc2626" fontFamily={MATH_SERIF} fontSize="14" fontWeight="bold">x&apos; − x</text>
          <text x="365" y="108" fill="#dc2626" fontFamily={MATH_SERIF} fontSize="14" fontWeight="bold">y&apos; − y</text>

          <text x="155" y="213" textAnchor="middle" fill="#475569" fontFamily={MATH_SERIF} fontSize="14" fontStyle="italic">x</text>
          <text x="355" y="213" textAnchor="middle" fill="#475569" fontFamily={MATH_SERIF} fontSize="14" fontStyle="italic">x&apos;</text>
          <text x="68" y="149" textAnchor="end" fill="#475569" fontFamily={MATH_SERIF} fontSize="14" fontStyle="italic">y</text>
          <text x="68" y="62" textAnchor="end" fill="#475569" fontFamily={MATH_SERIF} fontSize="14" fontStyle="italic">y&apos;</text>

          <SvgMath x={235} y={240} textAnchor="middle" fill="#0369a1" fontFamily={MATH_SERIF} fontSize={14} fontWeight="bold" expr="\overrightarrow{MN} = (x' − x; y' − y)  ⇒  MN = √[(x' − x)^2 + (y' − y)^2]" />
        </svg>
      );

    case 'theory_bai11_vector_angle':
      return (
        <svg viewBox="0 0 540 205" className={SVG_CLS}>
          <defs>
            <marker id="t-b11-bl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
              <path d="M 0 1.2 L 9.5 5 L 0 8.8 L 2.2 5 z" fill="#0284c7" />
            </marker>
            <marker id="t-b11-rd" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
              <path d="M 0 1.2 L 9.5 5 L 0 8.8 L 2.2 5 z" fill="#dc2626" />
            </marker>
          </defs>
          {/* Left: General angle (u, v) = BAC */}
          <line x1="55" y1="148" x2="215" y2="148" stroke="#0284c7" strokeWidth="2.8" markerEnd="url(#t-b11-bl)" />
          <line x1="55" y1="148" x2="148" y2="42" stroke="#dc2626" strokeWidth="2.8" markerEnd="url(#t-b11-rd)" />
          <path d="M 103 148 A 48 48 0 0 0 86.7 111.9" fill="none" stroke="#ea580c" strokeWidth="2" />
          <SvgMath x={115} y={128} fill="#ea580c" fontFamily={MATH_SERIF} fontSize={15} fontWeight="bold" expr="(\vec{u}, \vec{v})" />
          <text x="42" y="158" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">A</text>
          <text x="223" y="154" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">B</text>
          <text x="155" y="38" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">C</text>
          <SvgMath x={145} y={168} textAnchor="middle" fill="#0284c7" fontFamily={MATH_SERIF} fontSize={15.5} fontStyle="italic" fontWeight="bold" expr="\vec{u}" />
          <SvgMath x={86} y={88} textAnchor="end" fill="#dc2626" fontFamily={MATH_SERIF} fontSize={15.5} fontStyle="italic" fontWeight="bold" expr="\vec{v}" />
          <text x="135" y="192" textAnchor="middle" fill="#ea580c" fontFamily={SANS_UI} fontSize="11.5" fontWeight="bold">
            Hình 4.39: Đưa về chung gốc A
          </text>

          <line x1="255" y1="20" x2="255" y2="190" stroke="#cbd5e1" strokeWidth="1.2" strokeDasharray="4 4" />

          {/* Right: 3 special cases: 0°, 90°, 180° */}
          {/* 0° */}
          <line x1="285" y1="45" x2="365" y2="45" stroke="#0284c7" strokeWidth="2.4" markerEnd="url(#t-b11-bl)" />
          <line x1="285" y1="57" x2="345" y2="57" stroke="#dc2626" strokeWidth="2.4" markerEnd="url(#t-b11-rd)" />
          <text x="385" y="55" fill="#0f172a" fontFamily={SANS_UI} fontSize="12" fontWeight="bold">Cùng hướng: 0°</text>

          {/* 90° */}
          <line x1="295" y1="128" x2="365" y2="128" stroke="#0284c7" strokeWidth="2.4" markerEnd="url(#t-b11-bl)" />
          <line x1="295" y1="128" x2="295" y2="76" stroke="#dc2626" strokeWidth="2.4" markerEnd="url(#t-b11-rd)" />
          <polyline points="295,116 307,116 307,128" fill="none" stroke="#0f172a" strokeWidth="1.3" />
          <text x="385" y="114" fill="#0f172a" fontFamily={SANS_UI} fontSize="12" fontWeight="bold">Vuông góc: 90°</text>

          {/* 180° */}
          <line x1="330" y1="170" x2="375" y2="170" stroke="#0284c7" strokeWidth="2.4" markerEnd="url(#t-b11-bl)" />
          <line x1="330" y1="170" x2="282" y2="170" stroke="#dc2626" strokeWidth="2.4" markerEnd="url(#t-b11-rd)" />
          <circle cx="330" cy="170" r="2.8" fill="#0f172a" />
          <text x="385" y="174" fill="#0f172a" fontFamily={SANS_UI} fontSize="12" fontWeight="bold">Ngược hướng: 180°</text>
        </svg>
      );

    case 'theory_bai11_dot_work':
      return (
        <svg viewBox="0 0 480 195" className={SVG_CLS}>
          <defs>
            <marker id="t-b11w-bl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
              <path d="M 0 1.2 L 9.5 5 L 0 8.8 L 2.2 5 z" fill="#0284c7" />
            </marker>
            <marker id="t-b11w-rd" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
              <path d="M 0 1.2 L 9.5 5 L 0 8.8 L 2.2 5 z" fill="#dc2626" />
            </marker>
          </defs>
          {/* Ground line */}
          <line x1="32" y1="145" x2="448" y2="145" stroke="#475569" strokeWidth="2" />
          {/* Block at M and ghost block at N */}
          <rect x="65" y="96" width="76" height="49" rx="4" fill="#bae6fd" stroke="#0284c7" strokeWidth="2" />
          <rect x="315" y="96" width="76" height="49" rx="4" fill="#e0f2fe" fillOpacity="0.45" stroke="#0284c7" strokeWidth="1.6" strokeDasharray="5 3" />

          {/* Displacement vector MN */}
          <line x1="103" y1="120" x2="349" y2="120" stroke="#0284c7" strokeWidth="2.8" markerEnd="url(#t-b11w-bl)" />
          {/* Force vector F */}
          <line x1="103" y1="120" x2="215" y2="42" stroke="#dc2626" strokeWidth="3" markerEnd="url(#t-b11w-rd)" />

          {/* Angle alpha */}
          <path d="M 155 120 A 52 52 0 0 0 145.7 90.2" fill="none" stroke="#ea580c" strokeWidth="2" />
          <text x="163" y="109" fill="#ea580c" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">α</text>

          <circle cx="103" cy="120" r="3.5" fill="#0f172a" />
          <text x="95" y="138" textAnchor="end" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14.5" fontStyle="italic" fontWeight="bold">M</text>
          <text x="357" y="138" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14.5" fontStyle="italic" fontWeight="bold">N</text>
          <SvgMath x={178} y={48} fill="#dc2626" fontFamily={MATH_SERIF} fontSize={17} fontStyle="italic" fontWeight="bold" expr="\vec{F}" />
          <SvgMath x={235} y={138} textAnchor="middle" fill="#0284c7" fontFamily={MATH_SERIF} fontSize={15} fontWeight="bold" expr="\overrightarrow{MN}" />

          <rect x="252" y="24" width="212" height="36" rx="6" fill="#fef2f2" stroke="#fca5a5" />
          <SvgMath x={358} y={47} textAnchor="middle" fill="#b91c1c" fontFamily={MATH_SERIF} fontSize={14} fontWeight="bold" expr="A = \vec{F} · \overrightarrow{MN} = |\vec{F}|·|\overrightarrow{MN}|·cos α" />
          <text x="240" y="178" textAnchor="middle" fill="#ea580c" fontFamily={SANS_UI} fontSize="12" fontWeight="bold">
            Hình 4.41: Liên hệ tích vô hướng với công cơ học trong Vật lí
          </text>
        </svg>
      );

    case 'theory_bai12_approx_interval':
      return (
        <svg viewBox="0 0 490 155" className={SVG_CLS}>
          <defs>
            <marker id="t-b12-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#0f172a" />
            </marker>
            <marker id="t-b12-bi" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#ea580c" />
            </marker>
          </defs>
          {/* Number line */}
          <line x1="36" y1="88" x2="454" y2="88" stroke="#0f172a" strokeWidth="1.8" markerEnd="url(#t-b12-ax)" />
          {/* Interval [a - d; a + d] */}
          <rect x="125" y="79" width="240" height="18" rx="4" fill="#bae6fd" opacity="0.65" />
          <line x1="125" y1="88" x2="365" y2="88" stroke="#0284c7" strokeWidth="3.5" />
          <text x="125" y="95" textAnchor="middle" fill="#0284c7" fontFamily={MATH_SERIF} fontSize="22" fontWeight="bold">[</text>
          <text x="365" y="95" textAnchor="middle" fill="#0284c7" fontFamily={MATH_SERIF} fontSize="22" fontWeight="bold">]</text>

          {/* Center a and sample true value ā */}
          <circle cx="245" cy="88" r="4.5" fill="#dc2626" />
          <circle cx="298" cy="88" r="4" fill="#059669" />

          {/* Dimension arrows d */}
          <line x1="128" y1="54" x2="241" y2="54" stroke="#ea580c" strokeWidth="1.6" markerStart="url(#t-b12-bi)" markerEnd="url(#t-b12-bi)" />
          <line x1="249" y1="54" x2="362" y2="54" stroke="#ea580c" strokeWidth="1.6" markerStart="url(#t-b12-bi)" markerEnd="url(#t-b12-bi)" />
          <text x="185" y="46" textAnchor="middle" fill="#ea580c" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold">d</text>
          <text x="305" y="46" textAnchor="middle" fill="#ea580c" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold">d</text>

          {/* Labels */}
          <text x="125" y="118" textAnchor="middle" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15" fontWeight="bold">a − d</text>
          <text x="245" y="118" textAnchor="middle" fill="#dc2626" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">a</text>
          <SvgMath x={298} y={72} textAnchor="middle" fill="#059669" fontFamily={MATH_SERIF} fontSize={15} fontWeight="bold" expr="\overline{a}" />
          <text x="365" y="118" textAnchor="middle" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15" fontWeight="bold">a + d</text>

          <SvgMath x={245} y={143} textAnchor="middle" fill="#0369a1" fontFamily={SANS_UI} fontSize={11.5} fontWeight="bold" expr="\overline{a} = a ± d ⇔ Số đúng \overline{a} nằm trong [a − d; a + d] với sai số |a − \overline{a}| ≤ d" />
        </svg>
      );

    case 'theory_bai13_quartiles_bar':
      return (
        <svg viewBox="0 0 520 155" className={SVG_CLS}>
          {/* 4 equal 25% segments */}
          {[
            { x: 42, fill: '#dbeafe', txt: '25%' },
            { x: 152, fill: '#bae6fd', txt: '25%' },
            { x: 262, fill: '#bae6fd', txt: '25%' },
            { x: 372, fill: '#dbeafe', txt: '25%' },
          ].map((b, i) => (
            <g key={i}>
              <rect x={b.x} y="46" width="110" height="44" fill={b.fill} stroke="#0284c7" strokeWidth="1.8" />
              <text x={b.x + 55} y="73" textAnchor="middle" fill="#0369a1" fontFamily={SANS_UI} fontSize="14" fontWeight="bold">
                {b.txt}
              </text>
            </g>
          ))}
          {/* Divider highlight lines Q1, Q2, Q3 */}
          <line x1="152" y1="36" x2="152" y2="98" stroke="#dc2626" strokeWidth="3" />
          <line x1="262" y1="32" x2="262" y2="102" stroke="#ea580c" strokeWidth="3.4" />
          <line x1="372" y1="36" x2="372" y2="98" stroke="#dc2626" strokeWidth="3" />

          {/* Top annotations */}
          <text x="152" y="25" textAnchor="middle" fill="#dc2626" fontFamily={SANS_UI} fontSize="11.5" fontWeight="bold">Tứ phân vị dưới</text>
          <text x="262" y="23" textAnchor="middle" fill="#ea580c" fontFamily={SANS_UI} fontSize="11.5" fontWeight="bold">Trung vị</text>
          <text x="372" y="25" textAnchor="middle" fill="#dc2626" fontFamily={SANS_UI} fontSize="11.5" fontWeight="bold">Tứ phân vị trên</text>

          {/* Bottom labels */}
          <SvgMath x={42} y={118} textAnchor="middle" fill="#475569" fontFamily={MATH_SERIF} fontSize={14} fontStyle="italic" fontWeight="bold" expr="x_{min}" />
          <SvgMath x={152} y={118} textAnchor="middle" fill="#dc2626" fontFamily={MATH_SERIF} fontSize={16} fontStyle="italic" fontWeight="bold" expr="Q_1" />
          <SvgMath x={262} y={118} textAnchor="middle" fill="#ea580c" fontFamily={MATH_SERIF} fontSize={16} fontWeight="bold" expr="Q_2 = M_e" />
          <SvgMath x={372} y={118} textAnchor="middle" fill="#dc2626" fontFamily={MATH_SERIF} fontSize={16} fontStyle="italic" fontWeight="bold" expr="Q_3" />
          <SvgMath x={482} y={118} textAnchor="middle" fill="#475569" fontFamily={MATH_SERIF} fontSize={14} fontStyle="italic" fontWeight="bold" expr="x_{max}" />

          <SvgMath x={262} y={143} textAnchor="middle" fill="#475569" fontFamily={SANS_UI} fontSize={11.5} fontWeight="normal" expr="Q_1, Q_2, Q_3 chia mẫu số liệu đã sắp xếp không giảm thành 4 phần bằng nhau (mỗi phần 25%)" />
        </svg>
      );

    case 'theory_bai14_boxplot_outliers':
      return (
        <svg viewBox="0 0 540 195" className={SVG_CLS}>
          <defs>
            <marker id="t-b14-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#0f172a" />
            </marker>
            <marker id="t-b14-bi" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#0284c7" />
            </marker>
          </defs>
          {/* Outlier zones */}
          <rect x="26" y="48" width="76" height="84" fill="#fee2e2" opacity="0.6" />
          <rect x="438" y="48" width="76" height="84" fill="#fee2e2" opacity="0.6" />

          {/* Lower & Upper fences */}
          <line x1="102" y1="38" x2="102" y2="140" stroke="#dc2626" strokeWidth="1.8" strokeDasharray="5 3" />
          <line x1="438" y1="38" x2="438" y2="140" stroke="#dc2626" strokeWidth="1.8" strokeDasharray="5 3" />
          <SvgMath x={102} y={28} textAnchor="middle" fill="#dc2626" fontFamily={MATH_SERIF} fontSize={13.5} fontWeight="bold" expr="Q_1 − 1,5Δ_Q" />
          <SvgMath x={438} y={28} textAnchor="middle" fill="#dc2626" fontFamily={MATH_SERIF} fontSize={13.5} fontWeight="bold" expr="Q_3 + 1,5Δ_Q" />

          {/* Axis */}
          <line x1="22" y1="142" x2="522" y2="142" stroke="#0f172a" strokeWidth="1.6" markerEnd="url(#t-b14-ax)" />

          {/* Whiskers */}
          <line x1="138" y1="90" x2="210" y2="90" stroke="#0284c7" strokeWidth="2.4" />
          <line x1="138" y1="74" x2="138" y2="106" stroke="#0284c7" strokeWidth="2.4" />
          <line x1="330" y1="90" x2="402" y2="90" stroke="#0284c7" strokeWidth="2.4" />
          <line x1="402" y1="74" x2="402" y2="106" stroke="#0284c7" strokeWidth="2.4" />

          {/* Box [Q1, Q3] */}
          <rect x="210" y="66" width="120" height="48" rx="3" fill="#bae6fd" stroke="#0284c7" strokeWidth="2.4" />
          {/* Median Q2 */}
          <line x1="276" y1="66" x2="276" y2="114" stroke="#ea580c" strokeWidth="3.2" />

          {/* IQR arrow */}
          <line x1="212" y1="50" x2="328" y2="50" stroke="#0284c7" strokeWidth="1.5" markerStart="url(#t-b14-bi)" markerEnd="url(#t-b14-bi)" />
          <SvgMath x={270} y={42} textAnchor="middle" fill="#0369a1" fontFamily={MATH_SERIF} fontSize={13.5} fontWeight="bold" expr="Δ_Q = Q_3 − Q_1" />

          {/* Outlier dots */}
          <circle cx="58" cy="90" r="5" fill="#dc2626" />
          <circle cx="480" cy="90" r="5" fill="#dc2626" />
          <text x="58" y="114" textAnchor="middle" fill="#b91c1c" fontFamily={SANS_UI} fontSize="10.5" fontWeight="bold">Ngoại lai</text>
          <text x="480" y="114" textAnchor="middle" fill="#b91c1c" fontFamily={SANS_UI} fontSize="10.5" fontWeight="bold">Ngoại lai</text>

          {/* Bottom labels */}
          <SvgMath x={210} y={160} textAnchor="middle" fill="#0284c7" fontFamily={MATH_SERIF} fontSize={14.5} fontStyle="italic" fontWeight="bold" expr="Q_1" />
          <SvgMath x={276} y={160} textAnchor="middle" fill="#ea580c" fontFamily={MATH_SERIF} fontSize={14.5} fontStyle="italic" fontWeight="bold" expr="Q_2" />
          <SvgMath x={330} y={160} textAnchor="middle" fill="#0284c7" fontFamily={MATH_SERIF} fontSize={14.5} fontStyle="italic" fontWeight="bold" expr="Q_3" />

          <SvgMath x={270} y={183} textAnchor="middle" fill="#475569" fontFamily={SANS_UI} fontSize={11.5} fontWeight="normal" expr="Giá trị nằm ngoài [Q_1 − 1,5Δ_Q ; Q_3 + 1,5Δ_Q] là giá trị bất thường (ngoại lai)" />
        </svg>
      );

    default:
      return null;
  }
}
