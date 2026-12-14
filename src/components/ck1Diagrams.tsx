import React from 'react';

const MATH_SERIF = '"Times New Roman", Times, "KaTeX_Main", "Computer Modern Serif", Georgia, serif';

function estimateMathSymWidth(sym: string, fontSize: number): number {
  let w = 0;
  for (const ch of sym) {
    if (ch === 'M' || ch === 'W') w += fontSize * 0.84;
    else if (/[A-Z]/.test(ch)) w += fontSize * 0.66;
    else w += fontSize * 0.52;
  }
  return w;
}

/** Ký hiệu vectơ chuẩn SGK trong SVG với mũi tên hình học trải đều toàn bộ tên vectơ */
const SvgVec: React.FC<{
  cx: number;
  y: number;
  sym: string;
  sub?: string;
  fill: string;
  fontSize?: number;
}> = ({ cx, y, sym, sub, fill, fontSize = 14.5 }) => {
  const w = estimateMathSymWidth(sym, fontSize);
  const isLower = /^[a-z]+$/.test(sym);
  const arrowY = y - (isLower ? fontSize * 0.66 : fontSize * 0.94);
  const x1 = cx - w / 2 - 0.5;
  const x2 = cx + w / 2 + 2.2;
  return (
    <g>
      <text
        x={cx}
        y={y}
        fill={fill}
        fontFamily={MATH_SERIF}
        fontSize={fontSize}
        fontStyle="italic"
        fontWeight="bold"
        textAnchor="middle"
      >
        {sym}
      </text>
      <line
        x1={x1}
        y1={arrowY}
        x2={x2 - 1.1}
        y2={arrowY}
        stroke={fill}
        strokeWidth={1.3}
        strokeLinecap="round"
      />
      <path
        d={`M ${x2 - 4.0} ${arrowY - 2.3} L ${x2} ${arrowY} L ${x2 - 4.0} ${arrowY + 2.3}`}
        fill="none"
        stroke={fill}
        strokeWidth={1.3}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {sub && (
        <text
          x={cx + w / 2 + 1.2}
          y={y + fontSize * 0.25}
          fill={fill}
          fontFamily={MATH_SERIF}
          fontSize={fontSize * 0.72}
          fontStyle={/[a-z]/.test(sub) ? 'italic' : 'normal'}
          fontWeight="bold"
          textAnchor="start"
        >
          {sub}
        </text>
      )}
    </g>
  );
};

/** Nhãn dạng vectơ kèm đơn vị/giá trị như F⃗₁ (60 N), v⃗ₙ (6 km/h) */
const SvgVecLabel: React.FC<{
  x: number;
  y: number;
  fill: string;
  sym: string;
  sub?: string;
  suffix: string;
  anchor?: 'start' | 'middle' | 'end';
  fontSize?: number;
}> = ({ x, y, fill, sym, sub, suffix, anchor = 'start', fontSize = 14.5 }) => {
  const vecW = estimateMathSymWidth(sym, fontSize);
  const subW = sub ? fontSize * 0.44 : 0;
  const gap = 4.5;
  const suffixW = suffix.length * fontSize * 0.46;
  const totalW = vecW + subW + gap + suffixW;
  const leftX = anchor === 'end' ? x - totalW : anchor === 'middle' ? x - totalW / 2 : x;
  return (
    <g>
      <SvgVec cx={leftX + vecW / 2} y={y} sym={sym} sub={sub} fill={fill} fontSize={fontSize} />
      <text
        x={leftX + vecW + subW + gap}
        y={y}
        fill={fill}
        fontFamily={MATH_SERIF}
        fontSize={fontSize}
        fontWeight="bold"
        textAnchor="start"
      >
        {suffix}
      </text>
    </g>
  );
};

/** Nhãn độ lớn vectơ dạng |F⃗| = ? (N) hoặc |v⃗| = ? (km/h) */
const SvgNormLabel: React.FC<{
  x: number;
  y: number;
  fill: string;
  sym: string;
  sub?: string;
  suffix: string;
  anchor?: 'start' | 'middle';
  fontSize?: number;
}> = ({ x, y, fill, sym, sub, suffix, anchor = 'middle', fontSize = 14 }) => {
  const barW = fontSize * 0.34;
  const vecW = estimateMathSymWidth(sym, fontSize);
  const subW = sub ? fontSize * 0.42 : 0;
  const suffixW = suffix.length * fontSize * 0.46;
  const totalW = barW + vecW + subW + barW + 4 + suffixW;
  const leftX = anchor === 'middle' ? x - totalW / 2 : x;
  const vecCx = leftX + barW + vecW / 2 + 1;
  const rightBarX = leftX + barW + vecW + subW + 3;
  return (
    <g>
      <text
        x={leftX}
        y={y}
        fill={fill}
        fontFamily={MATH_SERIF}
        fontSize={fontSize}
        fontWeight="bold"
        textAnchor="start"
      >
        |
      </text>
      <SvgVec cx={vecCx} y={y} sym={sym} sub={sub} fill={fill} fontSize={fontSize} />
      <text
        x={rightBarX}
        y={y}
        fill={fill}
        fontFamily={MATH_SERIF}
        fontSize={fontSize}
        fontWeight="bold"
        textAnchor="start"
      >
        | {suffix}
      </text>
    </g>
  );
};

/** Nhãn riêng cho lực cân bằng F⃗₃ (|F⃗₃| = ?) */
const SvgF3NormLabel: React.FC<{
  cx: number;
  y: number;
  fill: string;
  fontSize?: number;
}> = ({ cx, y, fill, fontSize = 13.5 }) => {
  const leftX = cx - 49;
  return (
    <g>
      <SvgVec cx={leftX + 5} y={y} sym="F" sub="3" fill={fill} fontSize={fontSize} />
      <text
        x={leftX + 18}
        y={y}
        fill={fill}
        fontFamily={MATH_SERIF}
        fontSize={fontSize}
        fontWeight="bold"
        textAnchor="start"
      >
        (|
      </text>
      <SvgVec cx={leftX + 35} y={y} sym="F" sub="3" fill={fill} fontSize={fontSize} />
      <text
        x={leftX + 47}
        y={y}
        fill={fill}
        fontFamily={MATH_SERIF}
        fontSize={fontSize}
        fontWeight="bold"
        textAnchor="start"
      >
        | = ?)
      </text>
    </g>
  );
};

/** Nhãn tích vô hướng dạng AB⃗ · BC⃗ = ? có mũi tên phủ trọn cả hai tên vectơ */
const SvgVecDotLabel: React.FC<{
  cx: number;
  y: number;
  fill: string;
  v1: string;
  v2: string;
  fontSize?: number;
}> = ({ cx, y, fill, v1, v2, fontSize = 14 }) => {
  const w1 = estimateMathSymWidth(v1, fontSize);
  const w2 = estimateMathSymWidth(v2, fontSize);
  const dotW = 12;
  const eqW = 24;
  const totalW = w1 + dotW + w2 + eqW;
  const leftX = cx - totalW / 2;
  const c1 = leftX + w1 / 2;
  const dotX = leftX + w1 + dotW / 2 + 1;
  const c2 = leftX + w1 + dotW + w2 / 2 + 1;
  const eqX = leftX + w1 + dotW + w2 + 5;
  return (
    <g>
      <SvgVec cx={c1} y={y} sym={v1} fill={fill} fontSize={fontSize} />
      <text
        x={dotX}
        y={y}
        fill={fill}
        fontFamily={MATH_SERIF}
        fontSize={fontSize}
        fontWeight="bold"
        textAnchor="middle"
      >
        ·
      </text>
      <SvgVec cx={c2} y={y} sym={v2} fill={fill} fontSize={fontSize} />
      <text
        x={eqX}
        y={y}
        fill={fill}
        fontFamily={MATH_SERIF}
        fontSize={fontSize}
        fontWeight="bold"
        textAnchor="start"
      >
        = ?
      </text>
    </g>
  );
};

/** Nhãn biểu thức phân tích AN⃗ = k·AC⃗ (k = ?) */
const SvgAnKAcLabel: React.FC<{
  cx: number;
  y: number;
  fill: string;
  fontSize?: number;
}> = ({ cx, y, fill, fontSize = 13.5 }) => {
  const leftX = cx - 64;
  return (
    <g>
      <SvgVec cx={leftX + 10} y={y} sym="AN" fill={fill} fontSize={fontSize} />
      <text
        x={leftX + 23}
        y={y}
        fill={fill}
        fontFamily={MATH_SERIF}
        fontSize={fontSize}
        fontWeight="bold"
        textAnchor="start"
      >
        = <tspan fontStyle="italic">k</tspan>·
      </text>
      <SvgVec cx={leftX + 56} y={y} sym="AC" fill={fill} fontSize={fontSize} />
      <text
        x={leftX + 70}
        y={y}
        fill={fill}
        fontFamily={MATH_SERIF}
        fontSize={fontSize}
        fontWeight="bold"
        textAnchor="start"
      >
        (<tspan fontStyle="italic">k</tspan> = ?)
      </text>
    </g>
  );
};

/** Ký hiệu góc có dấu mũ hình học phía trên đỉnh (thay cho chữ Â tiếng Việt) */
const SvgAngleLabel: React.FC<{
  cx: number;
  y: number;
  vertex: string;
  suffix?: string;
  fill: string;
  fontSize?: number;
}> = ({ cx, y, vertex, suffix = ' = ?', fill, fontSize = 14.5 }) => {
  const symW = estimateMathSymWidth(vertex, fontSize);
  const sufW = suffix.length * fontSize * 0.45;
  const totalW = symW + sufW;
  const leftX = cx - totalW / 2;
  const vx = leftX + symW / 2;
  const hatBaseY = y - fontSize * 0.84;
  const hatPeakY = y - fontSize * 1.14;
  return (
    <g>
      <text
        x={vx}
        y={y}
        fill={fill}
        fontFamily={MATH_SERIF}
        fontSize={fontSize}
        fontStyle="italic"
        fontWeight="bold"
        textAnchor="middle"
      >
        {vertex}
      </text>
      <path
        d={`M ${vx - 4.8} ${hatBaseY} L ${vx + 0.8} ${hatPeakY} L ${vx + 6.0} ${hatBaseY}`}
        fill="none"
        stroke={fill}
        strokeWidth={1.45}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {suffix && (
        <text
          x={leftX + symW + 1}
          y={y}
          fill={fill}
          fontFamily={MATH_SERIF}
          fontSize={fontSize}
          fontWeight="bold"
          textAnchor="start"
        >
          {suffix}
        </text>
      )}
    </g>
  );
};

/**
 * Mã nguồn LaTeX chuẩn TikZ cho các câu hỏi cần hình vẽ minh họa trong 2 đề ôn CK1 (ẩn hoàn toàn đáp án)
 */
export function getCk1TikzCode(diagramType: string): string | null {
  switch (diagramType) {
    case 'ck1_d1_p1_q2':
      return `% TikZ: Biểu diễn hai tập hợp A = (-3; 5] và B = [1; 8) trên trục số (Đề ôn CK1 01 - Phần I Câu 2)
\\begin{tikzpicture}[>=stealth, scale=0.85]
  \\draw[->, thick] (-4.5,0) -- (9.5,0) node[below] {$\\mathbb{R}$};
  \\foreach \\x in {-3, 1, 5, 8} {
    \\draw (\\x, 0.1) -- (\\x, -0.1) node[below] {$\\x$};
  }
  \\draw[very thick, blue!80!black] (-3, 1.2) -- (5, 1.2) node[midway, above=3pt] {$A = (-3; 5]$};
  \\node[blue!80!black, font=\\bfseries] at (-3, 1.2) {$($};
  \\node[blue!80!black, font=\\bfseries] at (5, 1.2) {$]$};
  \\draw[very thick, teal!80!black] (1, 0.6) -- (8, 0.6) node[midway, above=2pt] {$B = [1; 8)$};
  \\node[teal!80!black, font=\\bfseries] at (1, 0.6) {$[$};
  \\node[teal!80!black, font=\\bfseries] at (8, 0.6) {$)$};
  \\node[red!80!black, font=\\bfseries] at (7.5, 1.55) {$A \\cup B = ?$};
\\end{tikzpicture}`;

    case 'ck1_d1_p1_q4':
      return `% TikZ: Tam giác ABC có AB = 6, BC = 10, AC = 14, tìm góc B = ? (Đề ôn CK1 01 - Phần I Câu 4)
\\begin{tikzpicture}[scale=0.45]
  \\coordinate (B) at (0,0);
  \\coordinate (C) at (10,0);
  \\coordinate (A) at (-3, 5.196);
  \\draw[thick, fill=blue!5] (A) -- (B) node[midway, left] {$AB = 6$}
    -- (C) node[midway, below] {$BC = 10$}
    -- cycle node[midway, above right] {$AC = 14$};
  \\draw[red!80!black, thick] (1.6,0) arc (0:120:1.6);
  \\node[red!80!black, font=\\bfseries] at (0.8, 1.1) {$?$};
  \\filldraw (A) circle (3pt) node[above] {$A$};
  \\filldraw (B) circle (3pt) node[below left] {$B$};
  \\filldraw (C) circle (3pt) node[below right] {$C$};
\\end{tikzpicture}`;

    case 'ck1_d1_p1_q6':
    case 'ck1_d2_p4_q1':
      return `% TikZ: Hình bình hành ABCD có tâm O
\\begin{tikzpicture}[scale=0.9]
  \\coordinate (A) at (0,0);
  \\coordinate (B) at (4.5,0);
  \\coordinate (C) at (5.6,2.4);
  \\coordinate (D) at (1.1,2.4);
  \\coordinate (O) at (2.8,1.2);
  \\draw[thick, fill=blue!5] (A) -- (B) -- (C) -- (D) -- cycle;
  \\draw[dashed, gray] (A) -- (C);
  \\draw[dashed, gray] (B) -- (D);
  \\filldraw (A) circle (1.8pt) node[below left] {$A$};
  \\filldraw (B) circle (1.8pt) node[below right] {$B$};
  \\filldraw (C) circle (1.8pt) node[above right] {$C$};
  \\filldraw (D) circle (1.8pt) node[above left] {$D$};
  \\filldraw[blue!80!black] (O) circle (2pt) node[above] {$O$};
\\end{tikzpicture}`;

    case 'ck1_d1_p2_q1':
      return `% TikZ: Ba điểm A(1; 1), B(3; 5), C(-1; 3) trên mặt phẳng Oxy (Đề ôn CK1 01 - Phần II Câu 1)
\\begin{tikzpicture}[>=stealth, scale=0.68]
  \\draw[->, thick] (-2.4,0) -- (4.6,0) node[below] {$x$};
  \\draw[->, thick] (0,-0.8) -- (0,5.8) node[left] {$y$};
  \\node[below left] at (0,0) {$O$};
  \\coordinate (A) at (1,1);
  \\coordinate (B) at (3,5);
  \\coordinate (C) at (-1,3);
  \\draw[thick, fill=blue!8] (A) -- (B) -- (C) -- cycle;
  \\draw[dashed, gray] (1,0) node[below] {$1$} -- (A) -- (0,1) node[left] {$1$};
  \\draw[dashed, gray] (3,0) node[below] {$3$} -- (B) -- (0,5) node[left] {$5$};
  \\draw[dashed, gray] (-1,0) node[below] {$-1$} -- (C) -- (0,3) node[right] {$3$};
  \\filldraw[blue!80!black] (A) circle (2.2pt) node[below right] {$A(1;1)$};
  \\filldraw[blue!80!black] (B) circle (2.2pt) node[above right] {$B(3;5)$};
  \\filldraw[blue!80!black] (C) circle (2.2pt) node[above left] {$C(-1;3)$};
\\end{tikzpicture}`;

    case 'ck1_d1_p3_q1':
      return `% TikZ: Hai tàu đánh cá xuất phát từ bến A tạo góc 120 độ (Đề ôn CK1 01 - Phần III Câu 1)
\\begin{tikzpicture}[>=stealth, scale=0.75]
  \\coordinate (A) at (0,0);
  \\coordinate (B) at (-2.2, 3.81);
  \\coordinate (C) at (5.5, 0);
  \\draw[->, very thick, blue!80!black] (A) -- (B) node[midway, left] {$v_1 = 8$ hải lí/giờ};
  \\draw[->, very thick, teal!80!black] (A) -- (C) node[midway, below] {$v_2 = 10$ hải lí/giờ};
  \\draw[dashed, thick, red!80!black] (B) -- (C) node[midway, above right] {$60$ hải lí};
  \\draw (0.9,0) arc (0:120:0.9);
  \\node at (0.35, 0.65) {$120^\\circ$};
  \\filldraw (A) circle (2.2pt) node[below left] {$A$ (Bến)};
  \\filldraw (B) circle (2.2pt) node[above left] {$B$ (Tàu 1)};
  \\filldraw (C) circle (2.2pt) node[below right] {$C$ (Tàu 2)};
  \\node[red!80!black, font=\\bfseries] at (4.5, 3.3) {$t = ?\\text{ (giờ)}$};
\\end{tikzpicture}`;

    case 'ck1_d1_p3_q2':
      return `% TikZ: Tam giác ABC với trung điểm M của AB, N của AC (Đề ôn CK1 01 - Phần III Câu 2)
\\begin{tikzpicture}[>=stealth, scale=0.85]
  \\coordinate (A) at (2.2, 3.6);
  \\coordinate (B) at (0, 0);
  \\coordinate (C) at (5.6, 0);
  \\coordinate (M) at (1.1, 1.8);
  \\coordinate (N) at (3.9, 1.8);
  \\draw[thick] (A) -- (B) -- (C) -- cycle;
  \\draw[->, very thick, blue!80!black] (C) -- (B);
  \\draw[->, very thick, teal!80!black] (C) -- (M);
  \\draw[->, very thick, orange!85!black] (B) -- (N);
  \\filldraw (A) circle (1.8pt) node[above] {$A$};
  \\filldraw (B) circle (1.8pt) node[below left] {$B$};
  \\filldraw (C) circle (1.8pt) node[below right] {$C$};
  \\filldraw (M) circle (2pt) node[left] {$M$};
  \\filldraw (N) circle (2pt) node[right] {$N$};
\\end{tikzpicture}`;

    case 'ck1_d1_p3_q3':
      return `% TikZ: Công của lực kéo F = 120 N hợp góc 30 độ kéo thùng hàng đi 25 m (Đề ôn CK1 01 - Phần III Câu 3)
\\begin{tikzpicture}[>=stealth, scale=0.85]
  \\draw[thick] (-0.5,0) -- (7.5,0);
  \\fill[blue!10, draw=black, thick] (0.5,0) rectangle (1.9,1.0);
  \\draw[dashed, gray] (5.2,0) rectangle (6.6,1.0);
  \\draw[dashed] (1.9,0.5) -- (5.2,0.5);
  \\draw[->, very thick, red!80!black] (1.9,0.5) -- (4.1,1.77) node[above right] {$\\vec{F}\\ (120\\text{ N})$};
  \\draw (2.7,0.5) arc (0:30:0.8);
  \\node at (3.05, 0.72) {$30^\\circ$};
  \\draw[<->, thick, blue!80!black] (1.2,-0.45) -- (5.9,-0.45) node[midway, below] {$d = 25\\text{ m}$};
  \\node[red!80!black, font=\\bfseries] at (5.8, 1.85) {$A = ?\\text{ (J)}$};
\\end{tikzpicture}`;

    case 'ck1_d1_p4_q1':
      return `% TikZ: Ngũ giác ABCDE (Đề ôn CK1 01 - Phần IV Câu 1)
\\begin{tikzpicture}[scale=1.1]
  \\coordinate (A) at (90:1.6);
  \\coordinate (B) at (18:1.6);
  \\coordinate (C) at (-54:1.6);
  \\coordinate (D) at (-126:1.6);
  \\coordinate (E) at (162:1.6);
  \\draw[thick, fill=blue!5] (A) -- (B) -- (C) -- (D) -- (E) -- cycle;
  \\filldraw (A) circle (1.8pt) node[above] {$A$};
  \\filldraw (B) circle (1.8pt) node[right] {$B$};
  \\filldraw (C) circle (1.8pt) node[below right] {$C$};
  \\filldraw (D) circle (1.8pt) node[below left] {$D$};
  \\filldraw (E) circle (1.8pt) node[left] {$E$};
\\end{tikzpicture}`;

    case 'ck1_d1_p4_q2':
      return `% TikZ: Tổng hợp hai lực đồng quy F1 = 60 N, F2 = 100 N tạo góc 60 độ (Đề ôn CK1 01 - Phần IV Câu 2)
\\begin{tikzpicture}[>=stealth, scale=0.85]
  \\coordinate (O) at (0,0);
  \\coordinate (F2) at (5.0,0);
  \\coordinate (F1) at (1.5, 2.598);
  \\coordinate (F) at (6.5, 2.598);
  \\draw[->, very thick, blue!80!black] (O) -- (F1) node[midway, left] {$\\vec{F}_1\\ (60\\text{ N})$};
  \\draw[->, very thick, teal!80!black] (O) -- (F2) node[midway, below] {$\\vec{F}_2\\ (100\\text{ N})$};
  \\draw[dashed, gray] (F1) -- (F) -- (F2);
  \\draw[->, very thick, red!80!black] (O) -- (F) node[midway, above] {$|\\vec{F}| = ?$};
  \\draw (0.95,0) arc (0:60:0.95);
  \\node at (1.2, 0.52) {$60^\\circ$};
  \\filldraw (O) circle (2pt) node[below left] {$O$};
\\end{tikzpicture}`;

    case 'ck1_d1_p4_q3':
      return `% TikZ: Cho A(1; 4), B(4; 1), tìm điểm E(?; 0) trên Ox để tam giác ABE vuông tại A (Đề ôn CK1 01 - Phần IV Câu 3)
\\begin{tikzpicture}[>=stealth, scale=0.65]
  \\draw[->, thick] (-4.5,0) -- (5.2,0) node[below] {$x$};
  \\draw[->, thick] (0,-0.8) -- (0,5.2) node[left] {$y$};
  \\node[below left] at (0,0) {$O$};
  \\coordinate (A) at (1,4);
  \\coordinate (B) at (4,1);
  \\coordinate (E) at (-3,0);
  \\draw[thick, fill=blue!6] (A) -- (B) -- (E) -- cycle;
  \\draw[dashed, gray] (1,0) node[below] {$1$} -- (A) -- (0,4) node[left] {$4$};
  \\draw[dashed, gray] (4,0) node[below] {$4$} -- (B) -- (0,1) node[left] {$1$};
  \\filldraw[blue!80!black] (A) circle (2.2pt) node[above] {$A(1;4)$};
  \\filldraw[blue!80!black] (B) circle (2.2pt) node[above right] {$B(4;1)$};
  \\filldraw[red!80!black] (E) circle (2.4pt) node[below] {$E(?;0)$};
\\end{tikzpicture}`;

    case 'ck1_d1_p4_q4':
      return `% TikZ: Hình thang vuông ABCD vuông tại A, D; CD = 6, AB = 3, AD = 4, M là trung điểm AD (Đề ôn CK1 01 - Phần IV Câu 4)
\\begin{tikzpicture}[>=stealth, scale=0.75]
  \\coordinate (D) at (0,0);
  \\coordinate (C) at (6,0);
  \\coordinate (A) at (0,4);
  \\coordinate (B) at (3,4);
  \\coordinate (M) at (0,2);
  \\draw[thick, fill=blue!5] (A) -- (B) node[midway, above] {$AB = 3$}
    -- (C) -- (D) node[midway, below] {$CD = 6$}
    -- cycle;
  \\draw (0,0.35) -- (0.35,0.35) -- (0.35,0);
  \\draw (0,3.65) -- (0.35,3.65) -- (0.35,4);
  \\draw[->, very thick, blue!80!black] (M) -- (B);
  \\draw[->, very thick, teal!80!black] (M) -- (C);
  \\filldraw (A) circle (2pt) node[above left] {$A$};
  \\filldraw (B) circle (2pt) node[above right] {$B$};
  \\filldraw (C) circle (2pt) node[below right] {$C$};
  \\filldraw (D) circle (2pt) node[below left] {$D$};
  \\filldraw[red!80!black] (M) circle (2.2pt) node[left] {$M$};
\\end{tikzpicture}`;

    case 'ck1_d2_p1_q4':
      return `% TikZ: Tam giác ABC có góc B = 45 độ, góc C = 60 độ, AB = 6*sqrt(2), tìm AC = ? (Đề ôn CK1 02 - Phần I Câu 4)
\\begin{tikzpicture}[scale=0.75]
  \\coordinate (B) at (0,0);
  \\coordinate (C) at (5.6,0);
  \\coordinate (A) at (3.55, 3.55);
  \\draw[thick, fill=blue!5] (A) -- (B) node[midway, above left] {$AB = 6\\sqrt{2}$}
    -- (C) -- cycle node[midway, above right, red!80!black] {$AC = ?$};
  \\draw (0.8,0) arc (0:45:0.8);
  \\node at (1.15, 0.35) {$45^\\circ$};
  \\draw (4.8,0) arc (180:120:0.8);
  \\node at (4.5, 0.42) {$60^\\circ$};
  \\filldraw (A) circle (2pt) node[above] {$A$};
  \\filldraw (B) circle (2pt) node[below left] {$B$};
  \\filldraw (C) circle (2pt) node[below right] {$C$};
\\end{tikzpicture}`;

    case 'ck1_d2_p1_q5':
      return `% TikZ: Hình bình hành ABCD và vectơ mẫu AB (Đề ôn CK1 02 - Phần I Câu 5)
\\begin{tikzpicture}[>=stealth, scale=0.9]
  \\coordinate (A) at (0,0);
  \\coordinate (B) at (4.5,0);
  \\coordinate (C) at (5.6,2.3);
  \\coordinate (D) at (1.1,2.3);
  \\draw[thick, fill=blue!5] (B) -- (C) -- (D) -- (A);
  \\draw[->, very thick, blue!80!black] (A) -- (B) node[midway, below=3pt] {$\\overrightarrow{AB}$};
  \\filldraw (A) circle (1.8pt) node[below left] {$A$};
  \\filldraw (B) circle (1.8pt) node[below right] {$B$};
  \\filldraw (C) circle (1.8pt) node[above right] {$C$};
  \\filldraw (D) circle (1.8pt) node[above left] {$D$};
\\end{tikzpicture}`;

    case 'ck1_d2_p1_q6':
      return `% TikZ: Tam giác ABC có I là trung điểm BC và điểm tùy ý M (Đề ôn CK1 02 - Phần I Câu 6)
\\begin{tikzpicture}[scale=0.85]
  \\coordinate (A) at (1.8, 3.2);
  \\coordinate (B) at (0, 0);
  \\coordinate (C) at (4.4, 0);
  \\coordinate (I) at (2.2, 0);
  \\coordinate (M) at (5.6, 2.5);
  \\draw[thick, fill=blue!5] (A) -- (B) -- (C) -- cycle;
  \\filldraw (A) circle (1.8pt) node[above] {$A$};
  \\filldraw (B) circle (1.8pt) node[below left] {$B$};
  \\filldraw (C) circle (1.8pt) node[below right] {$C$};
  \\filldraw[blue!80!black] (I) circle (2pt) node[below] {$I$};
  \\filldraw[red!80!black] (M) circle (2.2pt) node[above right] {$M$ (tùy ý)};
\\end{tikzpicture}`;

    case 'ck1_d2_p1_q10':
      return `% TikZ: Tam giác ABC vuông tại A, AB = 3, BC = 5, tính BA.BC = ? (Đề ôn CK1 02 - Phần I Câu 10)
\\begin{tikzpicture}[>=stealth, scale=0.85]
  \\coordinate (A) at (0,0);
  \\coordinate (B) at (0,3);
  \\coordinate (C) at (4,0);
  \\draw[thick, fill=blue!5] (A) -- (C) -- (B) -- cycle;
  \\draw (0,0.35) -- (0.35,0.35) -- (0.35,0);
  \\draw[->, very thick, blue!80!black] (B) -- (A) node[midway, left] {$AB = 3$};
  \\draw[->, very thick, teal!80!black] (B) -- (C) node[midway, above right] {$BC = 5$};
  \\filldraw (A) circle (2pt) node[below left] {$A$};
  \\filldraw (B) circle (2pt) node[above] {$B$};
  \\filldraw (C) circle (2pt) node[below right] {$C$};
\\end{tikzpicture}`;

    case 'ck1_d2_p2_q1':
      return `% TikZ: Tam giác ABC trên mặt phẳng Oxy với A(2; 0), B(0; 4), C(-2; 0) (Đề ôn CK1 02 - Phần II Câu 1)
\\begin{tikzpicture}[>=stealth, scale=0.75]
  \\draw[->, thick] (-3.2,0) -- (3.4,0) node[below] {$x$};
  \\draw[->, thick] (0,-0.8) -- (0,5.0) node[left] {$y$};
  \\node[below left] at (0,0) {$O$};
  \\coordinate (A) at (2,0);
  \\coordinate (B) at (0,4);
  \\coordinate (C) at (-2,0);
  \\draw[thick, fill=blue!8] (A) -- (B) -- (C) -- cycle;
  \\filldraw[blue!80!black] (A) circle (2.2pt) node[below] {$A(2;0)$};
  \\filldraw[blue!80!black] (B) circle (2.2pt) node[right] {$B(0;4)$};
  \\filldraw[blue!80!black] (C) circle (2.2pt) node[below] {$C(-2;0)$};
\\end{tikzpicture}`;

    case 'ck1_d2_p3_q1':
      return `% TikZ: Tháp truyền hình BC = 90 m trên ngọn đồi cao h = ? (Đề ôn CK1 02 - Phần III Câu 1)
\\begin{tikzpicture}[>=stealth, scale=0.8]
  \\coordinate (A) at (0,0);
  \\coordinate (H) at (3.2,0);
  \\coordinate (C) at (3.2,1.85);
  \\coordinate (B) at (3.2,5.55);
  \\draw[thick] (-0.5,0) -- (4.8,0);
  \\draw[very thick, blue!80!black] (C) -- (B) node[midway, right] {$90\\text{ m}$};
  \\draw[dashed, thick, red!80!black] (C) -- (H) node[midway, right] {$h = ?$};
  \\draw[thick] (A) -- (B);
  \\draw[thick] (A) -- (C);
  \\draw (2.92,0) -- (2.92,0.28) -- (3.2,0.28);
  \\draw (3.2,4.65) arc (-90:-120:0.9);
  \\node at (2.82, 4.35) {$30^\\circ$};
  \\draw (3.2,1.15) arc (-90:-150:0.7);
  \\node at (2.68, 1.08) {$60^\\circ$};
  \\filldraw (A) circle (2pt) node[below] {$A$};
  \\filldraw (H) circle (2pt) node[below] {$H$};
  \\filldraw (C) circle (2pt) node[right] {$C$};
  \\filldraw (B) circle (2pt) node[above] {$B$};
\\end{tikzpicture}`;

    case 'ck1_d2_p3_q2':
      return `% TikZ: Điểm M thỏa mãn 5*MA = 2*MB và điểm I với các vectơ IA, IM, IB (Đề ôn CK1 02 - Phần III Câu 2)
\\begin{tikzpicture}[>=stealth, scale=0.85]
  \\coordinate (M) at (0,0);
  \\coordinate (A) at (2.0,0);
  \\coordinate (B) at (5.0,0);
  \\coordinate (C) at (3.8,2.2);
  \\coordinate (I) at (1.2,2.4);
  \\draw[thick, gray!60] (M) -- (A);
  \\draw[thick] (A) -- (B) -- (C) -- cycle;
  \\draw[->, very thick, teal!80!black] (I) -- (M);
  \\draw[->, very thick, red!80!black] (I) -- (A);
  \\draw[->, very thick, blue!80!black] (I) -- (B);
  \\filldraw (M) circle (2pt) node[below] {$M$};
  \\filldraw (A) circle (2pt) node[below] {$A$};
  \\filldraw (B) circle (2pt) node[below] {$B$};
  \\filldraw (C) circle (1.8pt) node[above right] {$C$};
  \\filldraw[red!80!black] (I) circle (2.2pt) node[above] {$I$};
\\end{tikzpicture}`;

    case 'ck1_d2_p3_q3':
      return `% TikZ: Công của lực F = 60 N hợp góc 45 độ kéo vật đi đoạn đường s = 50 m (Đề ôn CK1 02 - Phần III Câu 3)
\\begin{tikzpicture}[>=stealth, scale=0.85]
  \\draw[thick] (-0.5,0) -- (7.5,0);
  \\fill[blue!10, draw=black, thick] (0.5,0) rectangle (1.8,0.95);
  \\draw[dashed, gray] (5.2,0) rectangle (6.5,0.95);
  \\draw[dashed] (1.8,0.48) -- (5.2,0.48);
  \\draw[->, very thick, red!80!black] (1.8,0.48) -- (3.6,2.28) node[above right] {$\\vec{F}\\ (60\\text{ N})$};
  \\draw (2.6,0.48) arc (0:45:0.8);
  \\node at (2.92, 0.8) {$45^\\circ$};
  \\draw[<->, thick, blue!80!black] (1.15,-0.45) -- (5.85,-0.45) node[midway, below] {$s = 50\\text{ m}$};
  \\node[red!80!black, font=\\bfseries] at (5.8, 1.9) {$A = ?\\text{ (J)}$};
\\end{tikzpicture}`;

    case 'ck1_d2_p4_q2':
      return `% TikZ: Cân bằng của ba lực đồng quy F1, F2, F3 tại điểm O (Đề ôn CK1 02 - Phần IV Câu 2)
\\begin{tikzpicture}[>=stealth, scale=0.9]
  \\coordinate (O) at (0,0);
  \\coordinate (F1) at (30:2.5);
  \\coordinate (F2) at (-30:2.5);
  \\coordinate (F3) at (-3.2, 0);
  \\draw[->, very thick, blue!80!black] (O) -- (F1) node[above right] {$\\vec{F}_1\\ (25\\text{ N})$};
  \\draw[->, very thick, teal!80!black] (O) -- (F2) node[below right] {$\\vec{F}_2\\ (25\\text{ N})$};
  \\draw[->, very thick, red!80!black] (O) -- (F3) node[above] {$\\vec{F}_3\\ (|\\vec{F}_3| = ?)$};
  \\draw (-30:0.8) arc (-30:30:0.8);
  \\node at (1.15, 0) {$60^\\circ$};
  \\filldraw (O) circle (2.2pt) node[above left] {$O$};
\\end{tikzpicture}`;

    case 'ck1_d2_p4_q3':
      return `% TikZ: Tam giác ABC với A(2; 1), B(-1; -2), C(3; -2) và điểm di động M(?; 0) trên Ox (Đề ôn CK1 02 - Phần IV Câu 3)
\\begin{tikzpicture}[>=stealth, scale=0.75]
  \\draw[->, thick] (-2.2,0) -- (4.4,0) node[below] {$x$};
  \\draw[->, thick] (0,-2.8) -- (0,2.2) node[left] {$y$};
  \\node[above left] at (0,0) {$O$};
  \\coordinate (A) at (2,1);
  \\coordinate (B) at (-1,-2);
  \\coordinate (C) at (3,-2);
  \\coordinate (M) at (-0.5,0);
  \\draw[thick, fill=blue!8] (A) -- (B) -- (C) -- cycle;
  \\filldraw[blue!80!black] (A) circle (2.2pt) node[above right] {$A(2;1)$};
  \\filldraw[blue!80!black] (B) circle (2.2pt) node[below left] {$B(-1;-2)$};
  \\filldraw[blue!80!black] (C) circle (2.2pt) node[below right] {$C(3;-2)$};
  \\filldraw[red!80!black] (M) circle (2.4pt) node[above] {$M(?;0) \\in Ox$};
\\end{tikzpicture}`;

    case 'ck1_d2_p4_q4':
      return `% TikZ: Tam giác ABC vuông tại A, AB = a, AC = 2a, trung tuyến AM (Đề ôn CK1 02 - Phần IV Câu 4)
\\begin{tikzpicture}[>=stealth, scale=0.85]
  \\coordinate (A) at (0,0);
  \\coordinate (B) at (0,2.6);
  \\coordinate (C) at (5.2,0);
  \\coordinate (M) at (2.6,1.3);
  \\draw[thick, fill=blue!5] (A) -- (B) node[midway, left] {$AB = a$}
    -- (C) -- cycle node[midway, below] {$AC = 2a$};
  \\draw (0,0.32) -- (0.32,0.32) -- (0.32,0);
  \\draw[->, very thick, blue!80!black] (A) -- (M);
  \\draw[->, very thick, teal!80!black] (B) -- (C);
  \\filldraw (A) circle (2pt) node[below left] {$A$};
  \\filldraw (B) circle (2pt) node[above] {$B$};
  \\filldraw (C) circle (2pt) node[below right] {$C$};
  \\filldraw[red!80!black] (M) circle (2.2pt) node[above right] {$M$};
\\end{tikzpicture}`;

    case 'ck1_d3_p1_q2':
      return `% TikZ: Biểu diễn hai tập hợp A = (-2; 4] và B = [1; 6) trên trục số (Đề ôn CK1 03 - Phần I Câu 2)
\\begin{tikzpicture}[>=stealth, scale=0.85]
  \\draw[->, thick] (-3.2,0) -- (7.5,0) node[below] {$\\mathbb{R}$};
  \\foreach \\x in {-2, 1, 4, 6} {
    \\draw (\\x, 0.1) -- (\\x, -0.1) node[below] {$\\x$};
  }
  \\draw[very thick, blue!80!black] (-2, 1.2) -- (4, 1.2) node[midway, above=3pt] {$A = (-2; 4]$};
  \\node[blue!80!black, font=\\bfseries] at (-2, 1.2) {$($};
  \\node[blue!80!black, font=\\bfseries] at (4, 1.2) {$]$};
  \\draw[very thick, teal!80!black] (1, 0.6) -- (6, 0.6) node[midway, above=2pt] {$B = [1; 6)$};
  \\node[teal!80!black, font=\\bfseries] at (1, 0.6) {$[$};
  \\node[teal!80!black, font=\\bfseries] at (6, 0.6) {$)$};
  \\node[red!80!black, font=\\bfseries] at (5.8, 1.55) {$A \\setminus B = ?$};
\\end{tikzpicture}`;

    case 'ck1_d3_p1_q4':
      return `% TikZ: Tam giác MNP có MN = 5, MP = 8 và góc M = 60 độ (Đề ôn CK1 03 - Phần I Câu 4)
\\begin{tikzpicture}[scale=0.6]
  \\coordinate (M) at (0,0);
  \\coordinate (P) at (8,0);
  \\coordinate (N) at ({5*cos(60)}, {5*sin(60)});
  \\draw[thick, fill=blue!5] (M) -- (P) node[midway, below] {$MP = 8$}
    -- (N) node[midway, above right, red!80!black] {$NP = ?$}
    -- cycle node[midway, above left] {$MN = 5$};
  \\draw (1.1,0) arc (0:60:1.1);
  \\node at (1.5, 0.55) {$60^\\circ$};
  \\filldraw (M) circle (2.4pt) node[below left] {$M$};
  \\filldraw (P) circle (2.4pt) node[below right] {$P$};
  \\filldraw (N) circle (2.4pt) node[above] {$N$};
\\end{tikzpicture}`;

    case 'ck1_d3_p1_q5':
      return `% TikZ: Hình chữ nhật ABCD với vectơ mẫu AB (Đề ôn CK1 03 - Phần I Câu 5)
\\begin{tikzpicture}[>=stealth, scale=0.9]
  \\coordinate (A) at (0,0);
  \\coordinate (B) at (4.5,0);
  \\coordinate (C) at (4.5,2.4);
  \\coordinate (D) at (0,2.4);
  \\draw[thick, fill=blue!5] (B) -- (C) -- (D) -- (A);
  \\draw[->, very thick, blue!80!black] (A) -- (B) node[midway, below=3pt] {$\\overrightarrow{AB}$};
  \\draw (0,0.3) -- (0.3,0.3) -- (0.3,0);
  \\draw (0,2.1) -- (0.3,2.1) -- (0.3,2.4);
  \\filldraw (A) circle (1.8pt) node[below left] {$A$};
  \\filldraw (B) circle (1.8pt) node[below right] {$B$};
  \\filldraw (C) circle (1.8pt) node[above right] {$C$};
  \\filldraw (D) circle (1.8pt) node[above left] {$D$};
\\end{tikzpicture}`;

    case 'ck1_d3_p2_q1':
      return `% TikZ: Tam giác ABC trên Oxy với A(-1; 1), B(2; 2), C(1; -5) (Đề ôn CK1 03 - Phần II Câu 1)
\\begin{tikzpicture}[>=stealth, scale=0.6]
  \\draw[->, thick] (-2.2,0) -- (3.6,0) node[below] {$x$};
  \\draw[->, thick] (0,-5.8) -- (0,3.2) node[left] {$y$};
  \\node[below left] at (0,0) {$O$};
  \\coordinate (A) at (-1,1);
  \\coordinate (B) at (2,2);
  \\coordinate (C) at (1,-5);
  \\draw[thick, fill=blue!8] (A) -- (B) -- (C) -- cycle;
  \\filldraw[blue!80!black] (A) circle (2.4pt) node[above left] {$A(-1;1)$};
  \\filldraw[blue!80!black] (B) circle (2.4pt) node[above right] {$B(2;2)$};
  \\filldraw[blue!80!black] (C) circle (2.4pt) node[below right] {$C(1;-5)$};
\\end{tikzpicture}`;

    case 'ck1_d3_p3_q1':
      return `% TikZ: Bài toán tính chiều dài đường hầm xuyên núi AB = ? (Đề ôn CK1 03 - Phần III Câu 1)
\\begin{tikzpicture}[>=stealth, scale=0.85]
  \\coordinate (D) at (0,0);
  \\coordinate (C) at (2.2,0);
  \\coordinate (A) at (3.0,3.0);
  \\coordinate (B) at (5.92,1.0);
  \\draw[thick] (D) -- (C) node[midway, below] {$CD = 200\\text{ m}$};
  \\draw[thick] (D) -- (A);
  \\draw[thick] (C) -- (A);
  \\draw[thick] (C) -- (B) node[midway, below right] {$BC = 350\\text{ m}$};
  \\draw[dashed, very thick, red!80!black] (A) -- (B) node[midway, above right] {$AB = ?$};
  \\draw (0.65,0) arc (0:45:0.65);
  \\node at (0.92, 0.28) {$45^\\circ$};
  \\draw (1.55,0) arc (180:75:0.65);
  \\node at (1.92, 0.45) {$105^\\circ$};
  \\draw (2.82,0.16) arc (15:75:0.65);
  \\node at (2.75, 0.56) {$60^\\circ$};
  \\filldraw (A) circle (2pt) node[above] {$A$};
  \\filldraw (B) circle (2pt) node[right] {$B$};
  \\filldraw (C) circle (2pt) node[below] {$C$};
  \\filldraw (D) circle (2pt) node[below] {$D$};
\\end{tikzpicture}`;

    case 'ck1_d3_p3_q2':
      return `% TikZ: Tam giác ABC với BM = 2MC, I là trung điểm AM, BI cắt AC tại N (Đề ôn CK1 03 - Phần III Câu 2)
\\begin{tikzpicture}[scale=0.85]
  \\coordinate (A) at (1.8, 3.6);
  \\coordinate (B) at (0, 0);
  \\coordinate (C) at (6.0, 0);
  \\coordinate (M) at (4.0, 0);
  \\coordinate (I) at (2.9, 1.8);
  \\coordinate (N) at (3.48, 2.16);
  \\draw[thick, fill=blue!5] (A) -- (B) -- (C) -- cycle;
  \\draw[thick, blue!80!black] (A) -- (M);
  \\draw[thick, teal!80!black] (B) -- (N);
  \\filldraw (A) circle (1.8pt) node[above] {$A$};
  \\filldraw (B) circle (1.8pt) node[below left] {$B$};
  \\filldraw (C) circle (1.8pt) node[below right] {$C$};
  \\filldraw[blue!80!black] (M) circle (2pt) node[below] {$M$};
  \\filldraw[teal!80!black] (I) circle (2pt) node[above left] {$I$};
  \\filldraw[red!80!black] (N) circle (2.2pt) node[above right] {$N$};
\\end{tikzpicture}`;

    case 'ck1_d3_p3_q3':
      return `% TikZ: Kéo xe đẩy hành lí quãng đường 40 m, góc 30 độ, công A = 2000 J, tìm |F| = ? (Đề ôn CK1 03 - Phần III Câu 3)
\\begin{tikzpicture}[>=stealth, scale=0.85]
  \\draw[thick] (-0.5,0) -- (7.5,0);
  \\fill[blue!10, draw=black, thick] (0.5,0.2) rectangle (1.9,1.1);
  \\draw[dashed, gray] (5.2,0.2) rectangle (6.6,1.1);
  \\draw[dashed] (1.9,0.65) -- (5.2,0.65);
  \\draw[->, very thick, red!80!black] (1.9,0.65) -- (4.1,1.92) node[above right] {$|\\vec{F}| = ?$};
  \\draw (2.7,0.65) arc (0:30:0.8);
  \\node at (3.05, 0.87) {$30^\\circ$};
  \\draw[<->, thick, blue!80!black] (1.2,-0.45) -- (5.9,-0.45) node[midway, below] {$d = 40\\text{ m},\\ A = 2000\\text{ J}$};
\\end{tikzpicture}`;

    case 'ck1_d3_p4_q1':
      return `% TikZ: Tứ giác ABCD có M, N lần lượt là trung điểm AB và CD (Đề ôn CK1 03 - Phần IV Câu 1)
\\begin{tikzpicture}[scale=0.85]
  \\coordinate (A) at (0,0);
  \\coordinate (B) at (1.0,2.8);
  \\coordinate (C) at (5.0,2.6);
  \\coordinate (D) at (5.8,-0.2);
  \\coordinate (M) at (0.5,1.4);
  \\coordinate (N) at (5.4,1.2);
  \\draw[thick, fill=blue!5] (A) -- (B) -- (C) -- (D) -- cycle;
  \\draw[thick, red!80!black] (M) -- (N);
  \\filldraw (A) circle (1.8pt) node[below left] {$A$};
  \\filldraw (B) circle (1.8pt) node[above left] {$B$};
  \\filldraw (C) circle (1.8pt) node[above right] {$C$};
  \\filldraw (D) circle (1.8pt) node[below right] {$D$};
  \\filldraw[red!80!black] (M) circle (2pt) node[left] {$M$};
  \\filldraw[red!80!black] (N) circle (2pt) node[right] {$N$};
\\end{tikzpicture}`;

    case 'ck1_d3_p4_q2':
      return `% TikZ: Tổng hợp vận tốc ca nô qua khúc sông thẳng (vn = 6 km/h, vr = 18 km/h, góc 120 độ) (Đề ôn CK1 03 - Phần IV Câu 2)
\\begin{tikzpicture}[>=stealth, scale=0.8]
  \\coordinate (O) at (3.0,0);
  \\coordinate (Vn) at (4.5,0);
  \\coordinate (Vr) at (0.75,3.897);
  \\coordinate (V) at (2.25,3.897);
  \\draw[->, very thick, teal!80!black] (O) -- (Vn) node[midway, below] {$\\vec{v}_n\\ (6\\text{ km/h})$};
  \\draw[->, very thick, blue!80!black] (O) -- (Vr) node[midway, left] {$\\vec{v}_r\\ (18\\text{ km/h})$};
  \\draw[dashed, gray] (Vr) -- (V) -- (Vn);
  \\draw[->, very thick, red!80!black] (O) -- (V) node[midway, right] {$|\\vec{v}| = ?$};
  \\draw (3.85,0) arc (0:120:0.85);
  \\node at (3.35, 0.65) {$120^\\circ$};
\\end{tikzpicture}`;

    case 'ck1_d3_p4_q3':
      return `% TikZ: Tam giác ABC với A(1; 2), B(-2; 5), C(4; 3) tìm trực tâm H(?; ?) (Đề ôn CK1 03 - Phần IV Câu 3)
\\begin{tikzpicture}[>=stealth, scale=0.65]
  \\draw[->, thick] (-2.8,0) -- (4.8,0) node[below] {$x$};
  \\draw[->, thick] (0,-1.2) -- (0,5.8) node[left] {$y$};
  \\node[below left] at (0,0) {$O$};
  \\coordinate (A) at (1,2);
  \\coordinate (B) at (-2,5);
  \\coordinate (C) at (4,3);
  \\draw[thick, fill=blue!8] (A) -- (B) -- (C) -- cycle;
  \\filldraw[blue!80!black] (A) circle (2.2pt) node[below] {$A(1;2)$};
  \\filldraw[blue!80!black] (B) circle (2.2pt) node[above left] {$B(-2;5)$};
  \\filldraw[blue!80!black] (C) circle (2.2pt) node[above right] {$C(4;3)$};
\\end{tikzpicture}`;

    case 'ck1_d3_p4_q4':
      return `% TikZ: Hình thoi ABCD cạnh a, góc BAD = 60 độ, trung điểm M của BC (Đề ôn CK1 03 - Phần IV Câu 4)
\\begin{tikzpicture}[>=stealth, scale=0.85]
  \\coordinate (A) at (0,0);
  \\coordinate (B) at (4,0);
  \\coordinate (D) at (2, 3.464);
  \\coordinate (C) at (6, 3.464);
  \\coordinate (M) at (5, 1.732);
  \\draw[thick, fill=blue!5] (A) -- (B) node[midway, below] {$a$}
    -- (C) -- (D) -- cycle node[midway, left] {$a$};
  \\draw (0.85,0) arc (0:60:0.85);
  \\node at (1.15, 0.45) {$60^\\circ$};
  \\draw[->, very thick, blue!80!black] (A) -- (M);
  \\draw[->, very thick, teal!80!black] (B) -- (D);
  \\filldraw (A) circle (2pt) node[below left] {$A$};
  \\filldraw (B) circle (2pt) node[below right] {$B$};
  \\filldraw (C) circle (2pt) node[above right] {$C$};
  \\filldraw (D) circle (2pt) node[above left] {$D$};
  \\filldraw[red!80!black] (M) circle (2.2pt) node[right] {$M$};
\\end{tikzpicture}`;

    case 'ck1_d4_p1_q4':
      return `% TikZ: Tam giác ABC có AB = 3, AC = 5, BC = 7, tìm góc A (Đề ôn CK1 04 - Phần I Câu 4)
\\begin{tikzpicture}[scale=0.65]
  \\coordinate (B) at (0,0);
  \\coordinate (C) at (7,0);
  \\coordinate (A) at (2.14, 1.85);
  \\draw[thick, fill=blue!5] (B) -- (C) node[midway, below] {$BC = 7$}
    -- (A) node[midway, above right] {$AC = 5$}
    -- cycle node[midway, above left] {$AB = 3$};
  \\filldraw (A) circle (2.2pt) node[above] {$A\\ (\\widehat{A} = ?)$};
  \\filldraw (B) circle (2.2pt) node[below left] {$B$};
  \\filldraw (C) circle (2.2pt) node[below right] {$C$};
\\end{tikzpicture}`;

    case 'ck1_d4_p1_q6':
      return `% TikZ: Hình bình hành MNPQ có tâm O (Đề ôn CK1 04 - Phần I Câu 6)
\\begin{tikzpicture}[scale=0.85]
  \\coordinate (M) at (0,0);
  \\coordinate (N) at (4.6,0);
  \\coordinate (P) at (5.6,2.4);
  \\coordinate (Q) at (1.0,2.4);
  \\coordinate (O) at (2.8,1.2);
  \\draw[thick, fill=blue!5] (M) -- (N) -- (P) -- (Q) -- cycle;
  \\draw[dashed, gray] (M) -- (P) (N) -- (Q);
  \\filldraw (M) circle (2pt) node[below left] {$M$};
  \\filldraw (N) circle (2pt) node[below right] {$N$};
  \\filldraw (P) circle (2pt) node[above right] {$P$};
  \\filldraw (Q) circle (2pt) node[above left] {$Q$};
  \\filldraw[red!80!black] (O) circle (2.2pt) node[above=3pt] {$O$};
\\end{tikzpicture}`;

    case 'ck1_d4_p2_q1':
      return `% TikZ: Tam giác ABC trên Oxy với A(1; -2), B(4; 2), C(-2; 6) (Đề ôn CK1 04 - Phần II Câu 1)
\\begin{tikzpicture}[>=stealth, scale=0.52]
  \\draw[->, thick] (-3.2,0) -- (5.4,0) node[below] {$x$};
  \\draw[->, thick] (0,-3.2) -- (0,7.2) node[left] {$y$};
  \\node[below left] at (0,0) {$O$};
  \\coordinate (A) at (1,-2);
  \\coordinate (B) at (4,2);
  \\coordinate (C) at (-2,6);
  \\draw[thick, fill=blue!8] (A) -- (B) -- (C) -- cycle;
  \\filldraw[blue!80!black] (A) circle (2.5pt) node[below right] {$A(1;-2)$};
  \\filldraw[blue!80!black] (B) circle (2.5pt) node[above right] {$B(4;2)$};
  \\filldraw[blue!80!black] (C) circle (2.5pt) node[above left] {$C(-2;6)$};
\\end{tikzpicture}`;

    case 'ck1_d4_p3_q1':
      return `% TikZ: Hai ô tô xuất phát từ ngã tư O góc 120 độ (Đề ôn CK1 04 - Phần III Câu 1)
\\begin{tikzpicture}[>=stealth, scale=0.75]
  \\coordinate (O) at (0,0);
  \\coordinate (A) at ({-3.2*cos(60)}, {3.2*sin(60)});
  \\coordinate (B) at (3.8,0);
  \\draw[->, very thick, blue!80!black] (O) -- (A) node[above left] {$A$ (Ô tô 1: $50\\text{ km/h}$)};
  \\draw[->, very thick, teal!80!black] (O) -- (B) node[below] {$B$ (Ô tô 2: $60\\text{ km/h}$)};
  \\draw[dashed, thick, red!80!black] (A) -- (B) node[midway, above right] {$140\\text{ km}$};
  \\draw (0.75,0) arc (0:120:0.75);
  \\node at (0.3, 0.55) {$120^\\circ$};
  \\filldraw (O) circle (2.2pt) node[below] {$O$ (Ngã tư)};
\\end{tikzpicture}`;

    case 'ck1_d4_p3_q2':
      return `% TikZ: Tam giác ABC với trung điểm M của AB và BP = 2PC (Đề ôn CK1 04 - Phần III Câu 2)
\\begin{tikzpicture}[>=stealth, scale=0.85]
  \\coordinate (A) at (1.5, 3.6);
  \\coordinate (B) at (0, 0);
  \\coordinate (C) at (5.4, 0);
  \\coordinate (M) at (0.75, 1.8);
  \\coordinate (P) at (3.6, 0);
  \\draw[thick, fill=blue!5] (A) -- (B) -- (C) -- cycle;
  \\draw[->, very thick, red!80!black] (M) -- (P);
  \\filldraw (A) circle (2pt) node[above] {$A$};
  \\filldraw (B) circle (2pt) node[below left] {$B$};
  \\filldraw (C) circle (2pt) node[below right] {$C$};
  \\filldraw[blue!80!black] (M) circle (2.2pt) node[left] {$M$};
  \\filldraw[teal!80!black] (P) circle (2.2pt) node[below] {$P$};
\\end{tikzpicture}`;

    case 'ck1_d4_p3_q3':
      return `% TikZ: Kéo kiện hàng bằng lực F = 180 N góc 40 độ trên đoạn 15 m (Đề ôn CK1 04 - Phần III Câu 3)
\\begin{tikzpicture}[>=stealth, scale=0.85]
  \\draw[thick] (-0.5,0) -- (6.2,0);
  \\draw[thick, fill=blue!10] (0.5,0) rectangle (1.7,0.9);
  \\draw[dashed, gray] (4.4,0) rectangle (5.6,0.9);
  \\draw[->, very thick, red!80!black] (1.7,0.45) -- ++(40:2.4) node[above right] {$\\vec{F}\\ (180\\text{ N})$};
  \\draw[dashed, ->, blue!80!black] (1.7,0.45) -- (4.3,0.45);
  \\draw (2.5,0.45) arc (0:40:0.8);
  \\node at (2.85,0.72) {$40^\\circ$};
  \\draw[<->, blue!80!black] (1.1,-0.35) -- (5.0,-0.35) node[midway, below] {$d = 15\\text{ m}$};
\\end{tikzpicture}`;

    case 'ck1_d4_p4_q1':
      return `% TikZ: Ngũ giác MNPQR (Đề ôn CK1 04 - Phần IV Câu 1)
\\begin{tikzpicture}[scale=0.9]
  \\coordinate (M) at (90:2);
  \\coordinate (N) at (18:2);
  \\coordinate (P) at (-54:2);
  \\coordinate (Q) at (-126:2);
  \\coordinate (R) at (162:2);
  \\draw[thick, fill=blue!5] (M) -- (N) -- (P) -- (Q) -- (R) -- cycle;
  \\foreach \\pt/\\pos in {M/above, N/right, P/below right, Q/below left, R/left} {
    \\filldraw[blue!80!black] (\\pt) circle (2pt) node[\\pos] {$\\pt$};
  }
\\end{tikzpicture}`;

    case 'ck1_d4_p4_q2':
      return `% TikZ: Hai lực F1 = 50 N và F2 = 80 N tạo góc 60 độ tại O (Đề ôn CK1 04 - Phần IV Câu 2)
\\begin{tikzpicture}[>=stealth, scale=0.85]
  \\coordinate (O) at (0,0);
  \\coordinate (A) at (60:2.5);
  \\coordinate (B) at (4.0,0);
  \\coordinate (C) at ($(A)+(B)$);
  \\draw[dashed, gray] (A) -- (C) -- (B);
  \\draw[->, very thick, blue!80!black] (O) -- (A) node[midway, left] {$\\vec{F}_1\\ (50\\text{ N})$};
  \\draw[->, very thick, teal!80!black] (O) -- (B) node[midway, below] {$\\vec{F}_2\\ (80\\text{ N})$};
  \\draw[->, very thick, red!80!black] (O) -- (C) node[above right] {$|\\vec{F}| = ?$};
  \\draw (0.75,0) arc (0:60:0.75);
  \\node at (0.95, 0.42) {$60^\\circ$};
  \\filldraw (O) circle (2pt) node[below left] {$O$};
\\end{tikzpicture}`;

    case 'ck1_d4_p4_q3':
      return `% TikZ: Hai điểm A(1; 2), B(3; 6) và điểm M(0; ?) trên trục Oy (Đề ôn CK1 04 - Phần IV Câu 3)
\\begin{tikzpicture}[>=stealth, scale=0.62]
  \\draw[->, thick] (-1.4,0) -- (4.6,0) node[below] {$x$};
  \\draw[->, thick] (0,-1.0) -- (0,7.2) node[left] {$y$};
  \\node[below left] at (0,0) {$O$};
  \\coordinate (A) at (1,2);
  \\coordinate (B) at (3,6);
  \\coordinate (M) at (0,1);
  \\draw[thick, fill=blue!8] (A) -- (B) -- (M) -- cycle;
  \\filldraw[blue!80!black] (A) circle (2.4pt) node[right] {$A(1;2)$};
  \\filldraw[blue!80!black] (B) circle (2.4pt) node[above right] {$B(3;6)$};
  \\filldraw[red!80!black] (M) circle (2.5pt) node[left] {$M(0;?) \\in Oy$};
\\end{tikzpicture}`;

    case 'ck1_d4_p4_q4':
      return `% TikZ: Hình thang vuông ABCD vuông tại A, B với AD = 6, BC = 2, AB = 4, M trung điểm CD (Đề ôn CK1 04 - Phần IV Câu 4)
\\begin{tikzpicture}[>=stealth, scale=0.75]
  \\coordinate (A) at (0,0);
  \\coordinate (D) at (6,0);
  \\coordinate (B) at (0,4);
  \\coordinate (C) at (2,4);
  \\coordinate (M) at (4,2);
  \\draw[thick, fill=blue!5] (A) -- (B) node[midway, left] {$AB = 4$}
    -- (C) node[midway, above] {$BC = 2$}
    -- (D) -- cycle node[midway, below] {$AD = 6$};
  \\draw (0,0.35) -- (0.35,0.35) -- (0.35,0);
  \\draw (0,3.65) -- (0.35,3.65) -- (0.35,4);
  \\draw[->, very thick, blue!80!black] (A) -- (M);
  \\draw[->, very thick, teal!80!black] (B) -- (D);
  \\filldraw (A) circle (2pt) node[below left] {$A$};
  \\filldraw (B) circle (2pt) node[above left] {$B$};
  \\filldraw (C) circle (2pt) node[above right] {$C$};
  \\filldraw (D) circle (2pt) node[below right] {$D$};
  \\filldraw[red!80!black] (M) circle (2.2pt) node[above right] {$M$};
\\end{tikzpicture}`;

    case 'ck1_d5_p1_q4':
      return `% TikZ: Tam giác ABC có góc A = 45 độ, góc B = 60 độ, BC = 6 căn 2 (Đề ôn CK1 05 - Phần I Câu 4)
\\begin{tikzpicture}[scale=0.85]
  \\coordinate (A) at (0,0);
  \\coordinate (B) at (4.8,0);
  \\coordinate (C) at (3.04, 3.04);
  \\draw[thick, fill=blue!5] (A) -- (B)
    -- (C) node[midway, above right] {$BC = 6\\sqrt{2}$}
    -- cycle node[midway, above left, red!80!black] {$AC = ?$};
  \\draw (0.75,0) arc (0:45:0.75);
  \\node at (1.05, 0.32) {$45^\\circ$};
  \\draw (4.1,0) arc (180:120:0.7);
  \\node at (3.92, 0.35) {$60^\\circ$};
  \\filldraw (A) circle (2pt) node[below left] {$A$};
  \\filldraw (B) circle (2pt) node[below right] {$B$};
  \\filldraw (C) circle (2pt) node[above] {$C$};
\\end{tikzpicture}`;

    case 'ck1_d5_p1_q5':
      return `% TikZ: Hình bình hành ABCD với vectơ mẫu AD (Đề ôn CK1 05 - Phần I Câu 5)
\\begin{tikzpicture}[>=stealth, scale=0.85]
  \\coordinate (A) at (0,0);
  \\coordinate (B) at (4.4,0);
  \\coordinate (C) at (5.4,2.4);
  \\coordinate (D) at (1.0,2.4);
  \\draw[thick, fill=blue!5] (A) -- (B) -- (C) -- (D);
  \\draw[->, very thick, blue!80!black] (A) -- (D) node[midway, left] {$\\overrightarrow{AD}$};
  \\filldraw (A) circle (2pt) node[below left] {$A$};
  \\filldraw (B) circle (2pt) node[below right] {$B$};
  \\filldraw (C) circle (2pt) node[above right] {$C$};
  \\filldraw (D) circle (2pt) node[above left] {$D$};
\\end{tikzpicture}`;

    case 'ck1_d5_p1_q10':
      return `% TikZ: Tam giác ABC vuông tại A, AB = 4, AC = 3, tính tích vô hướng AB . BC (Đề ôn CK1 05 - Phần I Câu 10)
\\begin{tikzpicture}[>=stealth, scale=0.85]
  \\coordinate (A) at (0,0);
  \\coordinate (B) at (0,3.2);
  \\coordinate (C) at (2.4,0);
  \\draw[thick, fill=blue!5] (A) -- (C) node[midway, below] {$AC = 3$};
  \\draw[->, very thick, blue!80!black] (A) -- (B) node[midway, left] {$AB = 4$};
  \\draw[->, very thick, teal!80!black] (B) -- (C);
  \\draw (0,0.32) -- (0.32,0.32) -- (0.32,0);
  \\filldraw (A) circle (2pt) node[below left] {$A$};
  \\filldraw (B) circle (2pt) node[above] {$B$};
  \\filldraw (C) circle (2pt) node[below right] {$C$};
\\end{tikzpicture}`;

    case 'ck1_d5_p2_q1':
      return `% TikZ: Tam giác ABC trên Oxy với A(1; 4), B(-2; 0), C(4; 0) (Đề ôn CK1 05 - Phần II Câu 1)
\\begin{tikzpicture}[>=stealth, scale=0.72]
  \\draw[->, thick] (-3.2,0) -- (5.2,0) node[below] {$x$};
  \\draw[->, thick] (0,-1.0) -- (0,5.2) node[left] {$y$};
  \\node[below left] at (0,0) {$O$};
  \\coordinate (A) at (1,4);
  \\coordinate (B) at (-2,0);
  \\coordinate (C) at (4,0);
  \\draw[thick, fill=blue!8] (A) -- (B) -- (C) -- cycle;
  \\filldraw[blue!80!black] (A) circle (2.4pt) node[above right] {$A(1;4)$};
  \\filldraw[blue!80!black] (B) circle (2.4pt) node[below] {$B(-2;0)$};
  \\filldraw[blue!80!black] (C) circle (2.4pt) node[below] {$C(4;0)$};
\\end{tikzpicture}`;

    case 'ck1_d5_p3_q1':
      return `% TikZ: Tháp hải đăng CD = 30 m trên đỉnh đồi nhìn điểm A dưới góc 30 và 60 độ (Đề ôn CK1 05 - Phần III Câu 1)
\\begin{tikzpicture}[scale=0.8]
  \\coordinate (H) at (0,0);
  \\coordinate (A) at (-2.4,0);
  \\coordinate (D) at (0,1.4);
  \\coordinate (C) at (0,4.2);
  \\draw[thick] (-3.6,0) -- (1.4,0);
  \\draw[very thick, blue!80!black] (D) -- (C) node[midway, right] {$30\\text{ m}$};
  \\draw[dashed, thick, red!80!black] (D) -- (H) node[midway, right] {$h = ?$};
  \\draw[thick] (C) -- (A) -- (D);
  \\draw (-0.28,0) -- (-0.28,0.28) -- (0,0.28);
  \\filldraw (A) circle (2pt) node[below] {$A$};
  \\filldraw (H) circle (1.8pt) node[below] {$H$};
  \\filldraw (D) circle (2pt) node[right] {$D$ (Chân tháp)};
  \\filldraw (C) circle (2pt) node[right] {$C$ (Đỉnh tháp)};
\\end{tikzpicture}`;

    case 'ck1_d5_p3_q2':
      return `% TikZ: Tam giác ABC và điểm M thỏa mãn MA + 2MB + 3MC = 0 (Đề ôn CK1 05 - Phần III Câu 2)
\\begin{tikzpicture}[>=stealth, scale=0.85]
  \\coordinate (A) at (1.8, 3.6);
  \\coordinate (B) at (0, 0);
  \\coordinate (C) at (5.6, 0);
  \\coordinate (M) at (2.8, 0.85);
  \\draw[thick, fill=blue!5] (A) -- (B) -- (C) -- cycle;
  \\draw[->, very thick, red!80!black] (A) -- (M);
  \\draw[->, very thick, blue!80!black] (A) -- (B);
  \\draw[->, very thick, teal!80!black] (A) -- (C);
  \\filldraw (A) circle (2pt) node[above] {$A$};
  \\filldraw (B) circle (2pt) node[below left] {$B$};
  \\filldraw (C) circle (2pt) node[below right] {$C$};
  \\filldraw[red!80!black] (M) circle (2.2pt) node[below right] {$M$};
\\end{tikzpicture}`;

    case 'ck1_d5_p3_q3':
      return `% TikZ: Kéo vật bằng lực F = 150 N góc 35 độ trên đoạn đường 12 m (Đề ôn CK1 05 - Phần III Câu 3)
\\begin{tikzpicture}[>=stealth, scale=0.85]
  \\draw[thick] (-0.5,0) -- (6.2,0);
  \\draw[thick, fill=blue!10] (0.5,0) rectangle (1.7,0.9);
  \\draw[dashed, gray] (4.4,0) rectangle (5.6,0.9);
  \\draw[->, very thick, red!80!black] (1.7,0.45) -- ++(35:2.4) node[above right] {$\\vec{F}\\ (150\\text{ N})$};
  \\draw[dashed, ->, blue!80!black] (1.7,0.45) -- (4.3,0.45);
  \\draw (2.5,0.45) arc (0:35:0.8);
  \\node at (2.85,0.68) {$35^\\circ$};
  \\draw[<->, blue!80!black] (1.1,-0.35) -- (5.0,-0.35) node[midway, below] {$d = 12\\text{ m}$};
\\end{tikzpicture}`;

    case 'ck1_d5_p4_q1':
      return `% TikZ: Hình bình hành ABCD có tâm O (Đề ôn CK1 05 - Phần IV Câu 1)
\\begin{tikzpicture}[scale=0.85]
  \\coordinate (A) at (0,0);
  \\coordinate (B) at (4.6,0);
  \\coordinate (C) at (5.6,2.4);
  \\coordinate (D) at (1.0,2.4);
  \\coordinate (O) at (2.8,1.2);
  \\draw[thick, fill=blue!5] (A) -- (B) -- (C) -- (D) -- cycle;
  \\draw[dashed, gray] (A) -- (C) (B) -- (D);
  \\filldraw (A) circle (2pt) node[below left] {$A$};
  \\filldraw (B) circle (2pt) node[below right] {$B$};
  \\filldraw (C) circle (2pt) node[above right] {$C$};
  \\filldraw (D) circle (2pt) node[above left] {$D$};
  \\filldraw[red!80!black] (O) circle (2.2pt) node[above=3pt] {$O$};
\\end{tikzpicture}`;

    case 'ck1_d5_p4_q2':
      return `% TikZ: Vật đứng yên chịu tác dụng 3 lực đồng quy F1 = F2 = 40 N góc 70 độ và F3 (Đề ôn CK1 05 - Phần IV Câu 2)
\\begin{tikzpicture}[>=stealth, scale=0.85]
  \\coordinate (O) at (0,0);
  \\draw[->, very thick, blue!80!black] (O) -- (35:2.4) node[right] {$\\vec{F}_1\\ (40\\text{ N})$};
  \\draw[->, very thick, teal!80!black] (O) -- (-35:2.4) node[right] {$\\vec{F}_2\\ (40\\text{ N})$};
  \\draw[->, very thick, red!80!black] (O) -- (180:3.2) node[above] {$\\vec{F}_3\\ (|\\vec{F}_3| = ?)$};
  \\draw (-35:0.9) arc (-35:35:0.9);
  \\node at (1.25, 0) {$70^\\circ$};
  \\filldraw (O) circle (2.2pt) node[above left] {$O$};
\\end{tikzpicture}`;

    case 'ck1_d5_p4_q3':
      return `% TikZ: Tam giác ABC với A(2; 5), B(-1; 2), C(5; -1) và điểm di động M(?; 0) trên Ox (Đề ôn CK1 05 - Phần IV Câu 3)
\\begin{tikzpicture}[>=stealth, scale=0.58]
  \\draw[->, thick] (-2.2,0) -- (6.2,0) node[below] {$x$};
  \\draw[->, thick] (0,-2.0) -- (0,6.2) node[left] {$y$};
  \\node[below left] at (0,0) {$O$};
  \\coordinate (A) at (2,5);
  \\coordinate (B) at (-1,2);
  \\coordinate (C) at (5,-1);
  \\coordinate (M) at (-0.8,0);
  \\draw[thick, fill=blue!8] (A) -- (B) -- (C) -- cycle;
  \\filldraw[blue!80!black] (A) circle (2.4pt) node[above right] {$A(2;5)$};
  \\filldraw[blue!80!black] (B) circle (2.4pt) node[above left] {$B(-1;2)$};
  \\filldraw[blue!80!black] (C) circle (2.4pt) node[below right] {$C(5;-1)$};
  \\filldraw[red!80!black] (M) circle (2.5pt) node[below] {$M(?;0) \\in Ox$};
\\end{tikzpicture}`;

    case 'ck1_d5_p4_q4':
      return `% TikZ: Tam giác ABC vuông tại A, AB = a, AC = 2a, trung tuyến AM (Đề ôn CK1 05 - Phần IV Câu 4)
\\begin{tikzpicture}[>=stealth, scale=0.85]
  \\coordinate (A) at (0,0);
  \\coordinate (B) at (0,2.6);
  \\coordinate (C) at (5.2,0);
  \\coordinate (M) at (2.6,1.3);
  \\draw[thick, fill=blue!5] (A) -- (B) node[midway, left] {$AB = a$}
    -- (C) -- cycle node[midway, below] {$AC = 2a$};
  \\draw (0,0.32) -- (0.32,0.32) -- (0.32,0);
  \\draw[->, very thick, blue!80!black] (A) -- (M);
  \\draw[->, very thick, teal!80!black] (B) -- (C);
  \\filldraw (A) circle (2pt) node[below left] {$A$};
  \\filldraw (B) circle (2pt) node[above] {$B$};
  \\filldraw (C) circle (2pt) node[below right] {$C$};
  \\filldraw[red!80!black] (M) circle (2.2pt) node[above right] {$M$};
\\end{tikzpicture}`;

    default:
      return null;
  }
}

/**
 * Hình vẽ vector SVG sắc nét chuẩn SGK cho các câu hỏi trong 2 đề ôn CK1 (không tiết lộ đáp án)
 */
export function renderCk1DiagramSvg(diagramType: string): React.ReactNode | null {
  const svgClass =
    'w-full max-w-lg mx-auto h-auto select-none rounded-lg bg-white border border-slate-300 shadow-xs';

  switch (diagramType) {
    /* ========================= ĐỀ ÔN CK1 01 ========================= */

    case 'ck1_d1_p1_q2':
      return (
        <svg viewBox="0 0 520 148" className={svgClass}>
          <defs>
            <marker id="ck1-arr-dark" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#0f172a" />
            </marker>
          </defs>

          {/* Trục số R */}
          <line x1="30" y1="112" x2="490" y2="112" stroke="#0f172a" strokeWidth="1.8" markerEnd="url(#ck1-arr-dark)" />
          <text x="488" y="132" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14" fontWeight="bold" textAnchor="end">
            ℝ
          </text>

          {/* Đường gióng đứt xuống trục số */}
          <line x1="100" y1="42" x2="100" y2="112" stroke="#94a3b8" strokeWidth="1.1" strokeDasharray="4 3" />
          <line x1="220" y1="76" x2="220" y2="112" stroke="#94a3b8" strokeWidth="1.1" strokeDasharray="4 3" />
          <line x1="340" y1="42" x2="340" y2="112" stroke="#94a3b8" strokeWidth="1.1" strokeDasharray="4 3" />
          <line x1="430" y1="76" x2="430" y2="112" stroke="#94a3b8" strokeWidth="1.1" strokeDasharray="4 3" />

          {/* Các vạch chia mốc */}
          {[
            { x: 100, label: '−3' },
            { x: 220, label: '1' },
            { x: 340, label: '5' },
            { x: 430, label: '8' },
          ].map((tk) => (
            <g key={tk.label}>
              <line x1={tk.x} y1="106" x2={tk.x} y2="118" stroke="#0f172a" strokeWidth="1.6" />
              <text x={tk.x} y="135" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold" textAnchor="middle">
                {tk.label}
              </text>
            </g>
          ))}

          {/* Tập hợp A = (-3; 5] */}
          <line x1="100" y1="42" x2="340" y2="42" stroke="#1d4ed8" strokeWidth="3.2" />
          <text x="100" y="47.5" fill="#1d4ed8" fontFamily={MATH_SERIF} fontSize="20" fontWeight="bold" textAnchor="middle">
            (
          </text>
          <text x="340" y="47.5" fill="#1d4ed8" fontFamily={MATH_SERIF} fontSize="20" fontWeight="bold" textAnchor="middle">
            ]
          </text>
          <text x="220" y="29" fill="#1d4ed8" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold" textAnchor="middle">
            A = (−3; 5]
          </text>

          {/* Tập hợp B = [1; 8) */}
          <line x1="220" y1="76" x2="430" y2="76" stroke="#0f766e" strokeWidth="3.2" />
          <text x="220" y="81.5" fill="#0f766e" fontFamily={MATH_SERIF} fontSize="20" fontWeight="bold" textAnchor="middle">
            [
          </text>
          <text x="430" y="81.5" fill="#0f766e" fontFamily={MATH_SERIF} fontSize="20" fontWeight="bold" textAnchor="middle">
            )
          </text>
          <text x="365" y="65" fill="#0f766e" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold" textAnchor="middle">
            B = [1; 8)
          </text>

          {/* Badge hỏi kết quả */}
          <rect x="388" y="12" width="110" height="26" rx="6" fill="#fef2f2" stroke="#fecaca" strokeWidth="1.2" />
          <text x="443" y="30" fill="#dc2626" fontFamily={MATH_SERIF} fontSize="14" fontWeight="bold" textAnchor="middle">
            A ∪ B = ?
          </text>
        </svg>
      );

    case 'ck1_d1_p1_q4':
      return (
        <svg viewBox="0 0 470 235" className={svgClass}>
          {/* Tam giác ABC: B(160, 192), C(400, 192), A(88, 67) */}
          <polygon points="88,67 160,192 400,192" fill="#eff6ff" stroke="#0f172a" strokeWidth="2" strokeLinejoin="round" />

          {/* Cung góc B chưa biết */}
          <path d="M 196 192 A 36 36 0 0 0 142 160.8" fill="none" stroke="#dc2626" strokeWidth="1.8" />
          <text x="172" y="170" fill="#dc2626" fontFamily={MATH_SERIF} fontSize="16" fontWeight="bold" textAnchor="middle">
            ?
          </text>

          {/* Các đỉnh */}
          <circle cx="88" cy="67" r="3.2" fill="#0f172a" />
          <circle cx="160" cy="192" r="3.2" fill="#dc2626" />
          <circle cx="400" cy="192" r="3.2" fill="#0f172a" />

          <text x="80" y="56" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold" textAnchor="middle">
            A
          </text>
          <text x="148" y="213" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold" textAnchor="middle">
            B
          </text>
          <text x="412" y="208" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">
            C
          </text>

          {/* Nhãn độ dài ba cạnh */}
          <text x="108" y="142" fill="#1d4ed8" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold" textAnchor="end">
            AB = 6
          </text>
          <text x="280" y="214" fill="#1d4ed8" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold" textAnchor="middle">
            BC = 10
          </text>
          <text x="262" y="114" fill="#1d4ed8" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold">
            AC = 14
          </text>
        </svg>
      );

    case 'ck1_d1_p1_q6':
    case 'ck1_d2_p4_q1':
      return (
        <svg viewBox="0 0 460 220" className={svgClass}>
          {/* Hình bình hành ABCD: A(85,175), B(325,175), C(375,48), D(135,48), O(230,111.5) */}
          <polygon points="85,175 325,175 375,48 135,48" fill="#eff6ff" stroke="#0f172a" strokeWidth="2" strokeLinejoin="round" />

          {/* Hai đường chéo */}
          <line x1="85" y1="175" x2="375" y2="48" stroke="#64748b" strokeWidth="1.5" strokeDasharray="5 4" />
          <line x1="325" y1="175" x2="135" y2="48" stroke="#64748b" strokeWidth="1.5" strokeDasharray="5 4" />

          {/* Các đỉnh & tâm O */}
          <circle cx="85" cy="175" r="3.2" fill="#0f172a" />
          <circle cx="325" cy="175" r="3.2" fill="#0f172a" />
          <circle cx="375" cy="48" r="3.2" fill="#0f172a" />
          <circle cx="135" cy="48" r="3.2" fill="#0f172a" />
          <circle cx="230" cy="111.5" r="3.5" fill="#1d4ed8" />

          <text x="72" y="190" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">
            A
          </text>
          <text x="330" y="192" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">
            B
          </text>
          <text x="383" y="44" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">
            C
          </text>
          <text x="122" y="42" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">
            D
          </text>
          <text x="230" y="96" fill="#1d4ed8" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold" textAnchor="middle">
            O
          </text>
        </svg>
      );

    case 'ck1_d1_p2_q1':
      return (
        <svg viewBox="0 0 440 275" className={svgClass}>
          <defs>
            <marker id="ck1-oxy1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#0f172a" />
            </marker>
          </defs>

          {/* Trục tọa độ Oxy: O(170, 232), 1 đơn vị = 38px */}
          <line x1="55" y1="232" x2="395" y2="232" stroke="#0f172a" strokeWidth="1.7" markerEnd="url(#ck1-oxy1)" />
          <line x1="170" y1="262" x2="170" y2="18" stroke="#0f172a" strokeWidth="1.7" markerEnd="url(#ck1-oxy1)" />
          <text x="392" y="250" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold" textAnchor="end">
            x
          </text>
          <text x="156" y="28" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold" textAnchor="end">
            y
          </text>
          <text x="158" y="248" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14" fontStyle="italic" fontWeight="bold" textAnchor="end">
            O
          </text>

          {/* Tam giác ABC: A(1;1)->(208,194), B(3;5)->(284,42), C(-1;3)->(132,118) */}
          <polygon points="208,194 284,42 132,118" fill="rgba(59,130,246,0.10)" stroke="#1e40af" strokeWidth="1.9" strokeLinejoin="round" />

          {/* Đường gióng tọa độ các điểm đã cho */}
          <g stroke="#94a3b8" strokeWidth="1.15" strokeDasharray="4 3">
            <line x1="208" y1="232" x2="208" y2="194" />
            <line x1="170" y1="194" x2="208" y2="194" />
            <line x1="284" y1="232" x2="284" y2="42" />
            <line x1="170" y1="42" x2="284" y2="42" />
            <line x1="132" y1="232" x2="132" y2="118" />
            <line x1="170" y1="118" x2="132" y2="118" />
          </g>

          {/* Các giá trị mốc trên 2 trục */}
          <text x="132" y="249" fill="#334155" fontFamily={MATH_SERIF} fontSize="13.5" textAnchor="middle">−1</text>
          <text x="208" y="249" fill="#334155" fontFamily={MATH_SERIF} fontSize="13.5" textAnchor="middle">1</text>
          <text x="284" y="249" fill="#334155" fontFamily={MATH_SERIF} fontSize="13.5" textAnchor="middle">3</text>
          <text x="160" y="198" fill="#334155" fontFamily={MATH_SERIF} fontSize="13.5" textAnchor="end">1</text>
          <text x="180" y="114" fill="#334155" fontFamily={MATH_SERIF} fontSize="13.5">3</text>
          <text x="160" y="46" fill="#334155" fontFamily={MATH_SERIF} fontSize="13.5" textAnchor="end">5</text>

          {/* 3 điểm A, B, C (không vẽ G hay M để giữ nguyên đề) */}
          <circle cx="208" cy="194" r="3.6" fill="#1d4ed8" />
          <circle cx="284" cy="42" r="3.6" fill="#1d4ed8" />
          <circle cx="132" cy="118" r="3.6" fill="#1d4ed8" />

          <text x="216" y="198" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold">
            A(1; 1)
          </text>
          <text x="292" y="44" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold">
            B(3; 5)
          </text>
          <text x="124" y="112" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold" textAnchor="end">
            C(−1; 3)
          </text>
        </svg>
      );

    case 'ck1_d1_p3_q1':
      return (
        <svg viewBox="0 0 490 250" className={svgClass}>
          <defs>
            <marker id="ck1-arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#1d4ed8" />
            </marker>
            <marker id="ck1-arr-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#0f766e" />
            </marker>
          </defs>

          {/* Sóng biển nhẹ */}
          <rect x="0" y="0" width="490" height="250" fill="#f8fafc" />
          <path d="M 18 228 Q 38 220 58 228 T 98 228 T 138 228" fill="none" stroke="#bae6fd" strokeWidth="1.5" />
          <path d="M 330 50 Q 350 42 370 50 T 410 50 T 450 50" fill="none" stroke="#bae6fd" strokeWidth="1.5" />

          {/* A(195, 200), B(108, 50), C(420, 200) */}
          <polygon points="195,200 108,50 420,200" fill="rgba(14,165,233,0.06)" />

          {/* Hướng tàu 1 và tàu 2 */}
          <line x1="195" y1="200" x2="112" y2="57" stroke="#1d4ed8" strokeWidth="2.4" markerEnd="url(#ck1-arr-blue)" />
          <line x1="195" y1="200" x2="412" y2="200" stroke="#0f766e" strokeWidth="2.4" markerEnd="url(#ck1-arr-teal)" />

          {/* Khoảng cách BC = 60 hải lí */}
          <line x1="108" y1="50" x2="420" y2="200" stroke="#dc2626" strokeWidth="2" strokeDasharray="6 4" />
          <rect x="242" y="102" width="84" height="24" rx="5" fill="#ffffff" stroke="#fecaca" strokeWidth="1.1" />
          <text x="284" y="119" fill="#dc2626" fontFamily={MATH_SERIF} fontSize="13.5" fontWeight="bold" textAnchor="middle">
            60 hải lí
          </text>

          {/* Cung góc 120° tại A */}
          <path d="M 233 200 A 38 38 0 0 0 176 167.1" fill="none" stroke="#0f172a" strokeWidth="1.6" />
          <text x="210" y="177" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold" textAnchor="middle">
            120°
          </text>

          {/* Các điểm A, B, C */}
          <circle cx="195" cy="200" r="4" fill="#0f172a" />
          <circle cx="108" cy="50" r="4" fill="#1d4ed8" />
          <circle cx="420" cy="200" r="4" fill="#0f766e" />

          <text x="195" y="222" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold" textAnchor="middle">
            A (Bến)
          </text>
          <text x="102" y="38" fill="#1d4ed8" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold" textAnchor="middle">
            B (Tàu 1)
          </text>
          <text x="424" y="222" fill="#0f766e" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold" textAnchor="middle">
            C (Tàu 2)
          </text>

          {/* Vận tốc */}
          <text x="136" y="136" fill="#1d4ed8" fontFamily={MATH_SERIF} fontSize="13.5" fontWeight="bold" textAnchor="end">
            8 hải lí/giờ
          </text>
          <text x="310" y="221" fill="#0f766e" fontFamily={MATH_SERIF} fontSize="13.5" fontWeight="bold" textAnchor="middle">
            10 hải lí/giờ
          </text>

          {/* Badge ẩn kết quả */}
          <rect x="352" y="16" width="122" height="28" rx="6" fill="#fef2f2" stroke="#fecaca" strokeWidth="1.2" />
          <text x="413" y="35" fill="#dc2626" fontFamily={MATH_SERIF} fontSize="14" fontWeight="bold" textAnchor="middle">
            Thời gian t = ?
          </text>
        </svg>
      );

    case 'ck1_d1_p3_q2':
      return (
        <svg viewBox="0 0 470 250" className={svgClass}>
          <defs>
            <marker id="ck1-v-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#1d4ed8" />
            </marker>
            <marker id="ck1-v-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#0f766e" />
            </marker>
            <marker id="ck1-v-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#b45309" />
            </marker>
          </defs>

          {/* A(205, 36), B(85, 206), C(385, 206); M(145, 121), N(295, 121) */}
          <polygon points="205,36 85,206 385,206" fill="#f8fafc" stroke="#334155" strokeWidth="1.8" strokeLinejoin="round" />

          {/* Ký hiệu trung điểm M trên AB (1 gạch) */}
          <line x1="170" y1="74" x2="180" y2="82" stroke="#334155" strokeWidth="1.6" />
          <line x1="110" y1="160" x2="120" y2="168" stroke="#334155" strokeWidth="1.6" />

          {/* Ký hiệu trung điểm N trên AC (2 gạch) */}
          <line x1="244" y1="81" x2="254" y2="73" stroke="#334155" strokeWidth="1.6" />
          <line x1="248" y1="86" x2="258" y2="78" stroke="#334155" strokeWidth="1.6" />
          <line x1="334" y1="166" x2="344" y2="158" stroke="#334155" strokeWidth="1.6" />
          <line x1="338" y1="171" x2="348" y2="163" stroke="#334155" strokeWidth="1.6" />

          {/* 3 vectơ CB, CM, BN */}
          <line x1="385" y1="206" x2="93" y2="206" stroke="#1d4ed8" strokeWidth="2.6" markerEnd="url(#ck1-v-blue)" />
          <line x1="385" y1="206" x2="152" y2="123.5" stroke="#0f766e" strokeWidth="2.4" markerEnd="url(#ck1-v-teal)" />
          <line x1="85" y1="206" x2="288" y2="124" stroke="#b45309" strokeWidth="2.4" markerEnd="url(#ck1-v-amber)" />

          {/* Các điểm */}
          <circle cx="205" cy="36" r="3.2" fill="#0f172a" />
          <circle cx="85" cy="206" r="3.2" fill="#0f172a" />
          <circle cx="385" cy="206" r="3.2" fill="#0f172a" />
          <circle cx="145" cy="121" r="3.5" fill="#0f766e" />
          <circle cx="295" cy="121" r="3.5" fill="#b45309" />

          <text x="205" y="24" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold" textAnchor="middle">
            A
          </text>
          <text x="72" y="220" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">
            B
          </text>
          <text x="394" y="220" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">
            C
          </text>
          <text x="128" y="122" fill="#0f766e" fontFamily={MATH_SERIF} fontSize="15.5" fontStyle="italic" fontWeight="bold" textAnchor="end">
            M
          </text>
          <text x="309" y="122" fill="#b45309" fontFamily={MATH_SERIF} fontSize="15.5" fontStyle="italic" fontWeight="bold">
            N
          </text>

          {/* Chú thích quan hệ cần tìm */}
          <rect x="292" y="16" width="162" height="28" rx="6" fill="#fef2f2" stroke="#fecaca" strokeWidth="1.1" />
          <text x="373" y="34" fill="#dc2626" fontFamily={MATH_SERIF} fontSize="13.5" fontWeight="bold" textAnchor="middle">
            a − b = ?
          </text>
        </svg>
      );

    case 'ck1_d1_p3_q3':
      return (
        <svg viewBox="0 0 500 220" className={svgClass}>
          <defs>
            <marker id="ck1-f-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#dc2626" />
            </marker>
            <marker id="ck1-d-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#1d4ed8" />
            </marker>
            <pattern id="ck1-floor-hatch" width="8" height="8" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
              <line x1="0" y1="0" x2="0" y2="8" stroke="#94a3b8" strokeWidth="1.2" />
            </pattern>
          </defs>

          {/* Mặt sàn nằm ngang */}
          <rect x="25" y="162" width="450" height="14" fill="url(#ck1-floor-hatch)" />
          <line x1="25" y1="162" x2="475" y2="162" stroke="#0f172a" strokeWidth="2" />

          {/* Thùng hàng vị trí ban đầu */}
          <rect x="65" y="108" width="76" height="54" rx="4" fill="#dbeafe" stroke="#1e3a8a" strokeWidth="2" />
          <line x1="65" y1="108" x2="141" y2="162" stroke="#93c5fd" strokeWidth="1.2" />
          <line x1="141" y1="108" x2="65" y2="162" stroke="#93c5fd" strokeWidth="1.2" />

          {/* Vị trí thùng hàng sau khi kéo (nét đứt) */}
          <rect x="355" y="108" width="76" height="54" rx="4" fill="#f1f5f9" stroke="#64748b" strokeWidth="1.6" strokeDasharray="5 4" />

          {/* Phương chuyển động nằm ngang */}
          <line x1="141" y1="135" x2="348" y2="135" stroke="#1d4ed8" strokeWidth="2" strokeDasharray="5 4" markerEnd="url(#ck1-d-blue)" />

          {/* Vectơ lực F hợp góc 30° */}
          <line x1="141" y1="135" x2="262" y2="65" stroke="#dc2626" strokeWidth="2.8" markerEnd="url(#ck1-f-red)" />
          <SvgVecLabel x={270} y={64} fill="#dc2626" sym="F" suffix="(120 N)" fontSize={15} />

          {/* Cung góc 30° */}
          <path d="M 196 135 A 55 55 0 0 0 188.6 107.5" fill="none" stroke="#0f172a" strokeWidth="1.6" />
          <text x="210" y="124" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold">
            30°
          </text>

          {/* Quãng đường dịch chuyển 25 m */}
          <line x1="103" y1="192" x2="393" y2="192" stroke="#1d4ed8" strokeWidth="1.8" markerEnd="url(#ck1-d-blue)" />
          <line x1="103" y1="184" x2="103" y2="200" stroke="#1d4ed8" strokeWidth="1.5" />
          <text x="248" y="210" fill="#1d4ed8" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold" textAnchor="middle">
            Quãng đường d = 25 m
          </text>

          {/* Badge hỏi công */}
          <rect x="366" y="18" width="114" height="28" rx="6" fill="#fef2f2" stroke="#fecaca" strokeWidth="1.2" />
          <text x="423" y="37" fill="#dc2626" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold" textAnchor="middle">
            Công A = ?
          </text>
        </svg>
      );

    case 'ck1_d1_p4_q1':
      return (
        <svg viewBox="0 0 420 245" className={svgClass}>
          {/* Ngũ giác lồi đều ABCDE: tất cả các cạnh đồng nhất, không tô nổi AE */}
          <polygon
            points="210,36 298,100 264,204 156,204 122,100"
            fill="#eff6ff"
            stroke="#0f172a"
            strokeWidth="2"
            strokeLinejoin="round"
          />

          {[
            { cx: 210, cy: 36, lx: 210, ly: 23, name: 'A', anchor: 'middle' as const },
            { cx: 298, cy: 100, lx: 312, ly: 104, name: 'B', anchor: 'start' as const },
            { cx: 264, cy: 204, lx: 274, ly: 222, name: 'C', anchor: 'start' as const },
            { cx: 156, cy: 204, lx: 146, ly: 222, name: 'D', anchor: 'end' as const },
            { cx: 122, cy: 100, lx: 108, ly: 104, name: 'E', anchor: 'end' as const },
          ].map((pt) => (
            <g key={pt.name}>
              <circle cx={pt.cx} cy={pt.cy} r="3.4" fill="#1d4ed8" />
              <text
                x={pt.lx}
                y={pt.ly}
                fill="#0f172a"
                fontFamily={MATH_SERIF}
                fontSize="16"
                fontStyle="italic"
                fontWeight="bold"
                textAnchor={pt.anchor}
              >
                {pt.name}
              </text>
            </g>
          ))}
        </svg>
      );

    case 'ck1_d1_p4_q2':
      return (
        <svg viewBox="0 0 480 232" className={svgClass}>
          <defs>
            <marker id="ck1-p4q2-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#1d4ed8" />
            </marker>
            <marker id="ck1-p4q2-t" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#0f766e" />
            </marker>
            <marker id="ck1-p4q2-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#dc2626" />
            </marker>
          </defs>

          {/* O(82, 186), F2(292, 186), F1(145, 77), F(355, 77) */}
          <line x1="145" y1="77" x2="355" y2="77" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="5 4" />
          <line x1="292" y1="186" x2="355" y2="77" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="5 4" />

          {/* Lực F1, F2 và hợp lực F */}
          <line x1="82" y1="186" x2="142" y2="82" stroke="#1d4ed8" strokeWidth="2.6" markerEnd="url(#ck1-p4q2-b)" />
          <line x1="82" y1="186" x2="285" y2="186" stroke="#0f766e" strokeWidth="2.6" markerEnd="url(#ck1-p4q2-t)" />
          <line x1="82" y1="186" x2="348" y2="80" stroke="#dc2626" strokeWidth="2.8" markerEnd="url(#ck1-p4q2-r)" />

          {/* Cung góc 60° */}
          <path d="M 124 186 A 42 42 0 0 0 103 149.6" fill="none" stroke="#0f172a" strokeWidth="1.6" />
          <text x="131" y="167" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold">
            60°
          </text>

          <circle cx="82" cy="186" r="3.8" fill="#0f172a" />
          <text x="68" y="202" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">
            O
          </text>

          <SvgVecLabel x={114} y={114} fill="#1d4ed8" sym="F" sub="1" suffix="(60 N)" anchor="end" fontSize={14.5} />
          <SvgVecLabel x={195} y={210} fill="#0f766e" sym="F" sub="2" suffix="(100 N)" anchor="middle" fontSize={14.5} />

          <rect x="354" y="48" width="114" height="30" rx="6" fill="#fef2f2" stroke="#fecaca" strokeWidth="1.2" />
          <SvgNormLabel x={411} y={69} fill="#dc2626" sym="F" suffix="= ? (N)" fontSize={14} />
        </svg>
      );

    case 'ck1_d1_p4_q3':
      return (
        <svg viewBox="0 0 460 260" className={svgClass}>
          <defs>
            <marker id="ck1-oxy2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#0f172a" />
            </marker>
          </defs>

          {/* O(210, 212), scale = 37px/đơn vị. KHÔNG ghi số vạch trên phần âm trục Ox để không lộ x = -3 */}
          <line x1="35" y1="212" x2="430" y2="212" stroke="#0f172a" strokeWidth="1.7" markerEnd="url(#ck1-oxy2)" />
          <line x1="210" y1="248" x2="210" y2="18" stroke="#0f172a" strokeWidth="1.7" markerEnd="url(#ck1-oxy2)" />
          <text x="428" y="232" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold" textAnchor="end">
            x
          </text>
          <text x="198" y="28" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold" textAnchor="end">
            y
          </text>
          <text x="198" y="229" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14" fontStyle="italic" fontWeight="bold" textAnchor="end">
            O
          </text>

          {/* A(1;4)->(247,64), B(4;1)->(358,175), E(-3;0)->(99,212) */}
          <polygon points="247,64 358,175 99,212" fill="rgba(59,130,246,0.09)" stroke="#1e40af" strokeWidth="1.9" strokeLinejoin="round" />

          {/* Ký hiệu góc vuông tại A(247,64): AB hướng (1,1), AE hướng (-1,1) */}
          <polyline points="258,75 247,86 236,75" fill="none" stroke="#dc2626" strokeWidth="1.7" />

          {/* Đường gióng CHỈ cho A(1;4) và B(4;1) */}
          <g stroke="#94a3b8" strokeWidth="1.15" strokeDasharray="4 3">
            <line x1="247" y1="212" x2="247" y2="64" />
            <line x1="210" y1="64" x2="247" y2="64" />
            <line x1="358" y1="212" x2="358" y2="175" />
            <line x1="210" y1="175" x2="358" y2="175" />
          </g>

          <text x="247" y="229" fill="#334155" fontFamily={MATH_SERIF} fontSize="13.5" textAnchor="middle">1</text>
          <text x="358" y="229" fill="#334155" fontFamily={MATH_SERIF} fontSize="13.5" textAnchor="middle">4</text>
          <text x="200" y="179" fill="#334155" fontFamily={MATH_SERIF} fontSize="13.5" textAnchor="end">1</text>
          <text x="200" y="68" fill="#334155" fontFamily={MATH_SERIF} fontSize="13.5" textAnchor="end">4</text>

          <circle cx="247" cy="64" r="3.6" fill="#1d4ed8" />
          <circle cx="358" cy="175" r="3.6" fill="#1d4ed8" />
          <circle cx="99" cy="212" r="4" fill="#dc2626" />

          <text x="255" y="56" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold">
            A(1; 4)
          </text>
          <text x="366" y="173" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold">
            B(4; 1)
          </text>
          <text x="99" y="236" fill="#dc2626" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold" textAnchor="middle">
            E(?; 0) ∈ Ox
          </text>
        </svg>
      );

    case 'ck1_d1_p4_q4':
      return (
        <svg viewBox="0 0 460 250" className={svgClass}>
          <defs>
            <marker id="ck1-trap-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#1d4ed8" />
            </marker>
            <marker id="ck1-trap-t" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#0f766e" />
            </marker>
          </defs>

          {/* D(95, 208), C(347, 208), A(95, 40), B(221, 40), M(95, 124) */}
          <polygon points="95,40 221,40 347,208 95,208" fill="#eff6ff" stroke="#0f172a" strokeWidth="2" strokeLinejoin="round" />

          {/* Ký hiệu vuông góc tại A và D */}
          <polyline points="95,55 110,55 110,40" fill="none" stroke="#0f172a" strokeWidth="1.5" />
          <polyline points="95,193 110,193 110,208" fill="none" stroke="#0f172a" strokeWidth="1.5" />

          {/* Ký hiệu trung điểm M của AD */}
          <line x1="89" y1="82" x2="101" y2="82" stroke="#334155" strokeWidth="1.6" />
          <line x1="89" y1="166" x2="101" y2="166" stroke="#334155" strokeWidth="1.6" />

          {/* Vectơ MB và MC */}
          <line x1="95" y1="124" x2="215" y2="44" stroke="#1d4ed8" strokeWidth="2.6" markerEnd="url(#ck1-trap-b)" />
          <line x1="95" y1="124" x2="340" y2="205" stroke="#0f766e" strokeWidth="2.6" markerEnd="url(#ck1-trap-t)" />

          {/* Đỉnh và nhãn */}
          <circle cx="95" cy="40" r="3.2" fill="#0f172a" />
          <circle cx="221" cy="40" r="3.2" fill="#0f172a" />
          <circle cx="347" cy="208" r="3.2" fill="#0f172a" />
          <circle cx="95" cy="208" r="3.2" fill="#0f172a" />
          <circle cx="95" cy="124" r="3.8" fill="#dc2626" />

          <text x="80" y="38" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold" textAnchor="end">
            A
          </text>
          <text x="228" y="35" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">
            B
          </text>
          <text x="357" y="216" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">
            C
          </text>
          <text x="80" y="218" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold" textAnchor="end">
            D
          </text>
          <text x="78" y="129" fill="#dc2626" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold" textAnchor="end">
            M
          </text>

          {/* Kích thước */}
          <text x="158" y="30" fill="#1d4ed8" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold" textAnchor="middle">
            AB = 3
          </text>
          <text x="221" y="230" fill="#1d4ed8" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold" textAnchor="middle">
            CD = 6
          </text>
          <text x="58" y="106" fill="#334155" fontFamily={MATH_SERIF} fontSize="13.5" fontWeight="bold" textAnchor="end">
            AD = 4
          </text>

          {/* Badge hỏi kết quả */}
          <rect x="308" y="22" width="136" height="30" rx="6" fill="#fef2f2" stroke="#fecaca" strokeWidth="1.2" />
          <SvgVecDotLabel cx={376} y={43} fill="#dc2626" v1="MB" v2="MC" fontSize={14} />
        </svg>
      );

    /* ========================= ĐỀ ÔN CK1 02 ========================= */

    case 'ck1_d2_p1_q4':
      return (
        <svg viewBox="0 0 460 240" className={svgClass}>
          {/* A(255, 42), B(100, 197), C(345, 197) -> ∠B = 45°, ∠C = 60° */}
          <polygon points="255,42 100,197 345,197" fill="#eff6ff" stroke="#0f172a" strokeWidth="2" strokeLinejoin="round" />

          {/* Cung góc B = 45° */}
          <path d="M 142 197 A 42 42 0 0 0 129.7 167.3" fill="none" stroke="#1d4ed8" strokeWidth="1.6" />
          <text x="155" y="185" fill="#1d4ed8" fontFamily={MATH_SERIF} fontSize="14" fontWeight="bold">
            45°
          </text>

          {/* Cung góc C = 60° */}
          <path d="M 307 197 A 38 38 0 0 1 326 164.1" fill="none" stroke="#0f766e" strokeWidth="1.6" />
          <text x="298" y="184" fill="#0f766e" fontFamily={MATH_SERIF} fontSize="14" fontWeight="bold" textAnchor="end">
            60°
          </text>

          {/* Đỉnh */}
          <circle cx="255" cy="42" r="3.2" fill="#0f172a" />
          <circle cx="100" cy="197" r="3.2" fill="#0f172a" />
          <circle cx="345" cy="197" r="3.2" fill="#0f172a" />

          <text x="255" y="29" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold" textAnchor="middle">
            A
          </text>
          <text x="86" y="212" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">
            B
          </text>
          <text x="353" y="212" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">
            C
          </text>

          {/* Nhãn cạnh */}
          <text x="164" y="108" fill="#1d4ed8" fontFamily={MATH_SERIF} fontSize="15" fontWeight="bold" textAnchor="end">
            AB = 6√2
          </text>
          <text x="316" y="114" fill="#dc2626" fontFamily={MATH_SERIF} fontSize="15.5" fontWeight="bold">
            AC = ?
          </text>
        </svg>
      );

    case 'ck1_d2_p1_q5':
      return (
        <svg viewBox="0 0 460 215" className={svgClass}>
          <defs>
            <marker id="ck1-d2q5-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#1d4ed8" />
            </marker>
          </defs>

          {/* Hình bình hành ABCD, CHỈ vẽ vectơ mẫu AB để không lộ đáp án số lượng 4 */}
          <polygon points="85,168 325,168 375,46 135,46" fill="#eff6ff" stroke="#0f172a" strokeWidth="1.9" strokeLinejoin="round" />
          <line x1="85" y1="168" x2="318" y2="168" stroke="#1d4ed8" strokeWidth="3" markerEnd="url(#ck1-d2q5-b)" />

          <circle cx="85" cy="168" r="3.2" fill="#1d4ed8" />
          <circle cx="325" cy="168" r="3.2" fill="#1d4ed8" />
          <circle cx="375" cy="46" r="3.2" fill="#0f172a" />
          <circle cx="135" cy="46" r="3.2" fill="#0f172a" />

          <text x="72" y="182" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">
            A
          </text>
          <text x="332" y="184" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">
            B
          </text>
          <text x="384" y="42" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">
            C
          </text>
          <text x="122" y="42" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">
            D
          </text>
          <SvgVec cx={205} y={195} sym="AB" fill="#1d4ed8" fontSize={15} />
        </svg>
      );

    case 'ck1_d2_p1_q6':
      return (
        <svg viewBox="0 0 460 235" className={svgClass}>
          {/* Tam giác ABC, trung điểm I của BC và điểm tùy ý M */}
          <polygon points="185,42 85,195 325,195" fill="#eff6ff" stroke="#0f172a" strokeWidth="2" strokeLinejoin="round" />

          {/* Ký hiệu trung điểm I của BC */}
          <line x1="145" y1="189" x2="145" y2="201" stroke="#334155" strokeWidth="1.6" />
          <line x1="265" y1="189" x2="265" y2="201" stroke="#334155" strokeWidth="1.6" />

          <circle cx="185" cy="42" r="3.2" fill="#0f172a" />
          <circle cx="85" cy="195" r="3.2" fill="#0f172a" />
          <circle cx="325" cy="195" r="3.2" fill="#0f172a" />
          <circle cx="205" cy="195" r="3.8" fill="#1d4ed8" />
          <circle cx="385" cy="85" r="4" fill="#dc2626" />

          <text x="185" y="29" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold" textAnchor="middle">
            A
          </text>
          <text x="72" y="210" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">
            B
          </text>
          <text x="333" y="210" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">
            C
          </text>
          <text x="205" y="218" fill="#1d4ed8" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold" textAnchor="middle">
            I
          </text>
          <text x="385" y="68" fill="#dc2626" fontFamily={MATH_SERIF} fontSize="15" fontWeight="bold" textAnchor="middle">
            M (tùy ý)
          </text>
        </svg>
      );

    case 'ck1_d2_p1_q10':
      return (
        <svg viewBox="0 0 460 230" className={svgClass}>
          <defs>
            <marker id="ck1-d2q10-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#1d4ed8" />
            </marker>
            <marker id="ck1-d2q10-t" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#0f766e" />
            </marker>
          </defs>

          {/* A(115, 192), B(115, 54), C(299, 192) -> tỉ lệ 3-4-5 */}
          <polygon points="115,192 115,54 299,192" fill="#eff6ff" stroke="#334155" strokeWidth="1.8" strokeLinejoin="round" />

          {/* Góc vuông tại A */}
          <polyline points="115,176 131,176 131,192" fill="none" stroke="#0f172a" strokeWidth="1.5" />

          {/* Hai vectơ BA và BC */}
          <line x1="115" y1="54" x2="115" y2="185" stroke="#1d4ed8" strokeWidth="2.8" markerEnd="url(#ck1-d2q10-b)" />
          <line x1="115" y1="54" x2="293" y2="187.5" stroke="#0f766e" strokeWidth="2.8" markerEnd="url(#ck1-d2q10-t)" />

          <circle cx="115" cy="192" r="3.2" fill="#0f172a" />
          <circle cx="115" cy="54" r="3.5" fill="#0f172a" />
          <circle cx="299" cy="192" r="3.2" fill="#0f172a" />

          <text x="102" y="206" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold" textAnchor="end">
            A
          </text>
          <text x="115" y="40" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold" textAnchor="middle">
            B
          </text>
          <text x="308" y="206" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">
            C
          </text>

          <text x="102" y="128" fill="#1d4ed8" fontFamily={MATH_SERIF} fontSize="15" fontWeight="bold" textAnchor="end">
            AB = 3
          </text>
          <text x="225" y="114" fill="#0f766e" fontFamily={MATH_SERIF} fontSize="15" fontWeight="bold">
            BC = 5
          </text>

          <rect x="315" y="22" width="128" height="30" rx="6" fill="#fef2f2" stroke="#fecaca" strokeWidth="1.2" />
          <SvgVecDotLabel cx={379} y={43} fill="#dc2626" v1="BA" v2="BC" fontSize={14} />
        </svg>
      );

    case 'ck1_d2_p2_q1':
      return (
        <svg viewBox="0 0 440 265" className={svgClass}>
          <defs>
            <marker id="ck1-oxy3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#0f172a" />
            </marker>
          </defs>

          {/* O(220, 218), scale = 42px/đơn vị. CHỈ vẽ 3 điểm A(2;0), B(0;4), C(-2;0), không đánh dấu cân/phân giác */}
          <line x1="55" y1="218" x2="395" y2="218" stroke="#0f172a" strokeWidth="1.7" markerEnd="url(#ck1-oxy3)" />
          <line x1="220" y1="252" x2="220" y2="18" stroke="#0f172a" strokeWidth="1.7" markerEnd="url(#ck1-oxy3)" />
          <text x="392" y="236" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold" textAnchor="end">
            x
          </text>
          <text x="206" y="28" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold" textAnchor="end">
            y
          </text>
          <text x="208" y="236" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14" fontStyle="italic" fontWeight="bold" textAnchor="end">
            O
          </text>

          {/* Tam giác ABC: A(304, 218), B(220, 50), C(136, 218) */}
          <polygon points="304,218 220,50 136,218" fill="rgba(59,130,246,0.10)" stroke="#1e40af" strokeWidth="2" strokeLinejoin="round" />

          <circle cx="304" cy="218" r="3.8" fill="#1d4ed8" />
          <circle cx="220" cy="50" r="3.8" fill="#1d4ed8" />
          <circle cx="136" cy="218" r="3.8" fill="#1d4ed8" />

          <text x="304" y="241" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold" textAnchor="middle">
            A(2; 0)
          </text>
          <text x="232" y="54" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold">
            B(0; 4)
          </text>
          <text x="136" y="241" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold" textAnchor="middle">
            C(−2; 0)
          </text>
        </svg>
      );

    case 'ck1_d2_p3_q1':
      return (
        <svg viewBox="0 0 490 286" className={svgClass}>
          {/* Ngọn đồi xanh nhẹ dưới chân tháp C(335, 184) */}
          <path
            d="M 135 252 Q 245 245 305 198 Q 335 178 365 198 Q 410 232 465 252 Z"
            fill="#dcfce7"
            stroke="#16a34a"
            strokeWidth="1.5"
          />

          {/* Mặt phẳng ngang chân đồi */}
          <line x1="35" y1="252" x2="468" y2="252" stroke="#0f172a" strokeWidth="2" />

          {/* Tháp truyền hình BC (C=(335,184), B=(335,44)) */}
          <polygon points="325,184 345,184 338,44 332,44" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="1.6" />
          <line x1="327" y1="150" x2="343" y2="150" stroke="#1d4ed8" strokeWidth="1.1" />
          <line x1="329" y1="115" x2="341" y2="115" stroke="#1d4ed8" strokeWidth="1.1" />
          <line x1="331" y1="80" x2="339" y2="80" stroke="#1d4ed8" strokeWidth="1.1" />
          <line x1="335" y1="44" x2="335" y2="26" stroke="#1d4ed8" strokeWidth="1.8" />

          {/* Phương thẳng đứng CH (chiều cao đồi h = ?) */}
          <line x1="335" y1="184" x2="335" y2="252" stroke="#dc2626" strokeWidth="2.2" strokeDasharray="5 3" />

          {/* Ký hiệu vuông góc tại H */}
          <polyline points="321,252 321,238 335,238" fill="none" stroke="#0f172a" strokeWidth="1.5" />

          {/* Hai tia nhìn từ B và C tới A(214, 252) -> tỉ lệ chuẩn góc 30° tại B và 60° tại C */}
          <line x1="335" y1="44" x2="214" y2="252" stroke="#0f172a" strokeWidth="1.8" />
          <line x1="335" y1="184" x2="214" y2="252" stroke="#0f172a" strokeWidth="1.8" />

          {/* Cung góc 30° tại B so với phương thẳng đứng BH */}
          <path d="M 335 90 A 46 46 0 0 1 312 83.8" fill="none" stroke="#1d4ed8" strokeWidth="1.6" />
          <text x="311" y="106" fill="#1d4ed8" fontFamily={MATH_SERIF} fontSize="14" fontWeight="bold" textAnchor="end">
            30°
          </text>

          {/* Cung góc 60° tại C so với phương thẳng đứng CH */}
          <path d="M 335 218 A 34 34 0 0 1 305.5 201" fill="none" stroke="#0f766e" strokeWidth="1.6" />
          <text x="313" y="228" fill="#0f766e" fontFamily={MATH_SERIF} fontSize="14" fontWeight="bold" textAnchor="end">
            60°
          </text>

          {/* Các điểm A, H, C, B */}
          <circle cx="214" cy="252" r="3.6" fill="#0f172a" />
          <circle cx="335" cy="252" r="3.2" fill="#0f172a" />
          <circle cx="335" cy="184" r="3.6" fill="#0f766e" />
          <circle cx="335" cy="44" r="3.6" fill="#1d4ed8" />

          <text x="208" y="272" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15.5" fontWeight="bold" textAnchor="middle">
            A (Chân đồi)
          </text>
          <text x="335" y="272" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15.5" fontStyle="italic" fontWeight="bold" textAnchor="middle">
            H
          </text>
          <text x="352" y="187" fill="#0f766e" fontFamily={MATH_SERIF} fontSize="15" fontWeight="bold">
            C (Chân tháp)
          </text>
          <text x="350" y="48" fill="#1d4ed8" fontFamily={MATH_SERIF} fontSize="15" fontWeight="bold">
            B (Đỉnh tháp)
          </text>

          {/* Số đo đã cho và đại lượng cần tìm */}
          <text x="356" y="118" fill="#1d4ed8" fontFamily={MATH_SERIF} fontSize="15" fontWeight="bold">
            90 m
          </text>
          <text x="352" y="226" fill="#dc2626" fontFamily={MATH_SERIF} fontSize="15.5" fontWeight="bold">
            h = ?
          </text>
        </svg>
      );

    case 'ck1_d2_p3_q2':
      return (
        <svg viewBox="0 0 480 232" className={svgClass}>
          <defs>
            <marker id="ck1-d2p3q2-t" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#0f766e" />
            </marker>
            <marker id="ck1-d2p3q2-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#dc2626" />
            </marker>
            <marker id="ck1-d2p3q2-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#1d4ed8" />
            </marker>
          </defs>

          {/* M(85, 188), A(195, 188), B(360, 188) -> MA = 110, MB = 275 (đúng tỉ lệ 2/5) */}
          <line x1="65" y1="188" x2="395" y2="188" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="5 4" />
          <polygon points="195,188 360,188 315,72" fill="#f8fafc" stroke="#334155" strokeWidth="1.8" strokeLinejoin="round" />

          {/* Điểm I(152, 56) và 3 vectơ IM, IA, IB */}
          <line x1="152" y1="56" x2="88" y2="181" stroke="#0f766e" strokeWidth="2.4" markerEnd="url(#ck1-d2p3q2-t)" />
          <line x1="152" y1="56" x2="193" y2="181" stroke="#dc2626" strokeWidth="2.6" markerEnd="url(#ck1-d2p3q2-r)" />
          <line x1="152" y1="56" x2="354" y2="184" stroke="#1d4ed8" strokeWidth="2.4" markerEnd="url(#ck1-d2p3q2-b)" />

          <circle cx="85" cy="188" r="3.5" fill="#0f766e" />
          <circle cx="195" cy="188" r="3.5" fill="#dc2626" />
          <circle cx="360" cy="188" r="3.5" fill="#1d4ed8" />
          <circle cx="315" cy="72" r="3" fill="#334155" />
          <circle cx="152" cy="56" r="3.8" fill="#0f172a" />

          <text x="85" y="210" fill="#0f766e" fontFamily={MATH_SERIF} fontSize="15.5" fontStyle="italic" fontWeight="bold" textAnchor="middle">
            M
          </text>
          <text x="195" y="210" fill="#dc2626" fontFamily={MATH_SERIF} fontSize="15.5" fontStyle="italic" fontWeight="bold" textAnchor="middle">
            A
          </text>
          <text x="360" y="210" fill="#1d4ed8" fontFamily={MATH_SERIF} fontSize="15.5" fontStyle="italic" fontWeight="bold" textAnchor="middle">
            B
          </text>
          <text x="322" y="64" fill="#334155" fontFamily={MATH_SERIF} fontSize="15.5" fontStyle="italic" fontWeight="bold">
            C
          </text>
          <text x="152" y="42" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold" textAnchor="middle">
            I
          </text>

          <rect x="336" y="16" width="128" height="28" rx="6" fill="#fef2f2" stroke="#fecaca" strokeWidth="1.2" />
          <text x="400" y="35" fill="#dc2626" fontFamily={MATH_SERIF} fontSize="14" fontWeight="bold" textAnchor="middle">
            m · n = ?
          </text>
        </svg>
      );

    case 'ck1_d2_p3_q3':
      return (
        <svg viewBox="0 0 500 225" className={svgClass}>
          <defs>
            <marker id="ck1-d2f-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#dc2626" />
            </marker>
            <marker id="ck1-d2s-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#1d4ed8" />
            </marker>
            <pattern id="ck1-d2-floor" width="8" height="8" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
              <line x1="0" y1="0" x2="0" y2="8" stroke="#94a3b8" strokeWidth="1.2" />
            </pattern>
          </defs>

          {/* Mặt sàn nằm ngang */}
          <rect x="25" y="168" width="450" height="14" fill="url(#ck1-d2-floor)" />
          <line x1="25" y1="168" x2="475" y2="168" stroke="#0f172a" strokeWidth="2" />

          {/* Vật vị trí ban đầu và sau khi dịch chuyển */}
          <rect x="68" y="118" width="70" height="50" rx="5" fill="#e0f2fe" stroke="#0369a1" strokeWidth="2" />
          <rect x="358" y="118" width="70" height="50" rx="5" fill="#f1f5f9" stroke="#64748b" strokeWidth="1.6" strokeDasharray="5 4" />

          {/* Phương dịch chuyển s */}
          <line x1="138" y1="143" x2="352" y2="143" stroke="#1d4ed8" strokeWidth="2" strokeDasharray="5 4" markerEnd="url(#ck1-d2s-blue)" />

          {/* Lực F = 60 N tạo góc 45° */}
          <line x1="138" y1="143" x2="232" y2="49" stroke="#dc2626" strokeWidth="2.8" markerEnd="url(#ck1-d2f-red)" />
          <SvgVecLabel x={242} y={50} fill="#dc2626" sym="F" suffix="(60 N)" fontSize={15} />

          {/* Cung góc 45° */}
          <path d="M 190 143 A 52 52 0 0 0 174.8 106.2" fill="none" stroke="#0f172a" strokeWidth="1.6" />
          <text x="200" y="128" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold">
            45°
          </text>

          {/* Quãng đường s = 50 m */}
          <line x1="103" y1="196" x2="393" y2="196" stroke="#1d4ed8" strokeWidth="1.8" markerEnd="url(#ck1-d2s-blue)" />
          <line x1="103" y1="188" x2="103" y2="204" stroke="#1d4ed8" strokeWidth="1.5" />
          <text x="248" y="215" fill="#1d4ed8" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold" textAnchor="middle">
            Đoạn đường s = 50 m
          </text>

          <rect x="366" y="18" width="114" height="28" rx="6" fill="#fef2f2" stroke="#fecaca" strokeWidth="1.2" />
          <text x="423" y="37" fill="#dc2626" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold" textAnchor="middle">
            Công A = ?
          </text>
        </svg>
      );

    case 'ck1_d2_p4_q2':
      return (
        <svg viewBox="0 0 480 236" className={svgClass}>
          <defs>
            <marker id="ck1-eq-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#1d4ed8" />
            </marker>
            <marker id="ck1-eq-t" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#0f766e" />
            </marker>
            <marker id="ck1-eq-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#dc2626" />
            </marker>
          </defs>

          {/* Khung thân xe đơn giản nhìn từ trên xuống tại O(242, 118) */}
          <rect x="206" y="96" width="72" height="44" rx="12" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="4 3" />

          {/* Đường trục ngang đứt nét */}
          <line x1="55" y1="118" x2="395" y2="118" stroke="#cbd5e1" strokeWidth="1.2" strokeDasharray="4 4" />

          {/* Ba lực đồng quy tại O(242, 118) */}
          <line x1="242" y1="118" x2="355" y2="53" stroke="#1d4ed8" strokeWidth="2.8" markerEnd="url(#ck1-eq-b)" />
          <line x1="242" y1="118" x2="355" y2="183" stroke="#0f766e" strokeWidth="2.8" markerEnd="url(#ck1-eq-t)" />
          <line x1="242" y1="118" x2="72" y2="118" stroke="#dc2626" strokeWidth="3" markerEnd="url(#ck1-eq-r)" />

          {/* Cung góc 60° giữa F1 và F2 */}
          <path d="M 288.8 145 A 54 54 0 0 0 288.8 91" fill="none" stroke="#0f172a" strokeWidth="1.6" />
          <text x="303" y="123" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold">
            60°
          </text>

          <circle cx="242" cy="118" r="4" fill="#0f172a" />
          <text x="234" y="108" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15.5" fontStyle="italic" fontWeight="bold" textAnchor="end">
            O
          </text>

          <SvgVecLabel x={364} y={54} fill="#1d4ed8" sym="F" sub="1" suffix="(25 N)" anchor="start" fontSize={14.5} />
          <SvgVecLabel x={364} y={190} fill="#0f766e" sym="F" sub="2" suffix="(25 N)" anchor="start" fontSize={14.5} />

          <rect x="40" y="68" width="130" height="30" rx="6" fill="#fef2f2" stroke="#fecaca" strokeWidth="1.2" />
          <SvgF3NormLabel cx={105} y={89} fill="#dc2626" fontSize={13.5} />
          <text x="240" y="220" fill="#475569" fontFamily={MATH_SERIF} fontSize="13.5" fontStyle="italic" textAnchor="middle">
            Ô tô ở trạng thái đứng yên (cân bằng)
          </text>
        </svg>
      );

    case 'ck1_d2_p4_q3':
      return (
        <svg viewBox="0 0 450 250" className={svgClass}>
          <defs>
            <marker id="ck1-oxy4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#0f172a" />
            </marker>
          </defs>

          {/* O(180, 114), scale = 44px/đơn vị. KHÔNG vẽ trọng tâm G và đặt M ở vị trí tổng quát (x = -0.5) */}
          <line x1="45" y1="114" x2="415" y2="114" stroke="#0f172a" strokeWidth="1.7" markerEnd="url(#ck1-oxy4)" />
          <line x1="180" y1="238" x2="180" y2="18" stroke="#0f172a" strokeWidth="1.7" markerEnd="url(#ck1-oxy4)" />
          <text x="412" y="132" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold" textAnchor="end">
            x
          </text>
          <text x="168" y="28" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold" textAnchor="end">
            y
          </text>
          <text x="170" y="106" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14" fontStyle="italic" fontWeight="bold" textAnchor="end">
            O
          </text>

          {/* A(2;1)->(268,70), B(-1;-2)->(136,202), C(3;-2)->(312,202) */}
          <polygon points="268,70 136,202 312,202" fill="rgba(59,130,246,0.10)" stroke="#1e40af" strokeWidth="1.9" strokeLinejoin="round" />

          {/* Đường gióng tọa độ A, B, C */}
          <g stroke="#94a3b8" strokeWidth="1.1" strokeDasharray="4 3">
            <line x1="268" y1="114" x2="268" y2="70" />
            <line x1="180" y1="70" x2="268" y2="70" />
            <line x1="136" y1="114" x2="136" y2="202" />
            <line x1="312" y1="114" x2="312" y2="202" />
            <line x1="136" y1="202" x2="312" y2="202" />
          </g>

          <text x="136" y="104" fill="#334155" fontFamily={MATH_SERIF} fontSize="13" textAnchor="middle">−1</text>
          <text x="268" y="131" fill="#334155" fontFamily={MATH_SERIF} fontSize="13" textAnchor="middle">2</text>
          <text x="312" y="131" fill="#334155" fontFamily={MATH_SERIF} fontSize="13" textAnchor="middle">3</text>
          <text x="170" y="74" fill="#334155" fontFamily={MATH_SERIF} fontSize="13" textAnchor="end">1</text>
          <text x="170" y="218" fill="#334155" fontFamily={MATH_SERIF} fontSize="13" textAnchor="end">−2</text>

          {/* 3 đỉnh A, B, C */}
          <circle cx="268" cy="70" r="3.6" fill="#1d4ed8" />
          <circle cx="136" cy="202" r="3.6" fill="#1d4ed8" />
          <circle cx="312" cy="202" r="3.6" fill="#1d4ed8" />

          <text x="276" y="68" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold">
            A(2; 1)
          </text>
          <text x="128" y="220" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold" textAnchor="end">
            B(−1; −2)
          </text>
          <text x="320" y="218" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold">
            C(3; −2)
          </text>

          {/* Điểm di động M(?; 0) trên Ox (đặt ở vị trí tổng quát khác 4/3) */}
          <circle cx="96" cy="114" r="4.2" fill="#dc2626" />
          <text x="96" y="95" fill="#dc2626" fontFamily={MATH_SERIF} fontSize="14" fontWeight="bold" textAnchor="middle">
            M(?; 0) ∈ Ox
          </text>
          <text x="96" y="133" fill="#dc2626" fontFamily={MATH_SERIF} fontSize="11.5" textAnchor="middle">
            ◄ di động ►
          </text>
        </svg>
      );

    case 'ck1_d2_p4_q4':
      return (
        <svg viewBox="0 0 460 242" className={svgClass}>
          <defs>
            <marker id="ck1-d2q4-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#1d4ed8" />
            </marker>
            <marker id="ck1-d2q4-t" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#0f766e" />
            </marker>
          </defs>

          {/* A(95, 198), B(95, 68), C(355, 198), M(225, 133) */}
          <polygon points="95,198 95,68 355,198" fill="#eff6ff" stroke="#334155" strokeWidth="1.9" strokeLinejoin="round" />

          {/* Ký hiệu vuông góc tại A */}
          <polyline points="95,182 111,182 111,198" fill="none" stroke="#0f172a" strokeWidth="1.5" />

          {/* Ký hiệu trung điểm M trên BC */}
          <line x1="156" y1="106" x2="164" y2="94" stroke="#334155" strokeWidth="1.6" />
          <line x1="286" y1="171" x2="294" y2="159" stroke="#334155" strokeWidth="1.6" />

          {/* Vectơ AM và BC */}
          <line x1="95" y1="198" x2="219" y2="136" stroke="#1d4ed8" strokeWidth="2.6" markerEnd="url(#ck1-d2q4-b)" />
          <line x1="95" y1="68" x2="348" y2="194.5" stroke="#0f766e" strokeWidth="2.6" markerEnd="url(#ck1-d2q4-t)" />

          <circle cx="95" cy="198" r="3.2" fill="#0f172a" />
          <circle cx="95" cy="68" r="3.2" fill="#0f172a" />
          <circle cx="355" cy="198" r="3.2" fill="#0f172a" />
          <circle cx="225" cy="133" r="3.8" fill="#dc2626" />

          <text x="82" y="212" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold" textAnchor="end">
            A
          </text>
          <text x="95" y="54" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold" textAnchor="middle">
            B
          </text>
          <text x="366" y="206" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">
            C
          </text>
          <text x="236" y="124" fill="#dc2626" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">
            M
          </text>

          <text x="82" y="138" fill="#1d4ed8" fontFamily={MATH_SERIF} fontSize="15" fontWeight="bold" textAnchor="end">
            AB = a
          </text>
          <text x="225" y="222" fill="#1d4ed8" fontFamily={MATH_SERIF} fontSize="15" fontWeight="bold" textAnchor="middle">
            AC = 2a
          </text>

          <rect x="305" y="22" width="138" height="30" rx="6" fill="#fef2f2" stroke="#fecaca" strokeWidth="1.2" />
          <SvgVecDotLabel cx={374} y={43} fill="#dc2626" v1="AM" v2="BC" fontSize={14} />
        </svg>
      );

    /* ========================= ĐỀ ÔN CK1 03 ========================= */

    case 'ck1_d3_p1_q2':
      return (
        <svg viewBox="0 0 520 148" className={svgClass}>
          <defs>
            <marker id="ck1-d3-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#0f172a" />
            </marker>
          </defs>

          <line x1="30" y1="112" x2="490" y2="112" stroke="#0f172a" strokeWidth="1.8" markerEnd="url(#ck1-d3-arr)" />
          <text x="488" y="132" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14" fontWeight="bold" textAnchor="end">
            ℝ
          </text>

          <line x1="100" y1="42" x2="100" y2="112" stroke="#94a3b8" strokeWidth="1.1" strokeDasharray="4 3" />
          <line x1="215" y1="76" x2="215" y2="112" stroke="#94a3b8" strokeWidth="1.1" strokeDasharray="4 3" />
          <line x1="330" y1="42" x2="330" y2="112" stroke="#94a3b8" strokeWidth="1.1" strokeDasharray="4 3" />
          <line x1="425" y1="76" x2="425" y2="112" stroke="#94a3b8" strokeWidth="1.1" strokeDasharray="4 3" />

          {[
            { x: 100, label: '−2' },
            { x: 215, label: '1' },
            { x: 330, label: '4' },
            { x: 425, label: '6' },
          ].map((tk) => (
            <g key={tk.label}>
              <line x1={tk.x} y1="106" x2={tk.x} y2="118" stroke="#0f172a" strokeWidth="1.6" />
              <text x={tk.x} y="135" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold" textAnchor="middle">
                {tk.label}
              </text>
            </g>
          ))}

          {/* Tập hợp A = (-2; 4] */}
          <line x1="100" y1="42" x2="330" y2="42" stroke="#1d4ed8" strokeWidth="3.2" />
          <text x="100" y="47.5" fill="#1d4ed8" fontFamily={MATH_SERIF} fontSize="20" fontWeight="bold" textAnchor="middle">
            (
          </text>
          <text x="330" y="47.5" fill="#1d4ed8" fontFamily={MATH_SERIF} fontSize="20" fontWeight="bold" textAnchor="middle">
            ]
          </text>
          <text x="215" y="29" fill="#1d4ed8" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold" textAnchor="middle">
            A = (−2; 4]
          </text>

          {/* Tập hợp B = [1; 6) */}
          <line x1="215" y1="76" x2="425" y2="76" stroke="#0f766e" strokeWidth="3.2" />
          <text x="215" y="81.5" fill="#0f766e" fontFamily={MATH_SERIF} fontSize="20" fontWeight="bold" textAnchor="middle">
            [
          </text>
          <text x="425" y="81.5" fill="#0f766e" fontFamily={MATH_SERIF} fontSize="20" fontWeight="bold" textAnchor="middle">
            )
          </text>
          <text x="358" y="65" fill="#0f766e" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold" textAnchor="middle">
            B = [1; 6)
          </text>

          <rect x="388" y="12" width="110" height="26" rx="6" fill="#fef2f2" stroke="#fecaca" strokeWidth="1.2" />
          <text x="443" y="30" fill="#dc2626" fontFamily={MATH_SERIF} fontSize="14" fontWeight="bold" textAnchor="middle">
            A \ B = ?
          </text>
        </svg>
      );

    case 'ck1_d3_p1_q4':
      return (
        <svg viewBox="0 0 460 238" className={svgClass}>
          {/* M(105, 196), P(361, 196), N(185, 57) -> MN = 5, MP = 8, ∠M = 60° */}
          <polygon points="105,196 361,196 185,57" fill="#eff6ff" stroke="#0f172a" strokeWidth="2" strokeLinejoin="round" />

          {/* Cung góc M = 60° */}
          <path d="M 147 196 A 42 42 0 0 0 126 159.6" fill="none" stroke="#1d4ed8" strokeWidth="1.7" />
          <text x="155" y="179" fill="#1d4ed8" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold">
            60°
          </text>

          <circle cx="105" cy="196" r="3.2" fill="#0f172a" />
          <circle cx="361" cy="196" r="3.2" fill="#0f172a" />
          <circle cx="185" cy="57" r="3.2" fill="#0f172a" />

          <text x="90" y="212" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">
            M
          </text>
          <text x="369" y="212" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">
            P
          </text>
          <text x="185" y="44" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold" textAnchor="middle">
            N
          </text>

          <text x="132" y="122" fill="#1d4ed8" fontFamily={MATH_SERIF} fontSize="15" fontWeight="bold" textAnchor="end">
            MN = 5
          </text>
          <text x="233" y="218" fill="#1d4ed8" fontFamily={MATH_SERIF} fontSize="15" fontWeight="bold" textAnchor="middle">
            MP = 8
          </text>
          <text x="285" y="116" fill="#dc2626" fontFamily={MATH_SERIF} fontSize="15.5" fontWeight="bold">
            NP = ?
          </text>
        </svg>
      );

    case 'ck1_d3_p1_q5':
      return (
        <svg viewBox="0 0 460 218" className={svgClass}>
          <defs>
            <marker id="ck1-d3q5-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#1d4ed8" />
            </marker>
          </defs>

          {/* Hình chữ nhật ABCD, chỉ vẽ vectơ mẫu AB */}
          <rect x="105" y="48" width="250" height="124" fill="#eff6ff" stroke="#0f172a" strokeWidth="1.9" />
          <polyline points="105,64 121,64 121,48" fill="none" stroke="#0f172a" strokeWidth="1.4" />
          <polyline points="105,156 121,156 121,172" fill="none" stroke="#0f172a" strokeWidth="1.4" />

          <line x1="105" y1="172" x2="348" y2="172" stroke="#1d4ed8" strokeWidth="3" markerEnd="url(#ck1-d3q5-b)" />

          <circle cx="105" cy="172" r="3.2" fill="#1d4ed8" />
          <circle cx="355" cy="172" r="3.2" fill="#1d4ed8" />
          <circle cx="355" cy="48" r="3.2" fill="#0f172a" />
          <circle cx="105" cy="48" r="3.2" fill="#0f172a" />

          <text x="90" y="186" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">
            A
          </text>
          <text x="364" y="186" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">
            B
          </text>
          <text x="364" y="46" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">
            C
          </text>
          <text x="90" y="46" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">
            D
          </text>
          <SvgVec cx={230} y={200} sym="AB" fill="#1d4ed8" fontSize={15} />
        </svg>
      );

    case 'ck1_d3_p2_q1':
      return (
        <svg viewBox="0 0 430 282" className={svgClass}>
          <defs>
            <marker id="ck1-d3-oxy1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#0f172a" />
            </marker>
          </defs>

          {/* O(185, 92), scale = 32px/đơn vị. CHỈ vẽ 3 đỉnh A(-1;1), B(2;2), C(1;-5), không đánh dấu góc vuông hay H */}
          <line x1="65" y1="92" x2="365" y2="92" stroke="#0f172a" strokeWidth="1.7" markerEnd="url(#ck1-d3-oxy1)" />
          <line x1="185" y1="272" x2="185" y2="14" stroke="#0f172a" strokeWidth="1.7" markerEnd="url(#ck1-d3-oxy1)" />
          <text x="362" y="110" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold" textAnchor="end">
            x
          </text>
          <text x="172" y="24" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold" textAnchor="end">
            y
          </text>
          <text x="174" y="109" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14" fontStyle="italic" fontWeight="bold" textAnchor="end">
            O
          </text>

          {/* A(-1;1)->(153,60), B(2;2)->(249,28), C(1;-5)->(217,252) */}
          <polygon points="153,60 249,28 217,252" fill="rgba(59,130,246,0.10)" stroke="#1e40af" strokeWidth="1.9" strokeLinejoin="round" />

          <g stroke="#94a3b8" strokeWidth="1.1" strokeDasharray="4 3">
            <line x1="153" y1="92" x2="153" y2="60" />
            <line x1="185" y1="60" x2="153" y2="60" />
            <line x1="249" y1="92" x2="249" y2="28" />
            <line x1="185" y1="28" x2="249" y2="28" />
            <line x1="217" y1="92" x2="217" y2="252" />
            <line x1="185" y1="252" x2="217" y2="252" />
          </g>

          <text x="153" y="108" fill="#334155" fontFamily={MATH_SERIF} fontSize="13" textAnchor="middle">−1</text>
          <text x="217" y="85" fill="#334155" fontFamily={MATH_SERIF} fontSize="13" textAnchor="middle">1</text>
          <text x="249" y="108" fill="#334155" fontFamily={MATH_SERIF} fontSize="13" textAnchor="middle">2</text>
          <text x="195" y="64" fill="#334155" fontFamily={MATH_SERIF} fontSize="13">1</text>
          <text x="174" y="33" fill="#334155" fontFamily={MATH_SERIF} fontSize="13" textAnchor="end">2</text>
          <text x="174" y="256" fill="#334155" fontFamily={MATH_SERIF} fontSize="13" textAnchor="end">−5</text>

          <circle cx="153" cy="60" r="3.6" fill="#1d4ed8" />
          <circle cx="249" cy="28" r="3.6" fill="#1d4ed8" />
          <circle cx="217" cy="252" r="3.6" fill="#1d4ed8" />

          <text x="145" y="55" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold" textAnchor="end">
            A(−1; 1)
          </text>
          <text x="258" y="32" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold">
            B(2; 2)
          </text>
          <text x="228" y="256" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold">
            C(1; −5)
          </text>
        </svg>
      );

    case 'ck1_d3_p3_q1':
      return (
        <svg viewBox="0 0 490 272" className={svgClass}>
          {/* Ngọn núi che giữa 2 cửa hầm A(265, 68) và B(412, 168) */}
          <path
            d="M 235 128 Q 275 30 345 48 Q 405 62 442 152 Q 418 192 340 165 Q 268 148 235 128 Z"
            fill="#dcfce7"
            stroke="#16a34a"
            strokeWidth="1.5"
          />
          <text x="352" y="92" fill="#15803d" fontFamily={MATH_SERIF} fontSize="13.5" fontStyle="italic" fontWeight="bold" textAnchor="middle">
            Ngọn núi
          </text>

          {/* D(115, 218), C(225, 218), A(265, 68), B(412, 168) -> tỉ lệ đúng góc 45°, 105°, 60° */}
          <line x1="115" y1="218" x2="225" y2="218" stroke="#0f172a" strokeWidth="2" />
          <line x1="115" y1="218" x2="265" y2="68" stroke="#0f172a" strokeWidth="1.8" />
          <line x1="225" y1="218" x2="265" y2="68" stroke="#0f172a" strokeWidth="1.8" />
          <line x1="225" y1="218" x2="412" y2="168" stroke="#0f172a" strokeWidth="2" />

          {/* Đường hầm AB xuyên qua núi */}
          <line x1="265" y1="68" x2="412" y2="168" stroke="#dc2626" strokeWidth="2.6" strokeDasharray="7 4" />

          {/* Cung góc ADC = 45° tại D */}
          <path d="M 155 218 A 40 40 0 0 0 143.3 189.7" fill="none" stroke="#1d4ed8" strokeWidth="1.6" />
          <text x="163" y="206" fill="#1d4ed8" fontFamily={MATH_SERIF} fontSize="13.5" fontWeight="bold">
            45°
          </text>

          {/* Cung góc ACD = 105° tại C */}
          <path d="M 189 218 A 36 36 0 0 1 234.3 183.2" fill="none" stroke="#0f766e" strokeWidth="1.6" />
          <text x="206" y="182" fill="#0f766e" fontFamily={MATH_SERIF} fontSize="13.5" fontWeight="bold" textAnchor="end">
            105°
          </text>

          {/* Cung góc ACB = 60° tại C */}
          <path d="M 236.9 173.6 A 46 46 0 0 1 269.4 206.1" fill="none" stroke="#b45309" strokeWidth="1.6" />
          <text x="268" y="191" fill="#b45309" fontFamily={MATH_SERIF} fontSize="13.5" fontWeight="bold">
            60°
          </text>

          {/* Các điểm A, B, C, D */}
          <circle cx="115" cy="218" r="3.6" fill="#0f172a" />
          <circle cx="225" cy="218" r="3.6" fill="#0f172a" />
          <circle cx="265" cy="68" r="4" fill="#dc2626" />
          <circle cx="412" cy="168" r="4" fill="#dc2626" />

          <text x="108" y="240" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15.5" fontStyle="italic" fontWeight="bold" textAnchor="middle">
            D
          </text>
          <text x="225" y="242" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15.5" fontStyle="italic" fontWeight="bold" textAnchor="middle">
            C
          </text>
          <text x="256" y="54" fill="#dc2626" fontFamily={MATH_SERIF} fontSize="15" fontWeight="bold" textAnchor="end">
            A (Cửa hầm)
          </text>
          <text x="422" y="176" fill="#dc2626" fontFamily={MATH_SERIF} fontSize="15" fontWeight="bold">
            B
          </text>

          {/* Số đo đã biết và đoạn cần tìm */}
          <text x="170" y="238" fill="#1d4ed8" fontFamily={MATH_SERIF} fontSize="14" fontWeight="bold" textAnchor="middle">
            200 m
          </text>
          <text x="334" y="216" fill="#1d4ed8" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold" textAnchor="middle">
            BC = 350 m
          </text>
          <rect x="292" y="114" width="76" height="24" rx="5" fill="#ffffff" stroke="#fecaca" strokeWidth="1.2" />
          <text x="330" y="131" fill="#dc2626" fontFamily={MATH_SERIF} fontSize="14" fontWeight="bold" textAnchor="middle">
            AB = ?
          </text>
        </svg>
      );

    case 'ck1_d3_p3_q2':
      return (
        <svg viewBox="0 0 470 248" className={svgClass}>
          {/* A(170, 38), B(85, 208), C(395, 208), M(292, 208), I(231, 123), N(260, 106) */}
          <polygon points="170,38 85,208 395,208" fill="#eff6ff" stroke="#0f172a" strokeWidth="2" strokeLinejoin="round" />

          {/* Đường AM và BI cắt AC tại N */}
          <line x1="170" y1="38" x2="292" y2="208" stroke="#1d4ed8" strokeWidth="1.9" />
          <line x1="85" y1="208" x2="260" y2="106" stroke="#0f766e" strokeWidth="2.1" />

          {/* Ký hiệu I là trung điểm AM */}
          <line x1="194" y1="84" x2="206" y2="76" stroke="#1d4ed8" strokeWidth="1.6" />
          <line x1="255" y1="169" x2="267" y2="161" stroke="#1d4ed8" strokeWidth="1.6" />

          {/* Chú thích tỉ lệ BM = 2MC */}
          <text x="188" y="228" fill="#475569" fontFamily={MATH_SERIF} fontSize="13.5" fontStyle="italic" textAnchor="middle">
            BM = 2MC
          </text>

          <circle cx="170" cy="38" r="3.2" fill="#0f172a" />
          <circle cx="85" cy="208" r="3.2" fill="#0f172a" />
          <circle cx="395" cy="208" r="3.2" fill="#0f172a" />
          <circle cx="292" cy="208" r="3.6" fill="#1d4ed8" />
          <circle cx="231" cy="123" r="3.6" fill="#0f766e" />
          <circle cx="260" cy="106" r="4" fill="#dc2626" />

          <text x="170" y="25" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold" textAnchor="middle">
            A
          </text>
          <text x="72" y="220" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">
            B
          </text>
          <text x="403" y="220" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">
            C
          </text>
          <text x="292" y="229" fill="#1d4ed8" fontFamily={MATH_SERIF} fontSize="15.5" fontStyle="italic" fontWeight="bold" textAnchor="middle">
            M
          </text>
          <text x="220" y="114" fill="#0f766e" fontFamily={MATH_SERIF} fontSize="15.5" fontStyle="italic" fontWeight="bold" textAnchor="end">
            I
          </text>
          <text x="272" y="102" fill="#dc2626" fontFamily={MATH_SERIF} fontSize="15.5" fontStyle="italic" fontWeight="bold">
            N
          </text>

          <rect x="300" y="16" width="156" height="30" rx="6" fill="#fef2f2" stroke="#fecaca" strokeWidth="1.2" />
          <SvgAnKAcLabel cx={378} y={37} fill="#dc2626" fontSize={13.5} />
        </svg>
      );

    case 'ck1_d3_p3_q3':
      return (
        <svg viewBox="0 0 500 225" className={svgClass}>
          <defs>
            <marker id="ck1-d3f-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#dc2626" />
            </marker>
            <marker id="ck1-d3d-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#1d4ed8" />
            </marker>
            <pattern id="ck1-d3-floor" width="8" height="8" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
              <line x1="0" y1="0" x2="0" y2="8" stroke="#94a3b8" strokeWidth="1.2" />
            </pattern>
          </defs>

          <rect x="25" y="164" width="450" height="14" fill="url(#ck1-d3-floor)" />
          <line x1="25" y1="164" x2="475" y2="164" stroke="#0f172a" strokeWidth="2" />

          {/* Xe đẩy hành lí vị trí đầu */}
          <rect x="65" y="106" width="76" height="46" rx="5" fill="#dbeafe" stroke="#1e3a8a" strokeWidth="2" />
          <circle cx="82" cy="158" r="6" fill="#334155" />
          <circle cx="124" cy="158" r="6" fill="#334155" />

          {/* Vị trí đích (nét đứt) */}
          <rect x="355" y="106" width="76" height="46" rx="5" fill="#f1f5f9" stroke="#64748b" strokeWidth="1.6" strokeDasharray="5 4" />
          <circle cx="372" cy="158" r="6" fill="none" stroke="#64748b" strokeWidth="1.4" strokeDasharray="3 2" />
          <circle cx="414" cy="158" r="6" fill="none" stroke="#64748b" strokeWidth="1.4" strokeDasharray="3 2" />

          {/* Phương chuyển động */}
          <line x1="141" y1="130" x2="348" y2="130" stroke="#1d4ed8" strokeWidth="2" strokeDasharray="5 4" markerEnd="url(#ck1-d3d-b)" />

          {/* Lực kéo F hợp góc 30°, ẩn độ lớn F = ? */}
          <line x1="141" y1="130" x2="262" y2="60" stroke="#dc2626" strokeWidth="2.8" markerEnd="url(#ck1-d3f-r)" />
          <SvgNormLabel x={270} y={60} fill="#dc2626" sym="F" suffix="= ? (N)" anchor="start" fontSize={15} />

          {/* Cung góc 30° */}
          <path d="M 196 130 A 55 55 0 0 0 188.6 102.5" fill="none" stroke="#0f172a" strokeWidth="1.6" />
          <text x="210" y="119" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold">
            30°
          </text>

          {/* Quãng đường 40 m */}
          <line x1="103" y1="194" x2="393" y2="194" stroke="#1d4ed8" strokeWidth="1.8" markerEnd="url(#ck1-d3d-b)" />
          <line x1="103" y1="186" x2="103" y2="202" stroke="#1d4ed8" strokeWidth="1.5" />
          <text x="248" y="213" fill="#1d4ed8" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold" textAnchor="middle">
            Quãng đường d = 40 m
          </text>

          {/* Thông tin công đã cho */}
          <rect x="348" y="18" width="132" height="28" rx="6" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="1.2" />
          <text x="414" y="37" fill="#1d4ed8" fontFamily={MATH_SERIF} fontSize="14" fontWeight="bold" textAnchor="middle">
            Công A = 2000 J
          </text>
        </svg>
      );

    case 'ck1_d3_p4_q1':
      return (
        <svg viewBox="0 0 460 235" className={svgClass}>
          {/* Tứ giác ABCD: A(90, 186), B(145, 48), C(345, 58), D(385, 196); M(117.5, 117), N(365, 127) */}
          <polygon points="90,186 145,48 345,58 385,196" fill="#eff6ff" stroke="#0f172a" strokeWidth="2" strokeLinejoin="round" />

          {/* Đoạn MN nối hai trung điểm */}
          <line x1="117.5" y1="117" x2="365" y2="127" stroke="#dc2626" strokeWidth="2.2" strokeDasharray="6 4" />

          {/* Ký hiệu trung điểm M trên AB (1 gạch) */}
          <line x1="97" y1="149" x2="111" y2="154" stroke="#334155" strokeWidth="1.6" />
          <line x1="125" y1="80" x2="139" y2="85" stroke="#334155" strokeWidth="1.6" />

          {/* Ký hiệu trung điểm N trên CD (2 gạch) */}
          <line x1="348" y1="92" x2="362" y2="88" stroke="#334155" strokeWidth="1.6" />
          <line x1="350" y1="98" x2="364" y2="94" stroke="#334155" strokeWidth="1.6" />
          <line x1="368" y1="160" x2="382" y2="156" stroke="#334155" strokeWidth="1.6" />
          <line x1="370" y1="166" x2="384" y2="162" stroke="#334155" strokeWidth="1.6" />

          <circle cx="90" cy="186" r="3.2" fill="#0f172a" />
          <circle cx="145" cy="48" r="3.2" fill="#0f172a" />
          <circle cx="345" cy="58" r="3.2" fill="#0f172a" />
          <circle cx="385" cy="196" r="3.2" fill="#0f172a" />
          <circle cx="117.5" cy="117" r="3.8" fill="#dc2626" />
          <circle cx="365" cy="127" r="3.8" fill="#dc2626" />

          <text x="76" y="200" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">
            A
          </text>
          <text x="136" y="38" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">
            B
          </text>
          <text x="352" y="48" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">
            C
          </text>
          <text x="394" y="210" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">
            D
          </text>
          <text x="98" y="121" fill="#dc2626" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold" textAnchor="end">
            M
          </text>
          <text x="382" y="131" fill="#dc2626" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">
            N
          </text>
        </svg>
      );

    case 'ck1_d3_p4_q2':
      return (
        <svg viewBox="0 0 490 245" className={svgClass}>
          <defs>
            <marker id="ck1-riv-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#1d4ed8" />
            </marker>
            <marker id="ck1-riv-t" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#0f766e" />
            </marker>
            <marker id="ck1-riv-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#dc2626" />
            </marker>
          </defs>

          {/* Hai bờ sông và dòng nước */}
          <rect x="20" y="34" width="450" height="176" fill="#ecfeff" />
          <line x1="20" y1="34" x2="470" y2="34" stroke="#0e7490" strokeWidth="2" />
          <line x1="20" y1="210" x2="470" y2="210" stroke="#0e7490" strokeWidth="2" />
          <text x="458" y="26" fill="#0e7490" fontFamily={MATH_SERIF} fontSize="13" fontStyle="italic" textAnchor="end">
            Bờ sông bên kia
          </text>
          <text x="458" y="229" fill="#0e7490" fontFamily={MATH_SERIF} fontSize="13" fontStyle="italic" textAnchor="end">
            Bờ sông xuất phát
          </text>

          {/* Hình bình hành vận tốc: O(270, 200), Vn(342, 200), Vr(184, 51), V(256, 51) */}
          <line x1="184" y1="51" x2="256" y2="51" stroke="#94a3b8" strokeWidth="1.4" strokeDasharray="5 4" />
          <line x1="342" y1="200" x2="256" y2="51" stroke="#94a3b8" strokeWidth="1.4" strokeDasharray="5 4" />

          {/* Vận tốc dòng nước vn (6 km/h) */}
          <line x1="270" y1="200" x2="335" y2="200" stroke="#0f766e" strokeWidth="2.8" markerEnd="url(#ck1-riv-t)" />
          {/* Vận tốc riêng vr (18 km/h) hợp góc 120° */}
          <line x1="270" y1="200" x2="188" y2="58" stroke="#1d4ed8" strokeWidth="2.8" markerEnd="url(#ck1-riv-b)" />
          {/* Vận tốc thực tế v = vr + vn */}
          <line x1="270" y1="200" x2="257" y2="58" stroke="#dc2626" strokeWidth="2.8" markerEnd="url(#ck1-riv-r)" />

          {/* Cung góc 120° */}
          <path d="M 308 200 A 38 38 0 0 0 251 167.1" fill="none" stroke="#0f172a" strokeWidth="1.6" />
          <text x="292" y="172" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14" fontWeight="bold">
            120°
          </text>

          <circle cx="270" cy="200" r="3.8" fill="#0f172a" />

          <SvgVecLabel x={366} y={198} fill="#0f766e" sym="v" sub="n" suffix="(6 km/h)" anchor="start" fontSize={14} />
          <SvgVecLabel x={172} y={128} fill="#1d4ed8" sym="v" sub="r" suffix="(18 km/h)" anchor="end" fontSize={14} />

          <rect x="326" y="52" width="136" height="30" rx="6" fill="#fef2f2" stroke="#fecaca" strokeWidth="1.2" />
          <SvgNormLabel x={394} y={73} fill="#dc2626" sym="v" suffix="= ? (km/h)" fontSize={14} />
        </svg>
      );

    case 'ck1_d3_p4_q3':
      return (
        <svg viewBox="0 0 440 264" className={svgClass}>
          <defs>
            <marker id="ck1-d3-oxy2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#0f172a" />
            </marker>
          </defs>

          {/* O(175, 222), scale = 37px/đơn vị. CHỈ vẽ tam giác ABC, KHÔNG vẽ trực tâm H(0;-1) */}
          <line x1="45" y1="222" x2="405" y2="222" stroke="#0f172a" strokeWidth="1.7" markerEnd="url(#ck1-d3-oxy2)" />
          <line x1="175" y1="254" x2="175" y2="16" stroke="#0f172a" strokeWidth="1.7" markerEnd="url(#ck1-d3-oxy2)" />
          <text x="402" y="240" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold" textAnchor="end">
            x
          </text>
          <text x="163" y="26" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold" textAnchor="end">
            y
          </text>
          <text x="164" y="239" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14" fontStyle="italic" fontWeight="bold" textAnchor="end">
            O
          </text>

          {/* A(1;2)->(212,148), B(-2;5)->(101,37), C(4;3)->(323,111) */}
          <polygon points="212,148 101,37 323,111" fill="rgba(59,130,246,0.10)" stroke="#1e40af" strokeWidth="2" strokeLinejoin="round" />

          <g stroke="#94a3b8" strokeWidth="1.1" strokeDasharray="4 3">
            <line x1="212" y1="222" x2="212" y2="148" />
            <line x1="175" y1="148" x2="212" y2="148" />
            <line x1="101" y1="222" x2="101" y2="37" />
            <line x1="175" y1="37" x2="101" y2="37" />
            <line x1="323" y1="222" x2="323" y2="111" />
            <line x1="175" y1="111" x2="323" y2="111" />
          </g>

          <text x="101" y="239" fill="#334155" fontFamily={MATH_SERIF} fontSize="13" textAnchor="middle">−2</text>
          <text x="212" y="239" fill="#334155" fontFamily={MATH_SERIF} fontSize="13" textAnchor="middle">1</text>
          <text x="323" y="239" fill="#334155" fontFamily={MATH_SERIF} fontSize="13" textAnchor="middle">4</text>
          <text x="165" y="152" fill="#334155" fontFamily={MATH_SERIF} fontSize="13" textAnchor="end">2</text>
          <text x="165" y="115" fill="#334155" fontFamily={MATH_SERIF} fontSize="13" textAnchor="end">3</text>
          <text x="184" y="42" fill="#334155" fontFamily={MATH_SERIF} fontSize="13">5</text>

          <circle cx="212" cy="148" r="3.6" fill="#1d4ed8" />
          <circle cx="101" cy="37" r="3.6" fill="#1d4ed8" />
          <circle cx="323" cy="111" r="3.6" fill="#1d4ed8" />

          <text x="220" y="162" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold">
            A(1; 2)
          </text>
          <text x="95" y="30" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold" textAnchor="middle">
            B(−2; 5)
          </text>
          <text x="331" y="110" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold">
            C(4; 3)
          </text>

          <rect x="292" y="16" width="132" height="28" rx="6" fill="#fef2f2" stroke="#fecaca" strokeWidth="1.2" />
          <text x="358" y="35" fill="#dc2626" fontFamily={MATH_SERIF} fontSize="14" fontWeight="bold" textAnchor="middle">
            Trực tâm H(?; ?)
          </text>
        </svg>
      );

    case 'ck1_d3_p4_q4':
      return (
        <svg viewBox="0 0 460 245" className={svgClass}>
          <defs>
            <marker id="ck1-rho-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#1d4ed8" />
            </marker>
            <marker id="ck1-rho-t" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#0f766e" />
            </marker>
          </defs>

          {/* Hình thoi ABCD: A(85, 200), B(250, 200), C(332.5, 57), D(167.5, 57), M(291.25, 128.5) */}
          <polygon points="85,200 250,200 332.5,57 167.5,57" fill="#eff6ff" stroke="#0f172a" strokeWidth="2" strokeLinejoin="round" />

          {/* Cung góc BAD = 60° */}
          <path d="M 127 200 A 42 42 0 0 0 106 163.6" fill="none" stroke="#1d4ed8" strokeWidth="1.6" />
          <text x="135" y="182" fill="#1d4ed8" fontFamily={MATH_SERIF} fontSize="14" fontWeight="bold">
            60°
          </text>

          {/* Ký hiệu trung điểm M trên BC */}
          <line x1="264" y1="162" x2="278" y2="168" stroke="#334155" strokeWidth="1.6" />
          <line x1="305" y1="90" x2="319" y2="96" stroke="#334155" strokeWidth="1.6" />

          {/* Vectơ AM và BD */}
          <line x1="85" y1="200" x2="285" y2="130.5" stroke="#1d4ed8" strokeWidth="2.6" markerEnd="url(#ck1-rho-b)" />
          <line x1="250" y1="200" x2="171" y2="63" stroke="#0f766e" strokeWidth="2.6" markerEnd="url(#ck1-rho-t)" />

          <circle cx="85" cy="200" r="3.2" fill="#0f172a" />
          <circle cx="250" cy="200" r="3.2" fill="#0f172a" />
          <circle cx="332.5" cy="57" r="3.2" fill="#0f172a" />
          <circle cx="167.5" cy="57" r="3.2" fill="#0f172a" />
          <circle cx="291.25" cy="128.5" r="3.8" fill="#dc2626" />

          <text x="72" y="214" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">
            A
          </text>
          <text x="256" y="216" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">
            B
          </text>
          <text x="342" y="54" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">
            C
          </text>
          <text x="158" y="49" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold" textAnchor="end">
            D
          </text>
          <text x="307" y="135" fill="#dc2626" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">
            M
          </text>

          <text x="168" y="220" fill="#1d4ed8" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold" textAnchor="middle">
            a
          </text>
          <text x="115" y="124" fill="#1d4ed8" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold" textAnchor="end">
            a
          </text>

          <rect x="315" y="196" width="132" height="30" rx="6" fill="#fef2f2" stroke="#fecaca" strokeWidth="1.2" />
          <SvgVecDotLabel cx={381} y={217} fill="#dc2626" v1="AM" v2="BD" fontSize={14} />
        </svg>
      );

    /* ========================= ĐỀ ÔN CK1 04 ========================= */

    case 'ck1_d4_p1_q4':
      return (
        <svg viewBox="0 0 460 225" className={svgClass}>
          {/* Tam giác ABC với AB = 3, AC = 5, BC = 7 (vẽ dạng tổng quát, ẩn đáp án góc A) */}
          <polygon points="182,78 75,188 388,188" fill="#eff6ff" stroke="#0f172a" strokeWidth="2" strokeLinejoin="round" />

          {/* Cung góc A = ? */}
          <path d="M 157 104 A 36 36 0 0 0 214 95" fill="none" stroke="#dc2626" strokeWidth="1.7" />
          <SvgAngleLabel cx={184} y={120} vertex="A" suffix=" = ?" fill="#dc2626" fontSize={14.5} />

          <circle cx="182" cy="78" r="3.4" fill="#dc2626" />
          <circle cx="75" cy="188" r="3.2" fill="#0f172a" />
          <circle cx="388" cy="188" r="3.2" fill="#0f172a" />

          <text x="182" y="62" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold" textAnchor="middle">
            A
          </text>
          <text x="61" y="202" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">
            B
          </text>
          <text x="396" y="202" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">
            C
          </text>

          <text x="112" y="122" fill="#1d4ed8" fontFamily={MATH_SERIF} fontSize="15" fontWeight="bold" textAnchor="end">
            AB = 3
          </text>
          <text x="302" y="122" fill="#1d4ed8" fontFamily={MATH_SERIF} fontSize="15" fontWeight="bold">
            AC = 5
          </text>
          <text x="232" y="210" fill="#1d4ed8" fontFamily={MATH_SERIF} fontSize="15" fontWeight="bold" textAnchor="middle">
            BC = 7
          </text>
        </svg>
      );

    case 'ck1_d4_p1_q6':
      return (
        <svg viewBox="0 0 460 220" className={svgClass}>
          {/* Hình bình hành MNPQ có tâm O (trung tính, không tô đáp án) */}
          <polygon points="88,176 322,176 376,48 142,48" fill="#eff6ff" stroke="#0f172a" strokeWidth="2" strokeLinejoin="round" />
          <line x1="88" y1="176" x2="376" y2="48" stroke="#64748b" strokeWidth="1.5" strokeDasharray="5 4" />
          <line x1="322" y1="176" x2="142" y2="48" stroke="#64748b" strokeWidth="1.5" strokeDasharray="5 4" />

          <circle cx="88" cy="176" r="3.2" fill="#0f172a" />
          <circle cx="322" cy="176" r="3.2" fill="#0f172a" />
          <circle cx="376" cy="48" r="3.2" fill="#0f172a" />
          <circle cx="142" cy="48" r="3.2" fill="#0f172a" />
          <circle cx="232" cy="112" r="3.8" fill="#dc2626" />

          <text x="72" y="190" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">
            M
          </text>
          <text x="330" y="192" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">
            N
          </text>
          <text x="386" y="45" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">
            P
          </text>
          <text x="128" y="44" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">
            Q
          </text>
          <text x="232" y="97" fill="#dc2626" fontFamily={MATH_SERIF} fontSize="15.5" fontStyle="italic" fontWeight="bold" textAnchor="middle">
            O
          </text>
        </svg>
      );

    case 'ck1_d4_p2_q1':
      return (
        <svg viewBox="0 0 460 275" className={svgClass}>
          <defs>
            <marker id="ck1-d4-oxy1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#0f172a" />
            </marker>
          </defs>

          {/* O(190, 195), scale = 28px/đơn vị. A(1;-2)->(218,251), B(4;2)->(302,139), C(-2;6)->(134,27) */}
          <line x1="60" y1="195" x2="405" y2="195" stroke="#0f172a" strokeWidth="1.7" markerEnd="url(#ck1-d4-oxy1)" />
          <line x1="190" y1="266" x2="190" y2="12" stroke="#0f172a" strokeWidth="1.7" markerEnd="url(#ck1-d4-oxy1)" />

          <text x="402" y="213" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold" textAnchor="end">
            x
          </text>
          <text x="178" y="22" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold" textAnchor="end">
            y
          </text>
          <text x="180" y="211" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14" fontStyle="italic" fontWeight="bold" textAnchor="end">
            O
          </text>

          <polygon points="218,251 302,139 134,27" fill="rgba(59,130,246,0.10)" stroke="#1e40af" strokeWidth="2" strokeLinejoin="round" />

          <g stroke="#94a3b8" strokeWidth="1.1" strokeDasharray="4 3">
            <line x1="218" y1="195" x2="218" y2="251" />
            <line x1="190" y1="251" x2="218" y2="251" />
            <line x1="302" y1="195" x2="302" y2="139" />
            <line x1="190" y1="139" x2="302" y2="139" />
            <line x1="134" y1="195" x2="134" y2="27" />
            <line x1="190" y1="27" x2="134" y2="27" />
          </g>

          <text x="134" y="211" fill="#334155" fontFamily={MATH_SERIF} fontSize="13" textAnchor="middle">−2</text>
          <text x="218" y="186" fill="#334155" fontFamily={MATH_SERIF} fontSize="13" textAnchor="middle">1</text>
          <text x="302" y="211" fill="#334155" fontFamily={MATH_SERIF} fontSize="13" textAnchor="middle">4</text>
          <text x="182" y="255" fill="#334155" fontFamily={MATH_SERIF} fontSize="13" textAnchor="end">−2</text>
          <text x="182" y="143" fill="#334155" fontFamily={MATH_SERIF} fontSize="13" textAnchor="end">2</text>
          <text x="198" y="32" fill="#334155" fontFamily={MATH_SERIF} fontSize="13">6</text>

          <circle cx="218" cy="251" r="3.6" fill="#1d4ed8" />
          <circle cx="302" cy="139" r="3.6" fill="#1d4ed8" />
          <circle cx="134" cy="27" r="3.6" fill="#1d4ed8" />

          <text x="226" y="258" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold">
            A(1; −2)
          </text>
          <text x="310" y="139" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold">
            B(4; 2)
          </text>
          <text x="124" y="24" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold" textAnchor="end">
            C(−2; 6)
          </text>
        </svg>
      );

    case 'ck1_d4_p3_q1':
      return (
        <svg viewBox="0 0 490 250" className={svgClass}>
          <defs>
            <marker id="ck1-d4-car-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#1d4ed8" />
            </marker>
            <marker id="ck1-d4-car-t" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#0f766e" />
            </marker>
          </defs>

          <rect x="0" y="0" width="490" height="250" fill="#f8fafc" />

          {/* O(195, 200), A(110, 53), B(415, 200) -> góc 120° */}
          <polygon points="195,200 110,53 415,200" fill="rgba(59,130,246,0.06)" />

          <line x1="195" y1="200" x2="114" y2="60" stroke="#1d4ed8" strokeWidth="2.6" markerEnd="url(#ck1-d4-car-b)" />
          <line x1="195" y1="200" x2="407" y2="200" stroke="#0f766e" strokeWidth="2.6" markerEnd="url(#ck1-d4-car-t)" />

          {/* Khoảng cách 140 km */}
          <line x1="110" y1="53" x2="415" y2="200" stroke="#dc2626" strokeWidth="2" strokeDasharray="6 4" />
          <rect x="244" y="102" width="76" height="24" rx="5" fill="#ffffff" stroke="#fecaca" strokeWidth="1.1" />
          <text x="282" y="119" fill="#dc2626" fontFamily={MATH_SERIF} fontSize="14" fontWeight="bold" textAnchor="middle">
            140 km
          </text>

          {/* Cung góc 120° */}
          <path d="M 233 200 A 38 38 0 0 0 176 167.1" fill="none" stroke="#0f172a" strokeWidth="1.6" />
          <text x="210" y="177" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold" textAnchor="middle">
            120°
          </text>

          <circle cx="195" cy="200" r="4" fill="#0f172a" />
          <circle cx="110" cy="53" r="4" fill="#1d4ed8" />
          <circle cx="415" cy="200" r="4" fill="#0f766e" />

          <text x="195" y="222" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold" textAnchor="middle">
            O (Ngã tư)
          </text>
          <text x="108" y="38" fill="#1d4ed8" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold" textAnchor="middle">
            Ô tô 1
          </text>
          <text x="424" y="222" fill="#0f766e" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold" textAnchor="middle">
            Ô tô 2
          </text>

          <text x="136" y="138" fill="#1d4ed8" fontFamily={MATH_SERIF} fontSize="14" fontWeight="bold" textAnchor="end">
            50 km/h
          </text>
          <text x="308" y="222" fill="#0f766e" fontFamily={MATH_SERIF} fontSize="14" fontWeight="bold" textAnchor="middle">
            60 km/h
          </text>

          <rect x="352" y="16" width="122" height="28" rx="6" fill="#fef2f2" stroke="#fecaca" strokeWidth="1.2" />
          <text x="413" y="35" fill="#dc2626" fontFamily={MATH_SERIF} fontSize="14" fontWeight="bold" textAnchor="middle">
            Thời gian t = ?
          </text>
        </svg>
      );

    case 'ck1_d4_p3_q2':
      return (
        <svg viewBox="0 0 470 250" className={svgClass}>
          <defs>
            <marker id="ck1-d4-mp-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#dc2626" />
            </marker>
            <marker id="ck1-d4-ab-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#1d4ed8" />
            </marker>
            <marker id="ck1-d4-ac-t" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#0f766e" />
            </marker>
          </defs>

          {/* A(195, 36), B(85, 204), C(385, 204); M(140, 120), P(285, 204) -> BP = 200, PC = 100 */}
          <polygon points="195,36 85,204 385,204" fill="#f8fafc" stroke="#334155" strokeWidth="1.8" strokeLinejoin="round" />

          {/* Vectơ AB, AC, MP */}
          <line x1="195" y1="36" x2="90" y2="196" stroke="#1d4ed8" strokeWidth="2.2" markerEnd="url(#ck1-d4-ab-b)" />
          <line x1="195" y1="36" x2="378" y2="198" stroke="#0f766e" strokeWidth="2.2" markerEnd="url(#ck1-d4-ac-t)" />
          <line x1="140" y1="120" x2="278" y2="200" stroke="#dc2626" strokeWidth="2.8" markerEnd="url(#ck1-d4-mp-r)" />

          {/* Ký hiệu trung điểm M trên AB */}
          <line x1="162" y1="74" x2="173" y2="82" stroke="#1d4ed8" strokeWidth="1.6" />
          <line x1="107" y1="158" x2="118" y2="166" stroke="#1d4ed8" strokeWidth="1.6" />

          {/* Dấu chia tỉ số BP = 2PC */}
          <line x1="185" y1="198" x2="185" y2="210" stroke="#64748b" strokeWidth="1.4" />
          <text x="185" y="225" fill="#475569" fontFamily={MATH_SERIF} fontSize="13" textAnchor="middle">
            BP = 2PC
          </text>

          <circle cx="195" cy="36" r="3.4" fill="#0f172a" />
          <circle cx="85" cy="204" r="3.4" fill="#0f172a" />
          <circle cx="385" cy="204" r="3.4" fill="#0f172a" />
          <circle cx="140" cy="120" r="3.8" fill="#dc2626" />
          <circle cx="285" cy="204" r="3.8" fill="#dc2626" />

          <text x="195" y="24" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold" textAnchor="middle">
            A
          </text>
          <text x="72" y="218" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">
            B
          </text>
          <text x="394" y="218" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">
            C
          </text>
          <text x="124" y="122" fill="#dc2626" fontFamily={MATH_SERIF} fontSize="15.5" fontStyle="italic" fontWeight="bold" textAnchor="end">
            M
          </text>
          <text x="285" y="226" fill="#dc2626" fontFamily={MATH_SERIF} fontSize="15.5" fontStyle="italic" fontWeight="bold" textAnchor="middle">
            P
          </text>

          <rect x="308" y="16" width="146" height="28" rx="6" fill="#fef2f2" stroke="#fecaca" strokeWidth="1.2" />
          <text x="381" y="35" fill="#dc2626" fontFamily={MATH_SERIF} fontSize="14" fontWeight="bold" textAnchor="middle">
            T = a + b = ?
          </text>
        </svg>
      );

    case 'ck1_d4_p3_q3':
      return (
        <svg viewBox="0 0 500 222" className={svgClass}>
          <defs>
            <marker id="ck1-d4-f-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#dc2626" />
            </marker>
            <marker id="ck1-d4-d-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#1d4ed8" />
            </marker>
            <pattern id="ck1-d4-floor" width="8" height="8" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
              <line x1="0" y1="0" x2="0" y2="8" stroke="#94a3b8" strokeWidth="1.2" />
            </pattern>
          </defs>

          <rect x="25" y="164" width="450" height="14" fill="url(#ck1-d4-floor)" />
          <line x1="25" y1="164" x2="475" y2="164" stroke="#0f172a" strokeWidth="2" />

          <rect x="65" y="110" width="76" height="54" rx="4" fill="#dbeafe" stroke="#1e3a8a" strokeWidth="2" />
          <line x1="65" y1="110" x2="141" y2="164" stroke="#93c5fd" strokeWidth="1.2" />
          <line x1="141" y1="110" x2="65" y2="164" stroke="#93c5fd" strokeWidth="1.2" />
          <rect x="355" y="110" width="76" height="54" rx="4" fill="#f1f5f9" stroke="#64748b" strokeWidth="1.6" strokeDasharray="5 4" />

          <line x1="141" y1="137" x2="348" y2="137" stroke="#1d4ed8" strokeWidth="2" strokeDasharray="5 4" markerEnd="url(#ck1-d4-d-b)" />
          <line x1="141" y1="137" x2="248" y2="47" stroke="#dc2626" strokeWidth="2.8" markerEnd="url(#ck1-d4-f-r)" />
          <SvgVecLabel x={256} y={49} fill="#dc2626" sym="F" suffix="(180 N)" fontSize={15} />

          <path d="M 193 137 A 52 52 0 0 0 180.8 103.6" fill="none" stroke="#0f172a" strokeWidth="1.6" />
          <text x="206" y="124" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold">
            40°
          </text>

          <line x1="103" y1="194" x2="393" y2="194" stroke="#1d4ed8" strokeWidth="1.8" markerEnd="url(#ck1-d4-d-b)" />
          <line x1="103" y1="186" x2="103" y2="202" stroke="#1d4ed8" strokeWidth="1.5" />
          <text x="248" y="213" fill="#1d4ed8" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold" textAnchor="middle">
            Quãng đường d = 15 m
          </text>

          <rect x="366" y="18" width="114" height="28" rx="6" fill="#fef2f2" stroke="#fecaca" strokeWidth="1.2" />
          <text x="423" y="37" fill="#dc2626" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold" textAnchor="middle">
            Công A = ?
          </text>
        </svg>
      );

    case 'ck1_d4_p4_q1':
      return (
        <svg viewBox="0 0 420 245" className={svgClass}>
          {/* Ngũ giác lồi đều MNPQR đồng nhất các cạnh */}
          <polygon
            points="210,36 298,100 264,204 156,204 122,100"
            fill="#eff6ff"
            stroke="#0f172a"
            strokeWidth="2"
            strokeLinejoin="round"
          />

          {[
            { cx: 210, cy: 36, lx: 210, ly: 23, name: 'M', anchor: 'middle' as const },
            { cx: 298, cy: 100, lx: 312, ly: 104, name: 'N', anchor: 'start' as const },
            { cx: 264, cy: 204, lx: 274, ly: 222, name: 'P', anchor: 'start' as const },
            { cx: 156, cy: 204, lx: 146, ly: 222, name: 'Q', anchor: 'end' as const },
            { cx: 122, cy: 100, lx: 108, ly: 104, name: 'R', anchor: 'end' as const },
          ].map((pt) => (
            <g key={pt.name}>
              <circle cx={pt.cx} cy={pt.cy} r="3.4" fill="#1d4ed8" />
              <text
                x={pt.lx}
                y={pt.ly}
                fill="#0f172a"
                fontFamily={MATH_SERIF}
                fontSize="16"
                fontStyle="italic"
                fontWeight="bold"
                textAnchor={pt.anchor}
              >
                {pt.name}
              </text>
            </g>
          ))}
        </svg>
      );

    case 'ck1_d4_p4_q2':
      return (
        <svg viewBox="0 0 480 232" className={svgClass}>
          <defs>
            <marker id="ck1-d4-f1-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#1d4ed8" />
            </marker>
            <marker id="ck1-d4-f2-t" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#0f766e" />
            </marker>
            <marker id="ck1-d4-f-r2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#dc2626" />
            </marker>
          </defs>

          <line x1="145" y1="77" x2="355" y2="77" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="5 4" />
          <line x1="292" y1="186" x2="355" y2="77" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="5 4" />

          <line x1="82" y1="186" x2="142" y2="82" stroke="#1d4ed8" strokeWidth="2.6" markerEnd="url(#ck1-d4-f1-b)" />
          <line x1="82" y1="186" x2="285" y2="186" stroke="#0f766e" strokeWidth="2.6" markerEnd="url(#ck1-d4-f2-t)" />
          <line x1="82" y1="186" x2="348" y2="80" stroke="#dc2626" strokeWidth="2.8" markerEnd="url(#ck1-d4-f-r2)" />

          <path d="M 124 186 A 42 42 0 0 0 103 149.6" fill="none" stroke="#0f172a" strokeWidth="1.6" />
          <text x="131" y="167" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold">
            60°
          </text>

          <circle cx="82" cy="186" r="3.8" fill="#0f172a" />
          <text x="68" y="202" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">
            O
          </text>

          <SvgVecLabel x={114} y={114} fill="#1d4ed8" sym="F" sub="1" suffix="(50 N)" anchor="end" fontSize={14.5} />
          <SvgVecLabel x={195} y={210} fill="#0f766e" sym="F" sub="2" suffix="(80 N)" anchor="middle" fontSize={14.5} />

          <rect x="354" y="48" width="114" height="30" rx="6" fill="#fef2f2" stroke="#fecaca" strokeWidth="1.2" />
          <SvgNormLabel x={411} y={69} fill="#dc2626" sym="F" suffix="= ? (N)" fontSize={14} />
        </svg>
      );

    case 'ck1_d4_p4_q3':
      return (
        <svg viewBox="0 0 460 270" className={svgClass}>
          <defs>
            <marker id="ck1-d4-oxy3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#0f172a" />
            </marker>
          </defs>

          {/* O(155, 224), scaleX = 56px, scaleY = 30px. A(1;2)->(211,164), B(3;6)->(323,44), M tổng quát trên Oy tại y=1 -> (155, 194) để không lộ y=3, 5 */}
          <line x1="65" y1="224" x2="420" y2="224" stroke="#0f172a" strokeWidth="1.7" markerEnd="url(#ck1-d4-oxy3)" />
          <line x1="155" y1="258" x2="155" y2="16" stroke="#0f172a" strokeWidth="1.7" markerEnd="url(#ck1-d4-oxy3)" />

          <text x="416" y="242" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold" textAnchor="end">
            x
          </text>
          <text x="142" y="26" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold" textAnchor="end">
            y
          </text>
          <text x="144" y="240" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14" fontStyle="italic" fontWeight="bold" textAnchor="end">
            O
          </text>

          <polygon points="211,164 323,44 155,194" fill="rgba(59,130,246,0.09)" stroke="#1e40af" strokeWidth="1.9" strokeLinejoin="round" />

          <g stroke="#94a3b8" strokeWidth="1.1" strokeDasharray="4 3">
            <line x1="211" y1="224" x2="211" y2="164" />
            <line x1="155" y1="164" x2="211" y2="164" />
            <line x1="323" y1="224" x2="323" y2="44" />
            <line x1="155" y1="44" x2="323" y2="44" />
          </g>

          <text x="211" y="241" fill="#334155" fontFamily={MATH_SERIF} fontSize="13.5" textAnchor="middle">1</text>
          <text x="323" y="241" fill="#334155" fontFamily={MATH_SERIF} fontSize="13.5" textAnchor="middle">3</text>
          <text x="145" y="168" fill="#334155" fontFamily={MATH_SERIF} fontSize="13.5" textAnchor="end">2</text>
          <text x="145" y="48" fill="#334155" fontFamily={MATH_SERIF} fontSize="13.5" textAnchor="end">6</text>

          <circle cx="211" cy="164" r="3.6" fill="#1d4ed8" />
          <circle cx="323" cy="44" r="3.6" fill="#1d4ed8" />
          <circle cx="155" cy="194" r="4" fill="#dc2626" />

          <text x="220" y="168" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold">
            A(1; 2)
          </text>
          <text x="331" y="46" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold">
            B(3; 6)
          </text>
          <text x="144" y="199" fill="#dc2626" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold" textAnchor="end">
            M(0; ?) ∈ Oy
          </text>

          <rect x="294" y="182" width="144" height="28" rx="6" fill="#fef2f2" stroke="#fecaca" strokeWidth="1.2" />
          <text x="366" y="201" fill="#dc2626" fontFamily={MATH_SERIF} fontSize="13.5" fontWeight="bold" textAnchor="middle">
            △ABM vuông tại M
          </text>
        </svg>
      );

    case 'ck1_d4_p4_q4':
      return (
        <svg viewBox="0 0 460 250" className={svgClass}>
          <defs>
            <marker id="ck1-d4-tr-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#1d4ed8" />
            </marker>
            <marker id="ck1-d4-tr-t" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#0f766e" />
            </marker>
          </defs>

          {/* A(95, 206), D(347, 206), B(95, 42), C(179, 42), M(263, 124) -> tỉ lệ chuẩn 6:2:4 */}
          <polygon points="95,42 179,42 347,206 95,206" fill="#eff6ff" stroke="#0f172a" strokeWidth="2" strokeLinejoin="round" />

          {/* Ký hiệu vuông góc tại A và B */}
          <polyline points="95,57 110,57 110,42" fill="none" stroke="#0f172a" strokeWidth="1.5" />
          <polyline points="95,191 110,191 110,206" fill="none" stroke="#0f172a" strokeWidth="1.5" />

          {/* Ký hiệu trung điểm M trên CD */}
          <line x1="215" y1="88" x2="227" y2="78" stroke="#334155" strokeWidth="1.6" />
          <line x1="299" y1="170" x2="311" y2="160" stroke="#334155" strokeWidth="1.6" />

          {/* Vectơ AM và BD */}
          <line x1="95" y1="206" x2="257" y2="127" stroke="#1d4ed8" strokeWidth="2.6" markerEnd="url(#ck1-d4-tr-b)" />
          <line x1="95" y1="42" x2="341" y2="202" stroke="#0f766e" strokeWidth="2.6" markerEnd="url(#ck1-d4-tr-t)" />

          <circle cx="95" cy="42" r="3.2" fill="#0f172a" />
          <circle cx="179" cy="42" r="3.2" fill="#0f172a" />
          <circle cx="347" cy="206" r="3.2" fill="#0f172a" />
          <circle cx="95" cy="206" r="3.2" fill="#0f172a" />
          <circle cx="263" cy="124" r="3.8" fill="#dc2626" />

          <text x="80" y="38" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold" textAnchor="end">
            B
          </text>
          <text x="186" y="36" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">
            C
          </text>
          <text x="357" y="216" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">
            D
          </text>
          <text x="80" y="216" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold" textAnchor="end">
            A
          </text>
          <text x="278" y="122" fill="#dc2626" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">
            M
          </text>

          <text x="137" y="31" fill="#1d4ed8" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold" textAnchor="middle">
            BC = 2
          </text>
          <text x="221" y="230" fill="#1d4ed8" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold" textAnchor="middle">
            AD = 6
          </text>
          <text x="82" y="130" fill="#334155" fontFamily={MATH_SERIF} fontSize="14" fontWeight="bold" textAnchor="end">
            AB = 4
          </text>

          <rect x="308" y="22" width="136" height="30" rx="6" fill="#fef2f2" stroke="#fecaca" strokeWidth="1.2" />
          <SvgVecDotLabel cx={376} y={43} fill="#dc2626" v1="AM" v2="BD" fontSize={14} />
        </svg>
      );

    /* ========================= ĐỀ ÔN CK1 05 ========================= */

    case 'ck1_d5_p1_q4':
      return (
        <svg viewBox="0 0 460 240" className={svgClass}>
          {/* A(100, 197), B(345, 197), C(255, 42) -> ∠A = 45°, ∠B = 60° */}
          <polygon points="100,197 345,197 255,42" fill="#eff6ff" stroke="#0f172a" strokeWidth="2" strokeLinejoin="round" />

          {/* Cung góc A = 45° */}
          <path d="M 142 197 A 42 42 0 0 0 129.7 167.3" fill="none" stroke="#1d4ed8" strokeWidth="1.6" />
          <text x="155" y="185" fill="#1d4ed8" fontFamily={MATH_SERIF} fontSize="14" fontWeight="bold">
            45°
          </text>

          {/* Cung góc B = 60° */}
          <path d="M 307 197 A 38 38 0 0 1 326 164.1" fill="none" stroke="#0f766e" strokeWidth="1.6" />
          <text x="298" y="184" fill="#0f766e" fontFamily={MATH_SERIF} fontSize="14" fontWeight="bold" textAnchor="end">
            60°
          </text>

          <circle cx="100" cy="197" r="3.2" fill="#0f172a" />
          <circle cx="345" cy="197" r="3.2" fill="#0f172a" />
          <circle cx="255" cy="42" r="3.2" fill="#0f172a" />

          <text x="86" y="212" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">
            A
          </text>
          <text x="353" y="212" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">
            B
          </text>
          <text x="255" y="29" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold" textAnchor="middle">
            C
          </text>

          <text x="315" y="112" fill="#1d4ed8" fontFamily={MATH_SERIF} fontSize="15" fontWeight="bold">
            BC = 6√2
          </text>
          <text x="164" y="110" fill="#dc2626" fontFamily={MATH_SERIF} fontSize="15.5" fontWeight="bold" textAnchor="end">
            AC = ?
          </text>
        </svg>
      );

    case 'ck1_d5_p1_q5':
      return (
        <svg viewBox="0 0 460 215" className={svgClass}>
          <defs>
            <marker id="ck1-d5-ad-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#1d4ed8" />
            </marker>
          </defs>

          {/* Hình bình hành ABCD, chỉ vẽ vectơ mẫu AD để không lộ số lượng 4 */}
          <polygon points="85,168 325,168 375,46 135,46" fill="#eff6ff" stroke="#0f172a" strokeWidth="1.9" strokeLinejoin="round" />
          <line x1="85" y1="168" x2="132" y2="53" stroke="#1d4ed8" strokeWidth="3" markerEnd="url(#ck1-d5-ad-b)" />

          <circle cx="85" cy="168" r="3.2" fill="#1d4ed8" />
          <circle cx="325" cy="168" r="3.2" fill="#0f172a" />
          <circle cx="375" cy="46" r="3.2" fill="#0f172a" />
          <circle cx="135" cy="46" r="3.2" fill="#1d4ed8" />

          <text x="72" y="182" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">
            A
          </text>
          <text x="332" y="184" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">
            B
          </text>
          <text x="384" y="42" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">
            C
          </text>
          <text x="122" y="42" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">
            D
          </text>
          <SvgVec cx={82} y={108} sym="AD" fill="#1d4ed8" fontSize={15} />
        </svg>
      );

    case 'ck1_d5_p1_q10':
      return (
        <svg viewBox="0 0 460 235" className={svgClass}>
          <defs>
            <marker id="ck1-d5-q10-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#1d4ed8" />
            </marker>
            <marker id="ck1-d5-q10-t" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#0f766e" />
            </marker>
          </defs>

          {/* A(120, 196), B(120, 44), C(234, 196) -> tỉ lệ 4-3-5 */}
          <polygon points="120,196 120,44 234,196" fill="#eff6ff" stroke="#334155" strokeWidth="1.8" strokeLinejoin="round" />

          <polyline points="120,180 136,180 136,196" fill="none" stroke="#0f172a" strokeWidth="1.5" />

          {/* Hai vectơ AB và BC */}
          <line x1="120" y1="196" x2="120" y2="52" stroke="#1d4ed8" strokeWidth="2.8" markerEnd="url(#ck1-d5-q10-b)" />
          <line x1="120" y1="44" x2="229" y2="190" stroke="#0f766e" strokeWidth="2.8" markerEnd="url(#ck1-d5-q10-t)" />

          <circle cx="120" cy="196" r="3.4" fill="#0f172a" />
          <circle cx="120" cy="44" r="3.4" fill="#0f172a" />
          <circle cx="234" cy="196" r="3.4" fill="#0f172a" />

          <text x="106" y="210" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold" textAnchor="end">
            A
          </text>
          <text x="120" y="32" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold" textAnchor="middle">
            B
          </text>
          <text x="244" y="210" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">
            C
          </text>

          <text x="106" y="124" fill="#1d4ed8" fontFamily={MATH_SERIF} fontSize="15" fontWeight="bold" textAnchor="end">
            AB = 4
          </text>
          <text x="177" y="216" fill="#334155" fontFamily={MATH_SERIF} fontSize="15" fontWeight="bold" textAnchor="middle">
            AC = 3
          </text>

          <rect x="305" y="22" width="134" height="30" rx="6" fill="#fef2f2" stroke="#fecaca" strokeWidth="1.2" />
          <SvgVecDotLabel cx={372} y={43} fill="#dc2626" v1="AB" v2="BC" fontSize={14} />
        </svg>
      );

    case 'ck1_d5_p2_q1':
      return (
        <svg viewBox="0 0 460 265" className={svgClass}>
          <defs>
            <marker id="ck1-d5-oxy1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#0f172a" />
            </marker>
          </defs>

          {/* O(175, 214), scale = 42px/đơn vị. A(1;4)->(217,46), B(-2;0)->(91,214), C(4;0)->(343,214) */}
          <line x1="42" y1="214" x2="420" y2="214" stroke="#0f172a" strokeWidth="1.7" markerEnd="url(#ck1-d5-oxy1)" />
          <line x1="175" y1="250" x2="175" y2="16" stroke="#0f172a" strokeWidth="1.7" markerEnd="url(#ck1-d5-oxy1)" />

          <text x="416" y="232" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold" textAnchor="end">
            x
          </text>
          <text x="163" y="26" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold" textAnchor="end">
            y
          </text>
          <text x="165" y="232" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14" fontStyle="italic" fontWeight="bold" textAnchor="end">
            O
          </text>

          <polygon points="217,46 91,214 343,214" fill="rgba(59,130,246,0.10)" stroke="#1e40af" strokeWidth="2" strokeLinejoin="round" />

          <g stroke="#94a3b8" strokeWidth="1.1" strokeDasharray="4 3">
            <line x1="217" y1="214" x2="217" y2="46" />
            <line x1="175" y1="46" x2="217" y2="46" />
          </g>

          <text x="217" y="231" fill="#334155" fontFamily={MATH_SERIF} fontSize="13.5" textAnchor="middle">1</text>
          <text x="165" y="50" fill="#334155" fontFamily={MATH_SERIF} fontSize="13.5" textAnchor="end">4</text>

          <circle cx="217" cy="46" r="3.8" fill="#1d4ed8" />
          <circle cx="91" cy="214" r="3.8" fill="#1d4ed8" />
          <circle cx="343" cy="214" r="3.8" fill="#1d4ed8" />

          <text x="228" y="48" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold">
            A(1; 4)
          </text>
          <text x="91" y="238" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold" textAnchor="middle">
            B(−2; 0)
          </text>
          <text x="343" y="238" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold" textAnchor="middle">
            C(4; 0)
          </text>
        </svg>
      );

    case 'ck1_d5_p3_q1':
      return (
        <svg viewBox="0 0 490 286" className={svgClass}>
          {/* Ngọn đồi xanh nhẹ dưới chân tháp D(335, 184) */}
          <path
            d="M 135 252 Q 245 245 305 198 Q 335 178 365 198 Q 410 232 465 252 Z"
            fill="#dcfce7"
            stroke="#16a34a"
            strokeWidth="1.5"
          />

          <line x1="35" y1="252" x2="468" y2="252" stroke="#0f172a" strokeWidth="2" />

          {/* Tháp hải đăng CD (D=(335,184), C=(335,44)) */}
          <polygon points="325,184 345,184 339,44 331,44" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="1.6" />
          <line x1="327" y1="150" x2="343" y2="150" stroke="#1d4ed8" strokeWidth="1.1" />
          <line x1="329" y1="115" x2="341" y2="115" stroke="#1d4ed8" strokeWidth="1.1" />
          <line x1="331" y1="80" x2="339" y2="80" stroke="#1d4ed8" strokeWidth="1.1" />
          <circle cx="335" cy="36" r="6" fill="#fef08a" stroke="#ca8a04" strokeWidth="1.4" />

          {/* Chiều cao ngọn đồi h = ? */}
          <line x1="335" y1="184" x2="335" y2="252" stroke="#dc2626" strokeWidth="2.2" strokeDasharray="5 3" />
          <polyline points="321,252 321,238 335,238" fill="none" stroke="#0f172a" strokeWidth="1.5" />

          {/* Hai tia nhìn tới A(214, 252) */}
          <line x1="335" y1="44" x2="214" y2="252" stroke="#0f172a" strokeWidth="1.8" />
          <line x1="335" y1="184" x2="214" y2="252" stroke="#0f172a" strokeWidth="1.8" />

          {/* Cung góc 30° tại C */}
          <path d="M 335 90 A 46 46 0 0 1 312 83.8" fill="none" stroke="#1d4ed8" strokeWidth="1.6" />
          <text x="311" y="106" fill="#1d4ed8" fontFamily={MATH_SERIF} fontSize="14" fontWeight="bold" textAnchor="end">
            30°
          </text>

          {/* Cung góc 60° tại D */}
          <path d="M 335 218 A 34 34 0 0 1 305.5 201" fill="none" stroke="#0f766e" strokeWidth="1.6" />
          <text x="313" y="228" fill="#0f766e" fontFamily={MATH_SERIF} fontSize="14" fontWeight="bold" textAnchor="end">
            60°
          </text>

          <circle cx="214" cy="252" r="3.6" fill="#0f172a" />
          <circle cx="335" cy="252" r="3.2" fill="#0f172a" />
          <circle cx="335" cy="184" r="3.6" fill="#0f766e" />
          <circle cx="335" cy="44" r="3.6" fill="#1d4ed8" />

          <text x="208" y="272" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15.5" fontWeight="bold" textAnchor="middle">
            A (Chân đồi)
          </text>
          <text x="335" y="272" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15.5" fontStyle="italic" fontWeight="bold" textAnchor="middle">
            H
          </text>
          <text x="352" y="187" fill="#0f766e" fontFamily={MATH_SERIF} fontSize="15" fontWeight="bold">
            D (Chân tháp)
          </text>
          <text x="350" y="48" fill="#1d4ed8" fontFamily={MATH_SERIF} fontSize="15" fontWeight="bold">
            C (Đỉnh tháp)
          </text>

          <text x="356" y="118" fill="#1d4ed8" fontFamily={MATH_SERIF} fontSize="15" fontWeight="bold">
            30 m
          </text>
          <text x="352" y="226" fill="#dc2626" fontFamily={MATH_SERIF} fontSize="15.5" fontWeight="bold">
            h = ?
          </text>
        </svg>
      );

    case 'ck1_d5_p3_q2':
      return (
        <svg viewBox="0 0 470 250" className={svgClass}>
          <defs>
            <marker id="ck1-d5-am-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#dc2626" />
            </marker>
            <marker id="ck1-d5-ab-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#1d4ed8" />
            </marker>
            <marker id="ck1-d5-ac-t" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#0f766e" />
            </marker>
          </defs>

          {/* A(195, 36), B(85, 206), C(385, 206), M = 1/6 A + 2/6 B + 3/6 C = (253.3, 177.7) */}
          <polygon points="195,36 85,206 385,206" fill="#f8fafc" stroke="#334155" strokeWidth="1.8" strokeLinejoin="round" />

          <line x1="195" y1="36" x2="90" y2="198" stroke="#1d4ed8" strokeWidth="2.4" markerEnd="url(#ck1-d5-ab-b)" />
          <line x1="195" y1="36" x2="378" y2="200" stroke="#0f766e" strokeWidth="2.4" markerEnd="url(#ck1-d5-ac-t)" />
          <line x1="195" y1="36" x2="250" y2="170" stroke="#dc2626" strokeWidth="2.8" markerEnd="url(#ck1-d5-am-r)" />

          <circle cx="195" cy="36" r="3.4" fill="#0f172a" />
          <circle cx="85" cy="206" r="3.4" fill="#0f172a" />
          <circle cx="385" cy="206" r="3.4" fill="#0f172a" />
          <circle cx="253" cy="178" r="4" fill="#dc2626" />

          <text x="195" y="24" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold" textAnchor="middle">
            A
          </text>
          <text x="72" y="220" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">
            B
          </text>
          <text x="394" y="220" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">
            C
          </text>
          <text x="268" y="184" fill="#dc2626" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">
            M
          </text>

          <rect x="308" y="16" width="146" height="28" rx="6" fill="#fef2f2" stroke="#fecaca" strokeWidth="1.2" />
          <text x="381" y="35" fill="#dc2626" fontFamily={MATH_SERIF} fontSize="14" fontWeight="bold" textAnchor="middle">
            S = x + y = ?
          </text>
        </svg>
      );

    case 'ck1_d5_p3_q3':
      return (
        <svg viewBox="0 0 500 222" className={svgClass}>
          <defs>
            <marker id="ck1-d5-f-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#dc2626" />
            </marker>
            <marker id="ck1-d5-d-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#1d4ed8" />
            </marker>
            <pattern id="ck1-d5-floor" width="8" height="8" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
              <line x1="0" y1="0" x2="0" y2="8" stroke="#94a3b8" strokeWidth="1.2" />
            </pattern>
          </defs>

          <rect x="25" y="164" width="450" height="14" fill="url(#ck1-d5-floor)" />
          <line x1="25" y1="164" x2="475" y2="164" stroke="#0f172a" strokeWidth="2" />

          <rect x="68" y="114" width="70" height="50" rx="5" fill="#e0f2fe" stroke="#0369a1" strokeWidth="2" />
          <rect x="358" y="114" width="70" height="50" rx="5" fill="#f1f5f9" stroke="#64748b" strokeWidth="1.6" strokeDasharray="5 4" />

          <line x1="138" y1="139" x2="350" y2="139" stroke="#1d4ed8" strokeWidth="2" strokeDasharray="5 4" markerEnd="url(#ck1-d5-d-b)" />
          <line x1="138" y1="139" x2="253" y2="58" stroke="#dc2626" strokeWidth="2.8" markerEnd="url(#ck1-d5-f-r)" />
          <SvgVecLabel x={262} y={58} fill="#dc2626" sym="F" suffix="(150 N)" fontSize={15} />

          <path d="M 192 139 A 54 54 0 0 0 182.2 108" fill="none" stroke="#0f172a" strokeWidth="1.6" />
          <text x="206" y="127" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold">
            35°
          </text>

          <line x1="103" y1="194" x2="393" y2="194" stroke="#1d4ed8" strokeWidth="1.8" markerEnd="url(#ck1-d5-d-b)" />
          <line x1="103" y1="186" x2="103" y2="202" stroke="#1d4ed8" strokeWidth="1.5" />
          <text x="248" y="213" fill="#1d4ed8" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold" textAnchor="middle">
            Đoạn đường d = 12 m
          </text>

          <rect x="366" y="18" width="114" height="28" rx="6" fill="#fef2f2" stroke="#fecaca" strokeWidth="1.2" />
          <text x="423" y="37" fill="#dc2626" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold" textAnchor="middle">
            Công A = ?
          </text>
        </svg>
      );

    case 'ck1_d5_p4_q1':
      return (
        <svg viewBox="0 0 460 220" className={svgClass}>
          {/* Hình bình hành ABCD có tâm O (trung tính, không tô đáp án) */}
          <polygon points="88,176 322,176 376,48 142,48" fill="#eff6ff" stroke="#0f172a" strokeWidth="2" strokeLinejoin="round" />
          <line x1="88" y1="176" x2="376" y2="48" stroke="#64748b" strokeWidth="1.5" strokeDasharray="5 4" />
          <line x1="322" y1="176" x2="142" y2="48" stroke="#64748b" strokeWidth="1.5" strokeDasharray="5 4" />

          <circle cx="88" cy="176" r="3.2" fill="#0f172a" />
          <circle cx="322" cy="176" r="3.2" fill="#0f172a" />
          <circle cx="376" cy="48" r="3.2" fill="#0f172a" />
          <circle cx="142" cy="48" r="3.2" fill="#0f172a" />
          <circle cx="232" cy="112" r="3.8" fill="#dc2626" />

          <text x="72" y="190" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">
            A
          </text>
          <text x="330" y="192" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">
            B
          </text>
          <text x="386" y="45" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">
            C
          </text>
          <text x="128" y="44" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">
            D
          </text>
          <text x="232" y="97" fill="#dc2626" fontFamily={MATH_SERIF} fontSize="15.5" fontStyle="italic" fontWeight="bold" textAnchor="middle">
            O
          </text>
        </svg>
      );

    case 'ck1_d5_p4_q2':
      return (
        <svg viewBox="0 0 480 236" className={svgClass}>
          <defs>
            <marker id="ck1-d5-eq-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#1d4ed8" />
            </marker>
            <marker id="ck1-d5-eq-t" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#0f766e" />
            </marker>
            <marker id="ck1-d5-eq-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#dc2626" />
            </marker>
          </defs>

          {/* Vật tại O(242, 118) */}
          <rect x="216" y="96" width="52" height="44" rx="8" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="4 3" />
          <line x1="55" y1="118" x2="395" y2="118" stroke="#cbd5e1" strokeWidth="1.2" strokeDasharray="4 4" />

          {/* Ba lực tại O: F1 góc +35°, F2 góc -35° -> góc giữa = 70° */}
          <line x1="242" y1="118" x2="349" y2="43" stroke="#1d4ed8" strokeWidth="2.8" markerEnd="url(#ck1-d5-eq-b)" />
          <line x1="242" y1="118" x2="349" y2="193" stroke="#0f766e" strokeWidth="2.8" markerEnd="url(#ck1-d5-eq-t)" />
          <line x1="242" y1="118" x2="72" y2="118" stroke="#dc2626" strokeWidth="3" markerEnd="url(#ck1-d5-eq-r)" />

          {/* Cung góc 70° */}
          <path d="M 286.2 149 A 54 54 0 0 0 286.2 87" fill="none" stroke="#0f172a" strokeWidth="1.6" />
          <text x="303" y="123" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold">
            70°
          </text>

          <circle cx="242" cy="118" r="4" fill="#0f172a" />
          <text x="234" y="108" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15.5" fontStyle="italic" fontWeight="bold" textAnchor="end">
            O
          </text>

          <SvgVecLabel x={358} y={46} fill="#1d4ed8" sym="F" sub="1" suffix="(40 N)" anchor="start" fontSize={14.5} />
          <SvgVecLabel x={358} y={198} fill="#0f766e" sym="F" sub="2" suffix="(40 N)" anchor="start" fontSize={14.5} />

          <rect x="40" y="68" width="130" height="30" rx="6" fill="#fef2f2" stroke="#fecaca" strokeWidth="1.2" />
          <SvgF3NormLabel cx={105} y={89} fill="#dc2626" fontSize={13.5} />
          <text x="240" y="222" fill="#475569" fontFamily={MATH_SERIF} fontSize="13.5" fontStyle="italic" textAnchor="middle">
            Vật ở trạng thái đứng yên (cân bằng)
          </text>
        </svg>
      );

    case 'ck1_d5_p4_q3':
      return (
        <svg viewBox="0 0 460 265" className={svgClass}>
          <defs>
            <marker id="ck1-d5-oxy3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#0f172a" />
            </marker>
          </defs>

          {/* O(155, 198), scaleX = 44px, scaleY = 32px. A(2;5)->(243,38), B(-1;2)->(111,134), C(5;-1)->(375,230). M tổng quát tại x = -0.8 -> (120, 198) */}
          <line x1="48" y1="198" x2="430" y2="198" stroke="#0f172a" strokeWidth="1.7" markerEnd="url(#ck1-d5-oxy3)" />
          <line x1="155" y1="252" x2="155" y2="14" stroke="#0f172a" strokeWidth="1.7" markerEnd="url(#ck1-d5-oxy3)" />

          <text x="426" y="216" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold" textAnchor="end">
            x
          </text>
          <text x="142" y="24" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold" textAnchor="end">
            y
          </text>
          <text x="146" y="215" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14" fontStyle="italic" fontWeight="bold" textAnchor="end">
            O
          </text>

          <polygon points="243,38 111,134 375,230" fill="rgba(59,130,246,0.10)" stroke="#1e40af" strokeWidth="1.9" strokeLinejoin="round" />

          <g stroke="#94a3b8" strokeWidth="1.1" strokeDasharray="4 3">
            <line x1="243" y1="198" x2="243" y2="38" />
            <line x1="155" y1="38" x2="243" y2="38" />
            <line x1="111" y1="198" x2="111" y2="134" />
            <line x1="155" y1="134" x2="111" y2="134" />
            <line x1="375" y1="198" x2="375" y2="230" />
            <line x1="155" y1="230" x2="375" y2="230" />
          </g>

          <text x="243" y="215" fill="#334155" fontFamily={MATH_SERIF} fontSize="13" textAnchor="middle">2</text>
          <text x="375" y="189" fill="#334155" fontFamily={MATH_SERIF} fontSize="13" textAnchor="middle">5</text>
          <text x="163" y="138" fill="#334155" fontFamily={MATH_SERIF} fontSize="13">2</text>
          <text x="146" y="42" fill="#334155" fontFamily={MATH_SERIF} fontSize="13" textAnchor="end">5</text>
          <text x="146" y="234" fill="#334155" fontFamily={MATH_SERIF} fontSize="13" textAnchor="end">−1</text>

          <circle cx="243" cy="38" r="3.6" fill="#1d4ed8" />
          <circle cx="111" cy="134" r="3.6" fill="#1d4ed8" />
          <circle cx="375" cy="230" r="3.6" fill="#1d4ed8" />
          <circle cx="111" cy="198" r="4" fill="#dc2626" />

          <text x="252" y="39" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold">
            A(2; 5)
          </text>
          <text x="103" y="129" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold" textAnchor="end">
            B(−1; 2)
          </text>
          <text x="383" y="235" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold">
            C(5; −1)
          </text>
          <text x="98" y="220" fill="#dc2626" fontFamily={MATH_SERIF} fontSize="14" fontWeight="bold" textAnchor="middle">
            M(?; 0) ∈ Ox
          </text>
        </svg>
      );

    case 'ck1_d5_p4_q4':
      return (
        <svg viewBox="0 0 460 235" className={svgClass}>
          <defs>
            <marker id="ck1-d5-q4-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#1d4ed8" />
            </marker>
            <marker id="ck1-d5-q4-t" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#0f766e" />
            </marker>
          </defs>

          {/* A(88, 194), B(88, 56), C(364, 194), M(226, 125) */}
          <polygon points="88,194 88,56 364,194" fill="#eff6ff" stroke="#0f172a" strokeWidth="2" strokeLinejoin="round" />

          <polyline points="88,178 104,178 104,194" fill="none" stroke="#0f172a" strokeWidth="1.5" />

          <line x1="152" y1="84" x2="162" y2="96" stroke="#0f766e" strokeWidth="1.6" />
          <line x1="290" y1="153" x2="300" y2="165" stroke="#0f766e" strokeWidth="1.6" />

          <line x1="88" y1="194" x2="219" y2="128.5" stroke="#1d4ed8" strokeWidth="2.6" markerEnd="url(#ck1-d5-q4-b)" />
          <line x1="88" y1="56" x2="357" y2="190.5" stroke="#0f766e" strokeWidth="2.6" markerEnd="url(#ck1-d5-q4-t)" />

          <circle cx="88" cy="194" r="3.2" fill="#0f172a" />
          <circle cx="88" cy="56" r="3.2" fill="#0f172a" />
          <circle cx="364" cy="194" r="3.2" fill="#0f172a" />
          <circle cx="226" cy="125" r="3.8" fill="#dc2626" />

          <text x="74" y="206" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold" textAnchor="end">
            A
          </text>
          <text x="88" y="42" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold" textAnchor="middle">
            B
          </text>
          <text x="374" y="206" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">
            C
          </text>
          <text x="236" y="114" fill="#dc2626" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">
            M
          </text>

          <text x="74" y="130" fill="#1d4ed8" fontFamily={MATH_SERIF} fontSize="15" fontWeight="bold" textAnchor="end">
            AB = a
          </text>
          <text x="226" y="216" fill="#1d4ed8" fontFamily={MATH_SERIF} fontSize="15" fontWeight="bold" textAnchor="middle">
            AC = 2a
          </text>

          <rect x="308" y="22" width="136" height="30" rx="6" fill="#fef2f2" stroke="#fecaca" strokeWidth="1.2" />
          <SvgVecDotLabel cx={376} y={43} fill="#dc2626" v1="AM" v2="BC" fontSize={14} />
        </svg>
      );

    default:
      return null;
  }
}
