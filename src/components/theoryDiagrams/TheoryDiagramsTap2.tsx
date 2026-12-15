import React from 'react';
import { SvgMath } from '../svgMath';

const MATH_SERIF = '"Times New Roman", Times, "KaTeX_Main", Georgia, serif';
const MATH_BB = '"KaTeX_AMS", "Cambria Math", "Times New Roman", serif';
const SANS_UI = 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
const SVG_CLS = 'w-full max-w-xl mx-auto h-auto select-none rounded-lg bg-white border border-slate-300 shadow-xs';

// Tạo đường cong Hypebol chính xác (x = sgn * a * cosh(t), y = b * sinh(t))
function buildHyperbolaBranch(cx: number, cy: number, a: number, b: number, sign: 1 | -1): string {
  const pts: string[] = [];
  for (let i = -24; i <= 24; i++) {
    const t = (i / 24) * 1.45;
    const x = cx + sign * a * Math.cosh(t);
    const y = cy - b * Math.sinh(t);
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return pts.join(' ');
}

export const THEORY_TIKZ_TAP2: Record<string, string> = {
  theory_bai15_graph_h62: `% Hình 6.2: Đồ thị hàm số y = (1/2)x^2 (SGK Toán 10 Tập 2, trang 7)
\\begin{tikzpicture}[>=stealth, scale=0.85]
  \\draw[step=1, gray!25, very thin] (-3,-1) grid (3,4);
  \\draw[->, thick] (-3.3,0) -- (3.4,0) node[below] {$x$};
  \\draw[->, thick] (0,-1.1) -- (0,4.2) node[left] {$y$};
  \\draw[very thick, red, domain=-2.7:2.7, samples=60] plot (\\x, {0.5*\\x*\\x});
  \\foreach \\x/\\y in {-2/2, 0/0, 2/2} \\fill[blue] (\\x,\\y) circle (2pt);
  \\draw[dashed, gray] (-2,0) -- (-2,2) -- (2,2) -- (2,0);
  \\node[below left] at (0,0) {$O$};
  \\node[below] at (-2,0) {$-2$}; \\node[below] at (2,0) {$2$}; \\node[left] at (0,2) {$2$};
\\end{tikzpicture}`,

  theory_bai15_monotonic_h66: `% Hình 6.6: Đồ thị hàm số đồng biến, nghịch biến y = x^2 (SGK Toán 10 Tập 2, trang 8)
\\begin{tikzpicture}[>=stealth, scale=0.8]
  \\draw[->, thick] (-3.2,0) -- (3.4,0) node[below] {$x$};
  \\draw[->, thick] (0,-0.6) -- (0,5.2) node[left] {$y$};
  \\draw[very thick, red, domain=-2.2:2.2, samples=60] plot (\\x, {\\x*\\x});
  \\draw[dashed, gray] (-1.8,0) node[below] {$x_1$} -- (-1.8,3.24) -- (0,3.24);
  \\draw[dashed, gray] (-1,0) node[below] {$x_2$} -- (-1,1) -- (0,1);
  \\draw[dashed, gray] (1,0) node[below] {$x_3$} -- (1,1);
  \\draw[dashed, gray] (1.8,0) node[below] {$x_4$} -- (1.8,3.24);
  \\node[below left] at (0,0) {$O$};
\\end{tikzpicture}`,

  theory_bai16_parabola_h611: `% Hình 6.11: Đồ thị hàm số bậc hai y = ax^2 + bx + c với a > 0 và a < 0 (SGK Tập 2, trang 14)
\\begin{tikzpicture}[>=stealth, scale=0.75]
  % a) a > 0
  \\begin{scope}[shift={(0,0)}]
    \\draw[->, thick] (-1.2,0) -- (4.2,0) node[below] {$x$};
    \\draw[->, thick] (0,-1.8) -- (0,3.2) node[left] {$y$};
    \\draw[very thick, red, domain=-0.35:3.35, samples=50] plot (\\x, {(\\x-1.5)^2 - 1.2});
    \\draw[dashed, blue] (1.5,-1.6) -- (1.5,3.0) node[right] {$d$};
    \\draw[dashed, gray] (0,-1.2) node[left] {$-\\frac{\\Delta}{4a}$} -- (1.5,-1.2);
    \\fill[blue] (1.5,-1.2) circle (2pt) node[below right] {$I$};
    \\node[below] at (1.5,-2.1) {a) $a > 0$};
  \\end{scope}
  % b) a < 0
  \\begin{scope}[shift={(6.4,0)}]
    \\draw[->, thick] (-1.2,0) -- (4.2,0) node[below] {$x$};
    \\draw[->, thick] (0,-2.0) -- (0,3.0) node[left] {$y$};
    \\draw[very thick, red, domain=-0.35:3.35, samples=50] plot (\\x, {-(\\x-1.5)^2 + 1.6});
    \\draw[dashed, blue] (1.5,-1.8) -- (1.5,2.8) node[right] {$d$};
    \\draw[dashed, gray] (0,1.6) node[left] {$-\\frac{\\Delta}{4a}$} -- (1.5,1.6);
    \\fill[blue] (1.5,1.6) circle (2pt) node[above right] {$I$};
    \\node[below] at (1.5,-2.1) {b) $a < 0$};
  \\end{scope}
\\end{tikzpicture}`,

  theory_bai17_quadratic_sign_hd4: `% Bảng đồ thị HĐ4: Minh hoạ dấu tam thức bậc hai (SGK Toán 10 Tập 2, trang 20–21)
\\begin{tikzpicture}[>=stealth, scale=0.72]
  % Delta < 0
  \\draw[->, thick] (-1.6,0) -- (1.8,0) node[below] {$x$};
  \\draw[very thick, red, domain=-1.2:1.2] plot (\\x, {0.8*\\x*\\x + 0.6});
  \\node[above] at (0,1.9) {$\\Delta < 0$};
  % Delta = 0
  \\begin{scope}[shift={(4.4,0)}]
    \\draw[->, thick] (-1.6,0) -- (1.8,0) node[below] {$x$};
    \\draw[very thick, red, domain=-1.2:1.2] plot (\\x, {0.9*\\x*\\x});
    \\fill[blue] (0,0) circle (2pt) node[below] {$-\\frac{b}{2a}$};
    \\node[above] at (0,1.9) {$\\Delta = 0$};
  \\end{scope}
  % Delta > 0
  \\begin{scope}[shift={(8.8,0)}]
    \\draw[->, thick] (-1.6,0) -- (1.8,0) node[below] {$x$};
    \\draw[very thick, red, domain=-1.3:1.3] plot (\\x, {\\x*\\x - 0.8});
    \\fill[blue] (-0.89,0) circle (2pt) node[below left] {$x_1$};
    \\fill[blue] (0.89,0) circle (2pt) node[below right] {$x_2$};
    \\node[above] at (0,1.9) {$\\Delta > 0$};
  \\end{scope}
\\end{tikzpicture}`,

  theory_bai19_line_normal_h71: `% Hình 7.1b: Đường thẳng Delta và vectơ pháp tuyến n (SGK Toán 10 Tập 2, trang 31)
\\begin{tikzpicture}[>=stealth, scale=0.9]
  \\draw[->, thick] (-1.2,0) -- (4.2,0) node[below] {$x$};
  \\draw[->, thick] (0,-1.0) -- (0,3.2) node[left] {$y$};
  \\node[below left] at (0,0) {$O$};
  \\draw[very thick, red] (-0.8,-0.6) -- (3.8,2.2) node[right] {$\\Delta$};
  \\draw[dashed] (0.2,2.4) -- (2.2,-0.8);
  \\draw[->, very thick, cyan!80!blue] (1.35,0.56) -- (0.72,1.58) node[midway, right] {$\\vec{n}$};
\\end{tikzpicture}`,

  theory_bai19_line_dir_h72: `% Hình 7.2b: Đường thẳng Delta và vectơ chỉ phương u (SGK Toán 10 Tập 2, trang 32)
\\begin{tikzpicture}[>=stealth, scale=0.9]
  \\draw[->, thick] (-1.2,0) -- (4.2,0) node[below] {$x$};
  \\draw[->, thick] (0,-1.0) -- (0,3.2) node[left] {$y$};
  \\node[below left] at (0,0) {$O$};
  \\draw[very thick, red] (-0.9,0.5) -- (3.6,2.8) node[right] {$\\Delta$};
  \\draw[dashed] (-0.6,-0.3) -- (3.8,1.95);
  \\draw[->, very thick, cyan!80!blue] (1.6,0.82) -- (3.0,1.54) node[midway, below right] {$\\vec{u}$};
\\end{tikzpicture}`,

  theory_bai20_relative_pos: `% Ba vị trí tương đối của hai đường thẳng Delta1 và Delta2 (SGK Toán 10 Tập 2, trang 36)
\\begin{tikzpicture}[scale=0.8]
  % Cắt nhau
  \\draw[thick, red] (0,0) -- (2.6,2.0) node[right] {$\\Delta_1$};
  \\draw[thick, blue] (0.2,2.0) -- (2.4,0) node[right] {$\\Delta_2$};
  \\fill (1.3,1.0) circle (2pt) node[above=3pt] {$M$};
  % Song song
  \\begin{scope}[shift={(4.2,0)}]
    \\draw[thick, red] (0,0.4) -- (2.6,1.9) node[right] {$\\Delta_1$};
    \\draw[thick, blue] (0,-0.2) -- (2.6,1.3) node[right] {$\\Delta_2$};
  \\end{scope}
  % Trùng nhau
  \\begin{scope}[shift={(8.4,0)}]
    \\draw[very thick, purple] (0,0.2) -- (2.6,1.8) node[right] {$\\Delta_1 \\equiv \\Delta_2$};
  \\end{scope}
\\end{tikzpicture}`,

  theory_bai20_angle_h77: `% Hình 7.7: Góc phi giữa hai đường thẳng Delta1, Delta2 và hai VTPT n1, n2 (SGK Tập 2, trang 38)
\\begin{tikzpicture}[>=stealth, scale=0.85]
  % Trường hợp 1: (n1, n2) = phi
  \\draw[thick, red] (-1.5,-0.8) -- (2.4,1.2) node[right] {$\\Delta_1$};
  \\draw[thick, red] (-0.5,-1.5) -- (1.6,1.8) node[above] {$\\Delta_2$};
  \\draw[->, very thick, blue] (0.4,0.2) -- (-0.4,1.7) node[left] {$\\vec{n}_1$};
  \\draw[->, very thick, blue] (0.4,0.2) -- (-1.1,1.15) node[left] {$\\vec{n}_2$};
  \\node at (1.05,0.75) {$\\varphi$};
\\end{tikzpicture}`,

  theory_bai20_distance_h79: `% Hình 7.9: Khoảng cách từ điểm M(x0; y0) đến đường thẳng Delta (SGK Tập 2, trang 40)
\\begin{tikzpicture}[>=stealth, scale=0.9]
  \\draw[->, thick] (-0.8,0) -- (4.5,0) node[below] {$x$};
  \\draw[->, thick] (0,-0.8) -- (0,3.2) node[left] {$y$};
  \\draw[very thick, red] (0.4,2.8) -- (4.0,0.2) node[right] {$\\Delta$};
  \\coordinate (M) at (1.0,0.8);
  \\coordinate (H) at (1.92,1.7);
  \\draw[dashed, blue, thick] (M) -- (H);
  \\draw[->, very thick, cyan!80!blue] (2.6,1.2) -- (3.3,2.15) node[right] {$\\vec{n}$};
  \\fill[blue] (M) circle (2pt) node[below left] {$M(x_0; y_0)$};
  \\fill[red] (H) circle (2pt) node[above right] {$H$};
\\end{tikzpicture}`,

  theory_bai21_circle_h713: `% Hình 7.13: Đường tròn tâm I(a; b), bán kính R trong mặt phẳng Oxy (SGK Tập 2, trang 43)
\\begin{tikzpicture}[>=stealth, scale=0.9]
  \\draw[->, thick] (-0.6,0) -- (4.2,0) node[below] {$x$};
  \\draw[->, thick] (0,-0.6) -- (0,3.5) node[left] {$y$};
  \\node[below left] at (0,0) {$O$};
  \\draw[thick] (2.0,1.7) circle (1.15);
  \\draw[dashed, red] (2.0,1.7) -- (2.0,0) node[below] {$a$};
  \\draw[dashed, red] (2.0,1.7) -- (0,1.7) node[left] {$b$};
  \\draw[dashed, red] (2.0,1.7) -- (2.82,2.52) node[midway, below right] {$R$};
  \\fill[blue] (2.0,1.7) circle (2pt) node[above left] {$I$};
  \\fill[blue] (2.82,2.52) circle (2pt) node[above right] {$M(x; y)$};
\\end{tikzpicture}`,

  theory_bai21_tangent_h716: `% Hình 7.16: Tiếp tuyến Delta của đường tròn (C) tại tiếp điểm M (SGK Tập 2, trang 46)
\\begin{tikzpicture}[scale=1]
  \\draw[thick, red] (0,0) circle (1.35);
  \\coordinate (I) at (0,0);
  \\coordinate (M) at (36:1.35);
  \\draw[dashed] (I) -- (M);
  \\draw[thick, cyan!80!blue] ($(M)!-1.4cm!90:(I)$) -- ($(M)!1.6cm!90:(I)$) node[below right] {$\\Delta$};
  \\fill[blue] (I) circle (1.8pt) node[below] {$I$};
  \\fill[blue] (M) circle (1.8pt) node[above right] {$M$};
  \\node[red] at (0.6,-1.55) {$(C)$};
\\end{tikzpicture}`,

  theory_bai22_ellipse_h721: `% Hình 7.21: Elip (E): x^2/a^2 + y^2/b^2 = 1 với hai tiêu điểm F1, F2 (SGK Tập 2, trang 49)
\\begin{tikzpicture}[>=stealth, scale=0.85]
  \\draw[->, thick] (-3.6,0) -- (3.8,0) node[below] {$x$};
  \\draw[->, thick] (0,-2.3) -- (0,2.5) node[left] {$y$};
  \\draw[very thick, red] (0,0) ellipse (2.8 and 1.7);
  \\coordinate (F1) at (-2.22,0); \\coordinate (F2) at (2.22,0);
  \\coordinate (M) at (1.5,1.43);
  \\draw[thick, cyan!80!blue] (F1) -- (M) -- (F2);
  \\fill[blue] (F1) circle (2pt) node[below] {$F_1$};
  \\fill[blue] (F2) circle (2pt) node[below] {$F_2$};
  \\fill[blue] (M) circle (2pt) node[above right] {$M(x; y)$};
  \\node[below left] at (0,0) {$O$};
\\end{tikzpicture}`,

  theory_bai22_hyperbola_h726: `% Hình 7.26: Hypebol (H): x^2/a^2 - y^2/b^2 = 1 với hai tiêu điểm F1, F2 (SGK Tập 2, trang 51)
\\begin{tikzpicture}[>=stealth, scale=0.85]
  \\draw[->, thick] (-3.8,0) -- (4.0,0) node[below] {$x$};
  \\draw[->, thick] (0,-2.4) -- (0,2.6) node[left] {$y$};
  \\draw[very thick, red, domain=-1.3:1.3, samples=50] plot ({1.2*cosh(\\x)}, {1.1*sinh(\\x)});
  \\draw[very thick, red, domain=-1.3:1.3, samples=50] plot ({-1.2*cosh(\\x)}, {1.1*sinh(\\x)});
  \\coordinate (F1) at (-1.63,0); \\coordinate (F2) at (1.63,0);
  \\coordinate (M) at (1.85,1.29);
  \\draw[thick, cyan!80!blue] (F1) -- (M) -- (F2);
  \\fill[blue] (F1) circle (2pt) node[below] {$F_1$};
  \\fill[blue] (F2) circle (2pt) node[below] {$F_2$};
  \\fill[blue] (M) circle (2pt) node[right] {$M(x; y)$};
  \\node[below left] at (0,0) {$O$};
\\end{tikzpicture}`,

  theory_bai22_parabola_h727: `% Hình 7.27: Parabol (P): y^2 = 2px với tiêu điểm F và đường chuẩn Delta (SGK Tập 2, trang 52)
\\begin{tikzpicture}[>=stealth, scale=0.85]
  \\draw[->, thick] (-2.2,0) -- (3.8,0) node[below] {$x$};
  \\draw[->, thick] (0,-2.4) -- (0,2.6) node[left] {$y$};
  \\draw[very thick, red, domain=-2.2:2.2, samples=50] plot ({0.5*\\x*\\x}, {\\x});
  \\draw[thick, cyan!80!blue] (-0.8,-2.2) -- (-0.8,2.2) node[below left] {$\\Delta$};
  \\coordinate (F) at (0.8,0);
  \\coordinate (M) at (1.28,1.6);
  \\draw[thick, cyan!80!blue] (-0.8,1.6) -- (M) -- (F);
  \\fill[blue] (F) circle (2pt) node[below] {$F$};
  \\fill[blue] (-0.8,0) circle (2pt) node[below left] {$H$};
  \\fill[blue] (M) circle (2pt) node[right] {$M(x; y)$};
  \\node[below left] at (0,0) {$O$};
\\end{tikzpicture}`,

  theory_bai23_tree_h82: `% Hình 8.2: Sơ đồ hình cây chọn loại vé tàu SE7 (SGK Toán 10 Tập 2, trang 61)
\\begin{tikzpicture}[scale=0.85]
  \\node (root) at (0,0) {};
  \\node (ngoi) at (2.2,1.2) {ngồi};
  \\node (nam) at (2.2,-1.0) {nằm};
  \\draw[thick, cyan!80!blue] (0,0) -- (ngoi) (0,0) -- (nam);
  \\draw[thick, cyan!80!blue] (ngoi) -- (4.2,1.7) node[right] {cứng} (ngoi) -- (4.2,0.7) node[right] {mềm};
  \\node (k4) at (4.4,-0.3) {khoang 4}; \\node (k6) at (4.4,-1.7) {khoang 6};
  \\draw[thick, cyan!80!blue] (nam) -- (k4) (nam) -- (k6);
  \\draw[thick, cyan!80!blue] (k4) -- (6.5,0.1) node[right] {tầng 1} (k4) -- (6.5,-0.7) node[right] {tầng 2};
  \\draw[thick, cyan!80!blue] (k6) -- (6.5,-1.2) node[right] {tầng 1} (k6) -- (6.5,-1.7) node[right] {tầng 2} (k6) -- (6.5,-2.2) node[right] {tầng 3};
\\end{tikzpicture}`,

  theory_bai23_mult_h85: `% Hình 8.5: Sơ đồ Quy tắc nhân Hà Nội -> Huế -> TP. Đà Nẵng (SGK Tập 2, trang 62)
\\begin{tikzpicture}[>=stealth, scale=0.9]
  \\fill (0,0) circle (2.2pt) node[left] {Hà Nội};
  \\fill (3.6,0) circle (2.2pt) node[above=8pt] {Huế};
  \\fill (7.2,0) circle (2.2pt) node[right] {TP. Đà Nẵng};
  \\draw[->, thick, cyan!80!blue] (0,0) to[bend left=35] node[above] {máy bay} (3.6,0);
  \\draw[->, thick, teal] (0,0) -- node[above] {ô tô} (3.6,0);
  \\draw[->, thick, red] (0,0) to[bend right=35] node[below] {tàu hoả} (3.6,0);
  \\draw[->, thick, teal] (3.6,0) to[bend left=22] node[above] {ô tô} (7.2,0);
  \\draw[->, thick, red] (3.6,0) to[bend right=22] node[below] {tàu hoả} (7.2,0);
\\end{tikzpicture}`,

  theory_bai26_venn_p79: `% Biểu đồ Ven không gian mẫu Omega, biến cố E và biến cố đối (SGK Toán 10 Tập 2, trang 79)
\\begin{tikzpicture}[scale=1]
  \\filldraw[fill=orange!65, draw=black, thick] (0,0) rectangle (4.6,2.6);
  \\filldraw[fill=cyan!70, draw=black, thick] (2.9,1.3) ellipse (1.2 and 0.9);
  \\node[white, font=\\large\\bfseries] at (0.65,2.05) {$\\overline{E}$};
  \\node[white, font=\\large\\bfseries] at (2.9,1.3) {$E$};
  \\node[below] at (2.3,0) {$\\Omega$};
\\end{tikzpicture}`,

  theory_bai27_prob_tree_p84: `% Sơ đồ hình cây Ví dụ 2: Lấy 3 viên bi từ 3 hộp (SGK Toán 10 Tập 2, trang 84)
\\begin{tikzpicture}[scale=0.8]
  \\coordinate (R) at (4.5,3.2);
  \\foreach \\x/\\c in {1.5/red, 4.5/cyan, 7.5/amber} {
    \\draw[thick, cyan] (R) -- (\\x,2.1);
    \\fill[\\c] (\\x,2.1) circle (3pt);
  }
  \\draw[very thick, red] (R) -- (1.5,2.1) -- (0.75,1.0) -- (0.4,0);
  \\node[left] at (-0.2,2.1) {Hộp I};
  \\node[left] at (-0.2,1.0) {Hộp II};
  \\node[left] at (-0.2,0) {Hộp III};
\\end{tikzpicture}`,
};

export function renderTheoryDiagramTap2(type: string): React.ReactNode | null {
  switch (type) {
    case 'theory_bai15_graph_h62':
      return (
        <svg viewBox="0 0 460 255" className={SVG_CLS}>
          <defs>
            <marker id="t-h62-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#0f172a" />
            </marker>
          </defs>
          {/* Grid centered at O(230, 182), unit = 38px */}
          {[-3, -2, -1, 0, 1, 2, 3].map((gx) => (
            <line key={`vx${gx}`} x1={230 + gx * 38} y1="24" x2={230 + gx * 38} y2="216" stroke="#e2e8f0" strokeWidth="1" />
          ))}
          {[-1, 0, 1, 2, 3, 4].map((gy) => (
            <line key={`hy${gy}`} x1="108" y1={182 - gy * 38} x2="352" y2={182 - gy * 38} stroke="#e2e8f0" strokeWidth="1" />
          ))}

          {/* Axes */}
          <line x1="96" y1="182" x2="372" y2="182" stroke="#0f172a" strokeWidth="1.8" markerEnd="url(#t-h62-ax)" />
          <line x1="230" y1="222" x2="230" y2="20" stroke="#0f172a" strokeWidth="1.8" markerEnd="url(#t-h62-ax)" />
          <text x="366" y="199" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15.5" fontStyle="italic" fontWeight="bold">x</text>
          <text x="215" y="28" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15.5" fontStyle="italic" fontWeight="bold">y</text>

          {/* Dashed projections for (-2, 2) and (2, 2) */}
          <line x1="154" y1="106" x2="154" y2="182" stroke="#64748b" strokeWidth="1.4" strokeDasharray="4 3" />
          <line x1="306" y1="106" x2="306" y2="182" stroke="#64748b" strokeWidth="1.4" strokeDasharray="4 3" />
          <line x1="154" y1="106" x2="306" y2="106" stroke="#64748b" strokeWidth="1.4" strokeDasharray="4 3" />

          {/* Exact parabola y = 0.5 x^2 on [-2.6, 2.6] -> Y=3.38 (128.44px): Q ctrl y = 182+128.44 = 310.44 */}
          <path d="M 131.2 53.6 Q 230 310.4 328.8 53.6" fill="none" stroke="#dc2626" strokeWidth="2.6" />

          {/* Highlighted points (-2;2), (0;0), (2;2) */}
          <circle cx="154" cy="106" r="4.2" fill="#0284c7" stroke="#ffffff" strokeWidth="1.2" />
          <circle cx="230" cy="182" r="4.2" fill="#0284c7" stroke="#ffffff" strokeWidth="1.2" />
          <circle cx="306" cy="106" r="4.2" fill="#0284c7" stroke="#ffffff" strokeWidth="1.2" />

          <text x="148" y="96" textAnchor="end" fill="#0284c7" fontFamily={MATH_SERIF} fontSize="13.5" fontWeight="bold">(−2; 2)</text>
          <text x="313" y="96" fill="#0284c7" fontFamily={MATH_SERIF} fontSize="13.5" fontWeight="bold">(2; 2)</text>
          <SvgMath x={332} y={54} fill="#dc2626" fontFamily={MATH_SERIF} fontSize={15} fontWeight="bold" expr="y = (1/2)x^2" />

          {/* Axis ticks */}
          <text x="154" y="199" textAnchor="middle" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14">−2</text>
          <text x="192" y="199" textAnchor="middle" fill="#64748b" fontFamily={MATH_SERIF} fontSize="13">−1</text>
          <text x="219" y="199" textAnchor="end" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14" fontStyle="italic" fontWeight="bold">O</text>
          <text x="268" y="199" textAnchor="middle" fill="#64748b" fontFamily={MATH_SERIF} fontSize="13">1</text>
          <text x="306" y="199" textAnchor="middle" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14">2</text>
          <text x="220" y="148" textAnchor="end" fill="#64748b" fontFamily={MATH_SERIF} fontSize="13">1</text>
          <text x="220" y="111" textAnchor="end" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14">2</text>
          <text x="220" y="72" textAnchor="end" fill="#64748b" fontFamily={MATH_SERIF} fontSize="13">3</text>

          <SvgMath x={230} y={242} textAnchor="middle" fill="#ea580c" fontFamily={SANS_UI} fontSize={12} fontWeight="bold" expr="Hình 6.2 (SGK trang 7): Đồ thị hàm số y = (1/2)x^2 đi qua (−2; 2), (0; 0), (2; 2)" />
        </svg>
      );

    case 'theory_bai15_monotonic_h66':
      return (
        <svg viewBox="0 0 490 258" className={SVG_CLS}>
          <defs>
            <marker id="t-h66-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#0f172a" />
            </marker>
            <marker id="t-h66-dn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
              <path d="M 0 1.2 L 9.5 5 L 0 8.8 L 2.2 5 z" fill="#ea580c" />
            </marker>
            <marker id="t-h66-up" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
              <path d="M 0 1.2 L 9.5 5 L 0 8.8 L 2.2 5 z" fill="#059669" />
            </marker>
          </defs>
          {/* O(245, 192), sx=46, sy=30. Exact y=x^2 on [-2.25, 2.25]: Y=5.0625 -> dy=151.9px */}
          <line x1="65" y1="192" x2="432" y2="192" stroke="#0f172a" strokeWidth="1.8" markerEnd="url(#t-h66-ax)" />
          <line x1="245" y1="224" x2="245" y2="20" stroke="#0f172a" strokeWidth="1.8" markerEnd="url(#t-h66-ax)" />
          <text x="425" y="210" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15.5" fontStyle="italic" fontWeight="bold">x</text>
          <text x="230" y="28" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15.5" fontStyle="italic" fontWeight="bold">y</text>
          <text x="235" y="209" textAnchor="end" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14.5" fontStyle="italic" fontWeight="bold">O</text>

          {/* Dashed projections: x1=-1.8 (162.2, 94.8), x2=-1.0 (199, 162), x3=1.0 (291, 162), x4=1.8 (327.8, 94.8) */}
          <line x1="162.2" y1="94.8" x2="162.2" y2="192" stroke="#94a3b8" strokeWidth="1.3" strokeDasharray="4 3" />
          <line x1="199" y1="162" x2="199" y2="192" stroke="#94a3b8" strokeWidth="1.3" strokeDasharray="4 3" />
          <line x1="291" y1="162" x2="291" y2="192" stroke="#94a3b8" strokeWidth="1.3" strokeDasharray="4 3" />
          <line x1="327.8" y1="94.8" x2="327.8" y2="192" stroke="#94a3b8" strokeWidth="1.3" strokeDasharray="4 3" />
          <line x1="162.2" y1="94.8" x2="327.8" y2="94.8" stroke="#cbd5e1" strokeWidth="1.2" strokeDasharray="4 3" />
          <line x1="199" y1="162" x2="291" y2="162" stroke="#cbd5e1" strokeWidth="1.2" strokeDasharray="4 3" />

          {/* Exact parabola y = x^2 */}
          <path d="M 141.5 40.1 Q 245 343.9 348.5 40.1" fill="none" stroke="#dc2626" strokeWidth="2.6" />
          <SvgMath x={352} y={46} fill="#dc2626" fontFamily={MATH_SERIF} fontSize={15} fontWeight="bold" expr="y = x^2" />

          {/* Trend arrows: Down on left, Up on right */}
          <line x1="118" y1="68" x2="164" y2="152" stroke="#ea580c" strokeWidth="2.6" markerEnd="url(#t-h66-dn)" />
          <text x="88" y="88" textAnchor="middle" fill="#c2410c" fontFamily={SANS_UI} fontSize="11.5" fontWeight="bold">Đi xuống</text>
          <text x="88" y="104" textAnchor="middle" fill="#ea580c" fontFamily={SANS_UI} fontSize="10.5">(Nghịch biến)</text>

          <line x1="326" y1="152" x2="372" y2="68" stroke="#059669" strokeWidth="2.6" markerEnd="url(#t-h66-up)" />
          <text x="410" y="88" textAnchor="middle" fill="#047857" fontFamily={SANS_UI} fontSize="11.5" fontWeight="bold">Đi lên</text>
          <text x="410" y="104" textAnchor="middle" fill="#059669" fontFamily={SANS_UI} fontSize="10.5">(Đồng biến)</text>

          {/* Points & x labels */}
          {[
            { x: 162.2, y: 94.8, lbl: 'x_1', c: '#ea580c' },
            { x: 199, y: 162, lbl: 'x_2', c: '#ea580c' },
            { x: 291, y: 162, lbl: 'x_3', c: '#059669' },
            { x: 327.8, y: 94.8, lbl: 'x_4', c: '#059669' },
          ].map((p) => (
            <g key={p.lbl}>
              <circle cx={p.x} cy={p.y} r="3.8" fill={p.c} />
              <SvgMath x={p.x} y={209} textAnchor="middle" fill={p.c} fontFamily={MATH_SERIF} fontSize={14.5} fontStyle="italic" fontWeight="bold" expr={p.lbl} />
            </g>
          ))}

          <text x="245" y="244" textAnchor="middle" fill="#ea580c" fontFamily={SANS_UI} fontSize="11.5" fontWeight="bold">
            Hình 6.6 (SGK trang 8): Nghịch biến trên (−∞; 0) và Đồng biến trên (0; +∞)
          </text>
        </svg>
      );

    case 'theory_bai16_parabola_h611':
      return (
        <svg viewBox="0 0 560 272" className={SVG_CLS}>
          <defs>
            <marker id="t-h611-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#0f172a" />
            </marker>
          </defs>

          {/* PANEL A: a > 0 (SGK Hình 6.11a) */}
          <g transform="translate(0,0)">
            {/* O(68, 138), Vertex I(158, 198). Exact parabola y = k(x-158)^2 + 198 with k = -1/60:
                at dx=±105 -> dy=-183.75 (wait: let's set at dx=±96 -> y=44 -> dy=-154 -> ctrl y=198+154=352!
                Check x=68 (dx=-90): y = 198 - 154*(90/96)^2 = 198 - 135.35 = 62.65 = c!
                Check y=138 (Ox intercepts): dy=-60 -> (dx/96)^2 = 60/154 = 0.3896 -> dx = ±59.9 -> x1=98.1, x2=217.9! */}
            <line x1="18" y1="138" x2="262" y2="138" stroke="#0f172a" strokeWidth="1.6" markerEnd="url(#t-h611-ax)" />
            <line x1="68" y1="226" x2="68" y2="20" stroke="#0f172a" strokeWidth="1.6" markerEnd="url(#t-h611-ax)" />
            <text x="258" y="154" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14.5" fontStyle="italic" fontWeight="bold">x</text>
            <text x="56" y="28" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14.5" fontStyle="italic" fontWeight="bold">y</text>
            <text x="58" y="154" textAnchor="end" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="13.5" fontStyle="italic">O</text>

            {/* Symmetry axis d */}
            <line x1="158" y1="24" x2="158" y2="220" stroke="#0284c7" strokeWidth="1.6" strokeDasharray="5 4" />
            <text x="164" y="36" fill="#0284c7" fontFamily={MATH_SERIF} fontSize="14" fontStyle="italic" fontWeight="bold">d</text>

            {/* Dashed horizontal from I to Oy */}
            <line x1="68" y1="198" x2="158" y2="198" stroke="#64748b" strokeWidth="1.3" strokeDasharray="4 3" />

            {/* Exact parabola */}
            <path d="M 62 44 Q 158 352 254 44" fill="none" stroke="#dc2626" strokeWidth="2.5" />

            {/* Key dots */}
            <circle cx="158" cy="198" r="3.8" fill="#0284c7" />
            <circle cx="98.1" cy="138" r="3" fill="#dc2626" />
            <circle cx="217.9" cy="138" r="3" fill="#dc2626" />
            <circle cx="68" cy="62.7" r="3" fill="#dc2626" />

            {/* Labels matching SGK Hình 6.11a */}
            <text x="166" y="210" fill="#0284c7" fontFamily={MATH_SERIF} fontSize="14.5" fontStyle="italic" fontWeight="bold">I</text>
            <text x="61" y="68" textAnchor="end" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="13.5" fontStyle="italic">c</text>
            <SvgMath x={93} y={153} textAnchor="end" fill="#0f172a" fontFamily={MATH_SERIF} fontSize={13} fontStyle="italic" fontWeight="normal" expr="x_1" />
            <SvgMath x={223} y={153} fill="#0f172a" fontFamily={MATH_SERIF} fontSize={13} fontStyle="italic" fontWeight="normal" expr="x_2" />
            <text x="162" y="128" fill="#0284c7" fontFamily={MATH_SERIF} fontSize="12.5" fontWeight="bold">−b/2a</text>
            <text x="63" y="202" textAnchor="end" fill="#0284c7" fontFamily={MATH_SERIF} fontSize="12.5" fontWeight="bold">−Δ/4a</text>
            <text x="140" y="246" textAnchor="middle" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold">a) a &gt; 0</text>
          </g>

          <line x1="280" y1="18" x2="280" y2="246" stroke="#cbd5e1" strokeWidth="1.2" strokeDasharray="4 4" />

          {/* PANEL B: a < 0 (SGK Hình 6.11b) */}
          <g transform="translate(284,0)">
            {/* O(68, 128), Vertex I(158, 60). Exact downward parabola: at dx=±96 -> y=214 (dy=+154 -> ctrl y=60-154=-94)
                Check x=68 (dx=-90): y = 60 + 154*(90/96)^2 = 195.35 = c!
                Check y=128 (Ox): dy=68 -> dx = 96*sqrt(68/154) = 63.8 -> x1=94.2, x2=221.8! */}
            <line x1="18" y1="128" x2="262" y2="128" stroke="#0f172a" strokeWidth="1.6" markerEnd="url(#t-h611-ax)" />
            <line x1="68" y1="226" x2="68" y2="20" stroke="#0f172a" strokeWidth="1.6" markerEnd="url(#t-h611-ax)" />
            <text x="258" y="144" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14.5" fontStyle="italic" fontWeight="bold">x</text>
            <text x="56" y="28" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14.5" fontStyle="italic" fontWeight="bold">y</text>
            <text x="58" y="144" textAnchor="end" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="13.5" fontStyle="italic">O</text>

            {/* Symmetry axis d */}
            <line x1="158" y1="24" x2="158" y2="220" stroke="#0284c7" strokeWidth="1.6" strokeDasharray="5 4" />
            <text x="164" y="36" fill="#0284c7" fontFamily={MATH_SERIF} fontSize="14" fontStyle="italic" fontWeight="bold">d</text>

            {/* Dashed horizontal from I to Oy */}
            <line x1="68" y1="60" x2="158" y2="60" stroke="#64748b" strokeWidth="1.3" strokeDasharray="4 3" />

            {/* Exact downward parabola */}
            <path d="M 62 214 Q 158 -94 254 214" fill="none" stroke="#dc2626" strokeWidth="2.5" />

            <circle cx="158" cy="60" r="3.8" fill="#0284c7" />
            <circle cx="94.2" cy="128" r="3" fill="#dc2626" />
            <circle cx="221.8" cy="128" r="3" fill="#dc2626" />
            <circle cx="68" cy="195.4" r="3" fill="#dc2626" />

            <text x="166" y="54" fill="#0284c7" fontFamily={MATH_SERIF} fontSize="14.5" fontStyle="italic" fontWeight="bold">I</text>
            <text x="61" y="200" textAnchor="end" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="13.5" fontStyle="italic">c</text>
            <SvgMath x={89} y={121} textAnchor="end" fill="#0f172a" fontFamily={MATH_SERIF} fontSize={13} fontStyle="italic" fontWeight="normal" expr="x_1" />
            <SvgMath x={226} y={121} fill="#0f172a" fontFamily={MATH_SERIF} fontSize={13} fontStyle="italic" fontWeight="normal" expr="x_2" />
            <text x="162" y="144" fill="#0284c7" fontFamily={MATH_SERIF} fontSize="12.5" fontWeight="bold">−b/2a</text>
            <text x="63" y="64" textAnchor="end" fill="#0284c7" fontFamily={MATH_SERIF} fontSize="12.5" fontWeight="bold">−Δ/4a</text>
            <text x="140" y="246" textAnchor="middle" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold">b) a &lt; 0</text>
          </g>

          <SvgMath x={280} y={266} textAnchor="middle" fill="#ea580c" fontFamily={SANS_UI} fontSize={11.5} fontWeight="bold" expr="Hình 6.11 (SGK trang 14): Đồ thị parabol y = ax^2 + bx + c với a > 0 và a < 0" />
        </svg>
      );

    case 'theory_bai17_quadratic_sign_hd4':
      return (
        <svg viewBox="0 0 560 242" className={SVG_CLS}>
          <defs>
            <marker id="t-hd4-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#0f172a" />
            </marker>
          </defs>
          {/* Header */}
          <SvgMath x={280} y={22} textAnchor="middle" fill="#0f172a" fontFamily={SANS_UI} fontSize={12.5} fontWeight="bold" expr="Minh hoạ đồ thị & dấu của tam thức f(x) = ax^2 + bx + c (trường hợp a > 0 — Bảng HĐ4, SGK trang 20–21)" />

          {/* Case 1: Δ < 0 */}
          <g transform="translate(12,34)">
            <rect x="0" y="0" width="172" height="194" rx="8" fill="#f8fafc" stroke="#e2e8f0" />
            <text x="86" y="22" textAnchor="middle" fill="#0284c7" fontFamily={MATH_SERIF} fontSize="15" fontWeight="bold">Δ &lt; 0</text>
            <line x1="14" y1="126" x2="158" y2="126" stroke="#0f172a" strokeWidth="1.6" markerEnd="url(#t-hd4-ax)" />
            <text x="155" y="140" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="13" fontStyle="italic">x</text>
            {/* Parabola completely above Ox: vertex (86, 102), ends (34, 42) & (138, 42) -> ctrl y=102+60=162 */}
            <path d="M 34 42 Q 86 162 138 42" fill="none" stroke="#dc2626" strokeWidth="2.4" />
            {/* Sign indicators */}
            <text x="86" y="84" textAnchor="middle" fill="#059669" fontFamily={SANS_UI} fontSize="16" fontWeight="bold">+</text>
            <text x="48" y="114" textAnchor="middle" fill="#059669" fontFamily={SANS_UI} fontSize="14" fontWeight="bold">+</text>
            <text x="124" y="114" textAnchor="middle" fill="#059669" fontFamily={SANS_UI} fontSize="14" fontWeight="bold">+</text>
            <text x="86" y="162" textAnchor="middle" fill="#047857" fontFamily={SANS_UI} fontSize="11.5" fontWeight="bold">f(x) cùng dấu a</text>
            <text x="86" y="180" textAnchor="middle" fill="#475569" fontFamily={MATH_BB} fontSize="12.5">∀x ∈ ℝ</text>
          </g>

          {/* Case 2: Δ = 0 */}
          <g transform="translate(194,34)">
            <rect x="0" y="0" width="172" height="194" rx="8" fill="#f8fafc" stroke="#e2e8f0" />
            <text x="86" y="22" textAnchor="middle" fill="#0284c7" fontFamily={MATH_SERIF} fontSize="15" fontWeight="bold">Δ = 0</text>
            <line x1="14" y1="126" x2="158" y2="126" stroke="#0f172a" strokeWidth="1.6" markerEnd="url(#t-hd4-ax)" />
            <text x="155" y="140" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="13" fontStyle="italic">x</text>
            {/* Tangent at (86, 126): ends (32, 42) & (140, 42) -> ctrl y=126+84=210 */}
            <path d="M 32 42 Q 86 210 140 42" fill="none" stroke="#dc2626" strokeWidth="2.4" />
            <circle cx="86" cy="126" r="3.6" fill="#0284c7" />
            <text x="86" y="145" textAnchor="middle" fill="#0284c7" fontFamily={MATH_SERIF} fontSize="12.5" fontWeight="bold">−b/2a</text>
            <text x="42" y="114" textAnchor="middle" fill="#059669" fontFamily={SANS_UI} fontSize="14" fontWeight="bold">+</text>
            <text x="130" y="114" textAnchor="middle" fill="#059669" fontFamily={SANS_UI} fontSize="14" fontWeight="bold">+</text>
            <text x="86" y="164" textAnchor="middle" fill="#047857" fontFamily={SANS_UI} fontSize="11.5" fontWeight="bold">f(x) cùng dấu a</text>
            <text x="86" y="182" textAnchor="middle" fill="#475569" fontFamily={MATH_SERIF} fontSize="12.5">∀x ≠ −b/(2a)</text>
          </g>

          {/* Case 3: Δ > 0 */}
          <g transform="translate(376,34)">
            <rect x="0" y="0" width="172" height="194" rx="8" fill="#f8fafc" stroke="#e2e8f0" />
            <text x="86" y="22" textAnchor="middle" fill="#0284c7" fontFamily={MATH_SERIF} fontSize="15" fontWeight="bold">Δ &gt; 0</text>
            <line x1="14" y1="112" x2="158" y2="112" stroke="#0f172a" strokeWidth="1.6" markerEnd="url(#t-hd4-ax)" />
            <text x="155" y="126" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="13" fontStyle="italic">x</text>
            {/* Vertex (86, 148), ends (26, 40) & (146, 40) -> dy=-108 -> ctrl y=148+108=256.
                Ox at y=112 -> dy=-36 -> dx = 60*sqrt(36/108) = 34.6 -> x1=51.4, x2=120.6 */}
            <path d="M 26 40 Q 86 256 146 40" fill="none" stroke="#dc2626" strokeWidth="2.4" />
            <circle cx="51.4" cy="112" r="3.6" fill="#0284c7" />
            <circle cx="120.6" cy="112" r="3.6" fill="#0284c7" />
            <SvgMath x={45} y={129} textAnchor="end" fill="#0284c7" fontFamily={MATH_SERIF} fontSize={13} fontStyle="italic" fontWeight="bold" expr="x_1" />
            <SvgMath x={126} y={129} fill="#0284c7" fontFamily={MATH_SERIF} fontSize={13} fontStyle="italic" fontWeight="bold" expr="x_2" />
            {/* Signs */}
            <text x="27" y="102" textAnchor="middle" fill="#059669" fontFamily={SANS_UI} fontSize="14" fontWeight="bold">+</text>
            <text x="86" y="136" textAnchor="middle" fill="#dc2626" fontFamily={SANS_UI} fontSize="18" fontWeight="bold">−</text>
            <text x="145" y="102" textAnchor="middle" fill="#059669" fontFamily={SANS_UI} fontSize="14" fontWeight="bold">+</text>
            <text x="86" y="164" textAnchor="middle" fill="#dc2626" fontFamily={SANS_UI} fontSize="11.5" fontWeight="bold">&quot;Trong trái, ngoài cùng&quot;</text>
            <text x="86" y="182" textAnchor="middle" fill="#475569" fontFamily={SANS_UI} fontSize="10.5">(Với a &lt; 0: đảo ngược bề lõm)</text>
          </g>
        </svg>
      );

    case 'theory_bai19_line_normal_h71':
      return (
        <svg viewBox="0 0 430 245" className={SVG_CLS}>
          <defs>
            <marker id="t-h71-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#0f172a" />
            </marker>
            <marker id="t-h71-bl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
              <path d="M 0 1.2 L 9.5 5 L 0 8.8 L 2.2 5 z" fill="#0284c7" />
            </marker>
          </defs>
          {/* Exact replica of Hình 7.1b SGK trang 31:
              Axes O(130, 165). Red line Δ from (86, 195) to (346, 65) -> direction (2, -1) -> unit (0.8944, -0.4472).
              Perpendicular dashed line through P(220, 128): normal direction (-1, -2) -> unit (-0.4472, -0.8944). */}
          <line x1="48" y1="165" x2="386" y2="165" stroke="#0f172a" strokeWidth="1.7" markerEnd="url(#t-h71-ax)" />
          <line x1="130" y1="215" x2="130" y2="22" stroke="#0f172a" strokeWidth="1.7" markerEnd="url(#t-h71-ax)" />
          <text x="380" y="183" fill="#0284c7" fontFamily={MATH_SERIF} fontSize="15.5" fontStyle="italic" fontWeight="bold">x</text>
          <text x="112" y="30" fill="#0284c7" fontFamily={MATH_SERIF} fontSize="15.5" fontStyle="italic" fontWeight="bold">y</text>
          <text x="114" y="182" textAnchor="end" fill="#0284c7" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold">O</text>

          {/* Line Δ (red): y - 128 = -0.5*(x - 220) -> at x=80: y=198; at x=350: y=63 */}
          <line x1="80" y1="198" x2="350" y2="63" stroke="#dc2626" strokeWidth="2.5" />
          <text x="352" y="88" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontWeight="bold">Δ</text>

          {/* Dashed perpendicular line through P(220, 128) with slope +2: from (172, 32) to (260, 208) */}
          <line x1="172" y1="32" x2="260" y2="208" stroke="#0f172a" strokeWidth="1.4" strokeDasharray="5 4" />

          {/* Exact right-angle square at P(220, 128):
              u_line = (0.8944, -0.4472)*12 = (10.7, -5.4); u_norm = (-0.4472, -0.8944)*12 = (-5.4, -10.7) */}
          <polyline
            points="230.7,122.6 225.3,111.9 214.6,117.3"
            fill="none"
            stroke="#0f172a"
            strokeWidth="1.4"
          />

          {/* Normal vector n (sky blue) along dashed line pointing up-left */}
          <line x1="212" y1="112" x2="184" y2="56" stroke="#0284c7" strokeWidth="3" markerEnd="url(#t-h71-bl)" />
          <SvgMath x={206} y={78} fill="#0284c7" fontFamily={MATH_SERIF} fontSize={17} fontStyle="italic" fontWeight="bold" expr="\vec{n}" />

          <SvgMath x={215} y={234} textAnchor="middle" fill="#ea580c" fontFamily={SANS_UI} fontSize={12} fontWeight="bold" expr="Hình 7.1b (SGK trang 31): Vectơ pháp tuyến \vec{n} có giá vuông góc với đường thẳng Δ" />
        </svg>
      );

    case 'theory_bai19_line_dir_h72':
      return (
        <svg viewBox="0 0 430 245" className={SVG_CLS}>
          <defs>
            <marker id="t-h72-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#0f172a" />
            </marker>
            <marker id="t-h72-bl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
              <path d="M 0 1.2 L 9.5 5 L 0 8.8 L 2.2 5 z" fill="#0284c7" />
            </marker>
          </defs>
          {/* Exact replica of Hình 7.2b SGK trang 32:
              Axes O(130, 175). Red line Δ from (72, 138) to (335, 36) [slope = -102/263 ≈ -0.388].
              Parallel dashed line through (130, 175): from (95, 188.6) to (368, 82.7). */}
          <line x1="48" y1="175" x2="386" y2="175" stroke="#0f172a" strokeWidth="1.7" markerEnd="url(#t-h72-ax)" />
          <line x1="130" y1="215" x2="130" y2="22" stroke="#0f172a" strokeWidth="1.7" markerEnd="url(#t-h72-ax)" />
          <text x="380" y="193" fill="#0284c7" fontFamily={MATH_SERIF} fontSize="15.5" fontStyle="italic" fontWeight="bold">x</text>
          <text x="112" y="30" fill="#0284c7" fontFamily={MATH_SERIF} fontSize="15.5" fontStyle="italic" fontWeight="bold">y</text>
          <text x="115" y="192" textAnchor="end" fill="#0284c7" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold">O</text>

          {/* Red line Δ */}
          <line x1="72" y1="138" x2="335" y2="36" stroke="#dc2626" strokeWidth="2.5" />
          <text x="330" y="64" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontWeight="bold">Δ</text>

          {/* Dashed parallel line through O(130, 175) */}
          <line x1="92" y1="189.7" x2="368" y2="82.7" stroke="#0f172a" strokeWidth="1.4" strokeDasharray="5 4" />

          {/* Direction vector u (sky blue) along dashed line */}
          <line x1="215" y1="142" x2="310" y2="105.2" stroke="#0284c7" strokeWidth="3.2" markerEnd="url(#t-h72-bl)" />
          <SvgMath x={275} y={142} fill="#0284c7" fontFamily={MATH_SERIF} fontSize={17} fontStyle="italic" fontWeight="bold" expr="\vec{u}" />

          <SvgMath x={215} y={234} textAnchor="middle" fill="#ea580c" fontFamily={SANS_UI} fontSize={12} fontWeight="bold" expr="Hình 7.2b (SGK trang 32): Vectơ chỉ phương \vec{u} có giá song song hoặc trùng với Δ" />
        </svg>
      );

    case 'theory_bai20_relative_pos':
      return (
        <svg viewBox="0 0 550 185" className={SVG_CLS}>
          {/* 1. Cắt nhau */}
          <g transform="translate(10,12)">
            <rect x="0" y="0" width="168" height="160" rx="8" fill="#f8fafc" stroke="#e2e8f0" />
            <line x1="24" y1="108" x2="144" y2="28" stroke="#dc2626" strokeWidth="2.4" />
            <line x1="28" y1="30" x2="142" y2="108" stroke="#0284c7" strokeWidth="2.4" />
            <circle cx="84.5" cy="68.5" r="4.2" fill="#0f172a" />
            <SvgMath x={84.5} y={54} textAnchor="middle" fill="#0f172a" fontFamily={MATH_SERIF} fontSize={14.5} fontStyle="italic" fontWeight="bold" expr="M(x_0; y_0)" />
            <SvgMath x={144} y={24} fill="#dc2626" fontFamily={MATH_SERIF} fontSize={13.5} fontWeight="bold" expr="Δ_1" />
            <SvgMath x={142} y={119} fill="#0284c7" fontFamily={MATH_SERIF} fontSize={13.5} fontWeight="bold" expr="Δ_2" />
            <text x="84" y="135" textAnchor="middle" fill="#0f172a" fontFamily={SANS_UI} fontSize="12" fontWeight="bold">1. Cắt nhau tại M</text>
            <text x="84" y="151" textAnchor="middle" fill="#475569" fontFamily={SANS_UI} fontSize="10.5">Hệ (*) có nghiệm duy nhất</text>
          </g>

          {/* 2. Song song */}
          <g transform="translate(191,12)">
            <rect x="0" y="0" width="168" height="160" rx="8" fill="#f8fafc" stroke="#e2e8f0" />
            <line x1="22" y1="88" x2="146" y2="28" stroke="#dc2626" strokeWidth="2.4" />
            <line x1="22" y1="116" x2="146" y2="56" stroke="#0284c7" strokeWidth="2.4" />
            <SvgMath x={146} y={24} fill="#dc2626" fontFamily={MATH_SERIF} fontSize={13.5} fontWeight="bold" expr="Δ_1" />
            <SvgMath x={146} y={54} fill="#0284c7" fontFamily={MATH_SERIF} fontSize={13.5} fontWeight="bold" expr="Δ_2" />
            <SvgMath x={84} y={135} textAnchor="middle" fill="#0f172a" fontFamily={SANS_UI} fontSize={12} fontWeight="bold" expr="2. Song song (Δ_1 ∥ Δ_2)" />
            <text x="84" y="151" textAnchor="middle" fill="#475569" fontFamily={SANS_UI} fontSize="10.5">Hệ (*) vô nghiệm</text>
          </g>

          {/* 3. Trùng nhau */}
          <g transform="translate(372,12)">
            <rect x="0" y="0" width="168" height="160" rx="8" fill="#f8fafc" stroke="#e2e8f0" />
            <line x1="22" y1="102" x2="146" y2="42" stroke="#dc2626" strokeWidth="4.5" opacity="0.45" />
            <line x1="22" y1="102" x2="146" y2="42" stroke="#0284c7" strokeWidth="2" strokeDasharray="6 4" />
            <SvgMath x={84} y={56} textAnchor="middle" fill="#7c3aed" fontFamily={MATH_SERIF} fontSize={14.5} fontWeight="bold" expr="Δ_1 ≡ Δ_2" />
            <text x="84" y="135" textAnchor="middle" fill="#0f172a" fontFamily={SANS_UI} fontSize="12" fontWeight="bold">3. Trùng nhau</text>
            <text x="84" y="151" textAnchor="middle" fill="#475569" fontFamily={SANS_UI} fontSize="10.5">Hệ (*) có vô số nghiệm</text>
          </g>
        </svg>
      );

    case 'theory_bai20_angle_h77':
      return (
        <svg viewBox="0 0 540 232" className={SVG_CLS}>
          <defs>
            <marker id="t-h77-bl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
              <path d="M 0 1.2 L 9.5 5 L 0 8.8 L 2.2 5 z" fill="#0284c7" />
            </marker>
          </defs>
          {/* Left case (Hình 7.7 left): (n1, n2) = φ (acute) */}
          <g transform="translate(0,0)">
            {/* Intersect at P(140, 128).
                Δ1: angle -22° (cos=0.927, sin=-0.375) from (34, 171) to (246, 85)
                Δ2: angle -60° (cos=0.5, sin=-0.866) from (88, 218) to (198, 28)
                Acute angle φ between Δ1 and Δ2 = 38° */}
            <line x1="34" y1="171" x2="246" y2="85" stroke="#dc2626" strokeWidth="2.3" />
            <line x1="88" y1="218" x2="198" y2="28" stroke="#dc2626" strokeWidth="2.3" />
            <SvgMath x={242} y={102} fill="#dc2626" fontFamily={MATH_SERIF} fontSize={14.5} fontWeight="bold" expr="Δ_1" />
            <SvgMath x={202} y={38} fill="#dc2626" fontFamily={MATH_SERIF} fontSize={14.5} fontWeight="bold" expr="Δ_2" />

            {/* Acute angle arc φ at P(140, 128) */}
            <path d="M 173.4 114.5 A 36 36 0 0 0 158 96.8" fill="none" stroke="#0f172a" strokeWidth="1.6" />
            <text x="176" y="102" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15.5" fontStyle="italic" fontWeight="bold">φ</text>

            {/* Normal n1 ⊥ Δ1: angle -112° (cos=-0.375, sin=-0.927), len 78 -> (110.8, 55.7) */}
            <line x1="140" y1="128" x2="110.8" y2="55.7" stroke="#0284c7" strokeWidth="2.6" markerEnd="url(#t-h77-bl)" />
            <SvgMath x={115} y={48} fill="#0284c7" fontFamily={MATH_SERIF} fontSize={15} fontStyle="italic" fontWeight="bold" expr="\vec{n}_1" />

            {/* Normal n2 ⊥ Δ2: angle -150° (cos=-0.866, sin=-0.5), len 78 -> (72.5, 89) */}
            <line x1="140" y1="128" x2="72.5" y2="89" stroke="#0284c7" strokeWidth="2.6" markerEnd="url(#t-h77-bl)" />
            <SvgMath x={58} y={88} fill="#0284c7" fontFamily={MATH_SERIF} fontSize={15} fontStyle="italic" fontWeight="bold" expr="\vec{n}_2" />

            {/* Angle arc between n1 & n2 (= φ) */}
            <path d="M 126.9 95.5 A 35 35 0 0 0 109.7 110.5" fill="none" stroke="#0284c7" strokeWidth="1.6" />
            <text x="108" y="96" textAnchor="end" fill="#0284c7" fontFamily={MATH_SERIF} fontSize="14" fontStyle="italic" fontWeight="bold">φ</text>

            <SvgMath x={135} y={214} textAnchor="middle" fill="#0f172a" fontFamily={SANS_UI} fontSize={11.5} fontWeight="bold" expr="(\vec{n}_1, \vec{n}_2) = φ (nhọn)" />
          </g>

          <line x1="270" y1="18" x2="270" y2="215" stroke="#cbd5e1" strokeWidth="1.2" strokeDasharray="4 4" />

          {/* Right case (Hình 7.7 right): (n1, n2) = 180° - φ (obtuse) */}
          <g transform="translate(274,0)">
            <line x1="28" y1="168" x2="244" y2="82" stroke="#dc2626" strokeWidth="2.3" />
            <line x1="82" y1="215" x2="192" y2="25" stroke="#dc2626" strokeWidth="2.3" />
            <SvgMath x={238} y={100} fill="#dc2626" fontFamily={MATH_SERIF} fontSize={14.5} fontWeight="bold" expr="Δ_1" />
            <SvgMath x={196} y={36} fill="#dc2626" fontFamily={MATH_SERIF} fontSize={14.5} fontWeight="bold" expr="Δ_2" />

            {/* Acute angle arc φ */}
            <path d="M 167.4 111.5 A 36 36 0 0 0 152 93.8" fill="none" stroke="#0f172a" strokeWidth="1.6" />
            <text x="170" y="99" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15.5" fontStyle="italic" fontWeight="bold">φ</text>

            {/* Normal n1 up-left (-112°), Normal n2 down-right (+30°: cos=0.866, sin=0.5) */}
            <line x1="134" y1="125" x2="104.8" y2="52.7" stroke="#0284c7" strokeWidth="2.6" markerEnd="url(#t-h77-bl)" />
            <SvgMath x={108} y={46} fill="#0284c7" fontFamily={MATH_SERIF} fontSize={15} fontStyle="italic" fontWeight="bold" expr="\vec{n}_1" />

            <line x1="134" y1="125" x2="201.5" y2="164" stroke="#0284c7" strokeWidth="2.6" markerEnd="url(#t-h77-bl)" />
            <SvgMath x={208} y={172} fill="#0284c7" fontFamily={MATH_SERIF} fontSize={15} fontStyle="italic" fontWeight="bold" expr="\vec{n}_2" />

            {/* Obtuse arc between n1 and n2 */}
            <path d="M 123.5 99 A 28 28 0 0 1 158.2 139" fill="none" stroke="#0284c7" strokeWidth="1.5" strokeDasharray="3 2" />

            <SvgMath x={135} y={214} textAnchor="middle" fill="#0f172a" fontFamily={SANS_UI} fontSize={11.5} fontWeight="bold" expr="(\vec{n}_1, \vec{n}_2) = 180° − φ (tù)" />
          </g>

          <SvgMath x={270} y={229} textAnchor="middle" fill="#ea580c" fontFamily={SANS_UI} fontSize={11.5} fontWeight="bold" expr="Hình 7.7 (SGK trang 38): Cả hai trường hợp đều cho cos φ = |cos(\vec{n}_1, \vec{n}_2)|" />
        </svg>
      );

    case 'theory_bai20_distance_h79':
      return (
        <svg viewBox="0 0 460 245" className={SVG_CLS}>
          <defs>
            <marker id="t-h79-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#0f172a" />
            </marker>
            <marker id="t-h79-bl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
              <path d="M 0 1.2 L 9.5 5 L 0 8.8 L 2.2 5 z" fill="#0284c7" />
            </marker>
          </defs>
          {/* Exact replica of Hình 7.9 SGK trang 40:
              O(85, 195). Line Δ: slope +0.65 -> passes (145, 42) to (385, 198).
              Let's use exact orthogonal vectors: u_line = (0.838, 0.545), u_norm = (0.545, -0.838).
              H(245, 107). M = H - 85*u_norm = (245 - 46.3, 107 + 71.2) = (198.7, 178.2) — wait, in Hình 7.9 M is below-left of Δ! */}
          <line x1="42" y1="195" x2="418" y2="195" stroke="#0f172a" strokeWidth="1.7" markerEnd="url(#t-h79-ax)" />
          <line x1="85" y1="224" x2="85" y2="20" stroke="#0f172a" strokeWidth="1.7" markerEnd="url(#t-h79-ax)" />
          <text x="412" y="212" fill="#0284c7" fontFamily={MATH_SERIF} fontSize="15.5" fontStyle="italic" fontWeight="bold">x</text>
          <text x="68" y="28" fill="#0284c7" fontFamily={MATH_SERIF} fontSize="15.5" fontStyle="italic" fontWeight="bold">y</text>
          <text x="72" y="212" textAnchor="end" fill="#0284c7" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold">O</text>

          {/* Line Δ (red): from (110, 32) to (385, 211) — slope 179/275 = 0.6509 */}
          <line x1="110" y1="32" x2="385" y2="211" stroke="#dc2626" strokeWidth="2.5" />
          <text x="355" y="176" fill="#dc2626" fontFamily={MATH_SERIF} fontSize="15" fontWeight="bold">Δ: ax + by + c = 0</text>

          {/* H(238, 115.3) on Δ, M(190, 189) perpendicular below-left */}
          {/* Verify: (238-190, 115.3-189) = (48, -73.7). Dot with (275, 179) = 13200 - 13192 ≈ 0! Exact! */}
          <line x1="190" y1="189" x2="238" y2="115.3" stroke="#0284c7" strokeWidth="2.2" strokeDasharray="5 3" />

          {/* Right-angle square at H(238, 115.3):
              u_line = (0.838, 0.545)*11 = (9.2, 6.0); u_in = (-0.545, 0.838)*11 = (-6.0, 9.2) */}
          <polyline points="247.2,121.3 241.2,130.5 232.0,124.5" fill="none" stroke="#0f172a" strokeWidth="1.4" />

          {/* Normal vector n(a; b) perpendicular to Δ at (295, 152.4) pointing up-right (+0.545, -0.838)*58 */}
          <line x1="295" y1="152.4" x2="326.6" y2="103.8" stroke="#0284c7" strokeWidth="2.8" markerEnd="url(#t-h79-bl)" />
          <SvgMath x={334} y={106} fill="#0284c7" fontFamily={MATH_SERIF} fontSize={15} fontStyle="italic" fontWeight="bold" expr="\vec{n}(a; b)" />

          {/* Dots M and H */}
          <circle cx="190" cy="189" r="4.2" fill="#0284c7" />
          <circle cx="238" cy="115.3" r="4" fill="#dc2626" />
          <SvgMath x={182} y={185} textAnchor="end" fill="#0284c7" fontFamily={MATH_SERIF} fontSize={14.5} fontStyle="italic" fontWeight="bold" expr="M(x_0; y_0)" />
          <text x="247" y="109" fill="#dc2626" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold">H</text>
          <text x="200" y="146" textAnchor="end" fill="#0369a1" fontFamily={MATH_SERIF} fontSize="13.5" fontWeight="bold">d(M, Δ)</text>

          <SvgMath x={230} y={235} textAnchor="middle" fill="#ea580c" fontFamily={SANS_UI} fontSize={11.5} fontWeight="bold" expr="Hình 7.9 (SGK trang 40): Khoảng cách d(M, Δ) = MH = |ax_0 + by_0 + c| / √(a^2 + b^2)" />
        </svg>
      );

    case 'theory_bai21_circle_h713':
      return (
        <svg viewBox="0 0 430 245" className={SVG_CLS}>
          <defs>
            <marker id="t-h713-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#0f172a" />
            </marker>
          </defs>
          {/* Exact replica of Hình 7.13 SGK trang 43:
              O(105, 192), Center I(222, 108), R = 64. Point M at -42°: (222+47.6, 108-42.8) = (269.6, 65.2) */}
          <line x1="60" y1="192" x2="365" y2="192" stroke="#0f172a" strokeWidth="1.7" markerEnd="url(#t-h713-ax)" />
          <line x1="105" y1="218" x2="105" y2="20" stroke="#0f172a" strokeWidth="1.7" markerEnd="url(#t-h713-ax)" />
          <text x="358" y="210" fill="#0284c7" fontFamily={MATH_SERIF} fontSize="15.5" fontStyle="italic" fontWeight="bold">x</text>
          <text x="89" y="28" fill="#0284c7" fontFamily={MATH_SERIF} fontSize="15.5" fontStyle="italic" fontWeight="bold">y</text>
          <text x="93" y="210" textAnchor="end" fill="#0284c7" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold">O</text>

          {/* Circle (C) */}
          <circle cx="222" cy="108" r="64" fill="none" stroke="#0f172a" strokeWidth="2.1" />

          {/* Red dashed projections to a, b and radius R */}
          <line x1="222" y1="108" x2="222" y2="192" stroke="#dc2626" strokeWidth="1.5" strokeDasharray="5 4" />
          <line x1="222" y1="108" x2="105" y2="108" stroke="#dc2626" strokeWidth="1.5" strokeDasharray="5 4" />
          <line x1="222" y1="108" x2="269.6" y2="65.2" stroke="#dc2626" strokeWidth="1.8" strokeDasharray="5 3" />

          <circle cx="222" cy="108" r="3.8" fill="#0284c7" />
          <circle cx="269.6" cy="65.2" r="3.8" fill="#0284c7" />

          <text x="214" y="102" textAnchor="end" fill="#0284c7" fontFamily={MATH_SERIF} fontSize="15.5" fontStyle="italic" fontWeight="bold">I</text>
          <text x="250" y="102" fill="#0284c7" fontFamily={MATH_SERIF} fontSize="15.5" fontStyle="italic" fontWeight="bold">R</text>
          <text x="277" y="62" fill="#0284c7" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold">M(x; y)</text>
          <text x="222" y="210" textAnchor="middle" fill="#0284c7" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold">a</text>
          <text x="94" y="113" textAnchor="end" fill="#0284c7" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold">b</text>

          <SvgMath x={215} y={235} textAnchor="middle" fill="#ea580c" fontFamily={SANS_UI} fontSize={11.5} fontWeight="bold" expr="Hình 7.13 (SGK trang 43): Đường tròn (C) tâm I(a; b), bán kính R — (x − a)^2 + (y − b)^2 = R^2" />
        </svg>
      );

    case 'theory_bai21_tangent_h716':
      return (
        <svg viewBox="0 0 420 232" className={SVG_CLS}>
          {/* Exact replica of Hình 7.16 SGK trang 46:
              Red circle (C) center I(185, 118), R = 74.
              Point M at -32° (cos=0.848, sin=-0.530): M(247.8, 78.8).
              Tangent Δ direction = (0.530, 0.848): from (198, -1) clipped to (206, 12) -> (314, 185). */}
          <circle cx="185" cy="118" r="74" fill="none" stroke="#dc2626" strokeWidth="2.3" />
          <text x="218" y="205" fill="#dc2626" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold">(C)</text>

          {/* Dashed radius IM */}
          <line x1="185" y1="118" x2="247.8" y2="78.8" stroke="#0f172a" strokeWidth="1.6" strokeDasharray="4 3" />

          {/* Sky blue tangent Δ through M(247.8, 78.8) */}
          <line x1="205.4" y1="11.0" x2="314.0" y2="184.8" stroke="#0284c7" strokeWidth="2.4" />
          <text x="310" y="160" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontWeight="bold">Δ</text>

          {/* Exact right-angle square at M(247.8, 78.8):
              u_in = (-0.848, 0.530)*11 = (-9.3, 5.8); u_tan = (-0.530, -0.848)*11 = (-5.8, -9.3) */}
          <polyline points="238.5,84.6 232.7,75.3 242.0,69.5" fill="none" stroke="#0f172a" strokeWidth="1.4" />

          <circle cx="185" cy="118" r="3.6" fill="#0284c7" />
          <circle cx="247.8" cy="78.8" r="4" fill="#0284c7" />
          <text x="176" y="135" fill="#0284c7" fontFamily={MATH_SERIF} fontSize="15.5" fontStyle="italic" fontWeight="bold">I(a; b)</text>
          <SvgMath x={260} y={75} fill="#0284c7" fontFamily={MATH_SERIF} fontSize={15} fontStyle="italic" fontWeight="bold" expr="M(x_0; y_0)" />

          <SvgMath x={210} y={224} textAnchor="middle" fill="#ea580c" fontFamily={SANS_UI} fontSize={11.5} fontWeight="bold" expr="Hình 7.16 (SGK trang 46): Tiếp tuyến Δ tại M vuông góc bán kính IM (VTPT \overrightarrow{MI})" />
        </svg>
      );

    case 'theory_bai22_ellipse_h721':
      return (
        <svg viewBox="0 0 460 245" className={SVG_CLS}>
          <defs>
            <marker id="t-h721-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#0f172a" />
            </marker>
          </defs>
          {/* Exact replica of Hình 7.21 SGK trang 49:
              O(230, 122), a=138, b=76 -> c = sqrt(138^2 - 76^2) = 115.2.
              F1(114.8, 122), F2(345.2, 122).
              Point M at θ=55°: x = 230 + 138*cos55 = 309.2, y = 122 - 76*sin55 = 59.7 */}
          <line x1="48" y1="122" x2="416" y2="122" stroke="#0f172a" strokeWidth="1.7" markerEnd="url(#t-h721-ax)" />
          <line x1="230" y1="216" x2="230" y2="20" stroke="#0f172a" strokeWidth="1.7" markerEnd="url(#t-h721-ax)" />
          <text x="410" y="139" fill="#0284c7" fontFamily={MATH_SERIF} fontSize="15.5" fontStyle="italic" fontWeight="bold">x</text>
          <text x="215" y="28" fill="#0284c7" fontFamily={MATH_SERIF} fontSize="15.5" fontStyle="italic" fontWeight="bold">y</text>
          <text x="219" y="139" textAnchor="end" fill="#0284c7" fontFamily={MATH_SERIF} fontSize="14.5" fontStyle="italic" fontWeight="bold">O</text>

          {/* Red Ellipse */}
          <ellipse cx="230" cy="122" rx="138" ry="76" fill="none" stroke="#dc2626" strokeWidth="2.5" />

          {/* Focal segments MF1, MF2 (sky blue) */}
          <line x1="114.8" y1="122" x2="309.2" y2="59.7" stroke="#0284c7" strokeWidth="2" />
          <line x1="345.2" y1="122" x2="309.2" y2="59.7" stroke="#0284c7" strokeWidth="2" />

          <circle cx="114.8" cy="122" r="4" fill="#0284c7" />
          <circle cx="345.2" cy="122" r="4" fill="#0284c7" />
          <circle cx="309.2" cy="59.7" r="4.2" fill="#0284c7" />

          <SvgMath x={114.8} y={142} textAnchor="middle" fill="#0284c7" fontFamily={MATH_SERIF} fontSize={15} fontStyle="italic" fontWeight="bold" expr="F_1" />
          <SvgMath x={345.2} y={142} textAnchor="middle" fill="#0284c7" fontFamily={MATH_SERIF} fontSize={15} fontStyle="italic" fontWeight="bold" expr="F_2" />
          <text x="317" y="54" fill="#0284c7" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold">M(x; y)</text>

          {/* Vertices ±a, ±b */}
          <text x="86" y="114" textAnchor="end" fill="#dc2626" fontFamily={MATH_SERIF} fontSize="13.5" fontStyle="italic">−a</text>
          <text x="374" y="114" fill="#dc2626" fontFamily={MATH_SERIF} fontSize="13.5" fontStyle="italic">a</text>
          <text x="238" y="42" fill="#dc2626" fontFamily={MATH_SERIF} fontSize="13.5" fontStyle="italic">b</text>
          <text x="238" y="210" fill="#dc2626" fontFamily={MATH_SERIF} fontSize="13.5" fontStyle="italic">−b</text>

          <SvgMath x={230} y={235} textAnchor="middle" fill="#ea580c" fontFamily={SANS_UI} fontSize={11.5} fontWeight="bold" expr="Hình 7.21 (SGK trang 49): Elip (E) với MF_1 + MF_2 = 2a, F_1(−c; 0), F_2(c; 0), c^2 = a^2 − b^2" />
        </svg>
      );

    case 'theory_bai22_hyperbola_h726': {
      const rightBranch = buildHyperbolaBranch(230, 118, 48, 44, 1);
      const leftBranch = buildHyperbolaBranch(230, 118, 48, 44, -1);
      // c = sqrt(48^2 + 44^2) = 65.1 -> F1(164.9, 118), F2(295.1, 118)
      // M on right branch at t=0.95: cosh(0.95)=1.486 -> x=230+71.3=301.3; sinh(0.95)=1.099 -> y=118-48.4=69.6
      return (
        <svg viewBox="0 0 460 245" className={SVG_CLS}>
          <defs>
            <marker id="t-h726-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#0f172a" />
            </marker>
          </defs>
          {/* Axes */}
          <line x1="52" y1="118" x2="412" y2="118" stroke="#0f172a" strokeWidth="1.7" markerEnd="url(#t-h726-ax)" />
          <line x1="230" y1="215" x2="230" y2="18" stroke="#0f172a" strokeWidth="1.7" markerEnd="url(#t-h726-ax)" />
          <text x="406" y="135" fill="#0284c7" fontFamily={MATH_SERIF} fontSize="15.5" fontStyle="italic" fontWeight="bold">x</text>
          <text x="215" y="26" fill="#0284c7" fontFamily={MATH_SERIF} fontSize="15.5" fontStyle="italic" fontWeight="bold">y</text>
          <text x="219" y="135" textAnchor="end" fill="#0284c7" fontFamily={MATH_SERIF} fontSize="14.5" fontStyle="italic" fontWeight="bold">O</text>

          {/* Exact two red branches of Hyperbola */}
          <polyline points={rightBranch} fill="none" stroke="#dc2626" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <polyline points={leftBranch} fill="none" stroke="#dc2626" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

          {/* Focal segments MF1, MF2 */}
          <line x1="164.9" y1="118" x2="301.3" y2="69.6" stroke="#0284c7" strokeWidth="2" />
          <line x1="295.1" y1="118" x2="301.3" y2="69.6" stroke="#0284c7" strokeWidth="2" />

          {/* Dots */}
          <circle cx="164.9" cy="118" r="4" fill="#0284c7" />
          <circle cx="295.1" cy="118" r="4" fill="#0284c7" />
          <circle cx="301.3" cy="69.6" r="4.2" fill="#0284c7" />
          <circle cx="182" cy="118" r="2.8" fill="#dc2626" />
          <circle cx="278" cy="118" r="2.8" fill="#dc2626" />

          <SvgMath x={158} y={138} textAnchor="end" fill="#0284c7" fontFamily={MATH_SERIF} fontSize={15} fontStyle="italic" fontWeight="bold" expr="F_1" />
          <SvgMath x={304} y={138} fill="#0284c7" fontFamily={MATH_SERIF} fontSize={15} fontStyle="italic" fontWeight="bold" expr="F_2" />
          <text x="314" y="68" fill="#0284c7" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold">M(x; y)</text>
          <text x="187" y="136" fill="#dc2626" fontFamily={MATH_SERIF} fontSize="12.5" fontStyle="italic">−a</text>
          <text x="272" y="136" textAnchor="end" fill="#dc2626" fontFamily={MATH_SERIF} fontSize="12.5" fontStyle="italic">a</text>

          <SvgMath x={230} y={235} textAnchor="middle" fill="#ea580c" fontFamily={SANS_UI} fontSize={11.5} fontWeight="bold" expr="Hình 7.26 (SGK trang 51): Hypebol (H) hai nhánh với |MF_1 − MF_2| = 2a, c^2 = a^2 + b^2" />
        </svg>
      );
    }

    case 'theory_bai22_parabola_h727':
      return (
        <svg viewBox="0 0 460 245" className={SVG_CLS}>
          <defs>
            <marker id="t-h727-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#0f172a" />
            </marker>
          </defs>
          {/* Exact replica of Hình 7.27 SGK trang 52:
              O(195, 118). p/2 = 44px -> F(239, 118), Directrix Δ: x = 151.
              Exact horizontal parabola y^2 = 2*88*(x - 195) = 176*(x - 195):
              For y_rel = ±92 -> x_rel = 92^2 / 176 = 48.1 -> Wait, let's make p/2 = 34px -> 2p = 136px:
              At y_rel = ±92 -> x_rel = 92^2 / 136 = 62.2. Let's make 2p = 90px (p/2 = 22.5? Better: scale x=195 + y^2/92 -> p/2=23px).
              Let's use p/2 = 38px -> 2p = 152px -> at y_rel = ±95, x_rel = 9025/152 = 59.4 (nice visible parabola! Let's check M at y_rel = -70 -> x_rel = 4900/152 = 32.2 -> M(227.2, 48). Distance to Δ(x=157) = 70.2. Distance to F(233, 118) = sqrt((-5.8)^2+(-70)^2) = 70.24! EXACT MF = d(M, Δ)!) */}
          <line x1="65" y1="118" x2="395" y2="118" stroke="#0f172a" strokeWidth="1.7" markerEnd="url(#t-h727-ax)" />
          <line x1="195" y1="216" x2="195" y2="18" stroke="#0f172a" strokeWidth="1.7" markerEnd="url(#t-h727-ax)" />
          <text x="388" y="135" fill="#0284c7" fontFamily={MATH_SERIF} fontSize="15.5" fontStyle="italic" fontWeight="bold">x</text>
          <text x="180" y="26" fill="#0284c7" fontFamily={MATH_SERIF} fontSize="15.5" fontStyle="italic" fontWeight="bold">y</text>
          <text x="185" y="134" textAnchor="end" fill="#0284c7" fontFamily={MATH_SERIF} fontSize="14.5" fontStyle="italic" fontWeight="bold">O</text>

          {/* Directrix Δ: x = 157 */}
          <line x1="157" y1="26" x2="157" y2="210" stroke="#0284c7" strokeWidth="2.1" />
          <text x="148" y="198" textAnchor="end" fill="#0284c7" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold">Δ: x = −p/2</text>

          {/* Exact horizontal parabola: ends (254.4, 23) & (254.4, 213), vertex (195, 118) -> ctrl (135.6, 118) */}
          <path d="M 254.4 23 Q 135.6 118 254.4 213" fill="none" stroke="#dc2626" strokeWidth="2.6" />
          <SvgMath x={266} y={194} fill="#dc2626" fontFamily={MATH_SERIF} fontSize={15} fontWeight="bold" expr="(P): y^2 = 2px" />

          {/* M(227.2, 48), F(233, 118), H(157, 118), foot on Δ (157, 48) */}
          <line x1="157" y1="48" x2="227.2" y2="48" stroke="#0284c7" strokeWidth="2" />
          <line x1="227.2" y1="48" x2="233" y2="118" stroke="#0284c7" strokeWidth="2" />
          {/* Right angle marks on Δ */}
          <polyline points="157,58 167,58 167,48" fill="none" stroke="#0f172a" strokeWidth="1.3" />
          <polyline points="157,108 167,108 167,118" fill="none" stroke="#0f172a" strokeWidth="1.3" />

          <circle cx="233" cy="118" r="4" fill="#0284c7" />
          <circle cx="157" cy="118" r="3.6" fill="#0284c7" />
          <circle cx="227.2" cy="48" r="4.2" fill="#0284c7" />

          <text x="242" y="136" fill="#0284c7" fontFamily={MATH_SERIF} fontSize="14.5" fontWeight="bold">F(p/2; 0)</text>
          <text x="148" y="134" textAnchor="end" fill="#0284c7" fontFamily={MATH_SERIF} fontSize="14.5" fontStyle="italic" fontWeight="bold">H</text>
          <text x="240" y="46" fill="#0284c7" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold">M(x; y)</text>

          <text x="230" y="235" textAnchor="middle" fill="#ea580c" fontFamily={SANS_UI} fontSize="12" fontWeight="bold">
            Hình 7.27 (SGK trang 52): Parabol (P) — mọi điểm M trên (P) đều cách đều F và Δ
          </text>
        </svg>
      );

    case 'theory_bai23_tree_h82':
      return (
        <svg viewBox="0 0 540 238" className={SVG_CLS}>
          {/* Exact replica of Hình 8.2 SGK trang 61: Sơ đồ hình cây chọn vé tàu SE7 */}
          {/* Root at (42, 106) */}
          <circle cx="42" cy="106" r="4.5" fill="#0284c7" />

          {/* Branch 1: ngồi (142, 54) */}
          <line x1="42" y1="106" x2="120" y2="54" stroke="#0284c7" strokeWidth="2.2" />
          <text x="128" y="59" fill="#0f172a" fontFamily={SANS_UI} fontSize="14" fontWeight="bold">ngồi</text>
          <line x1="168" y1="54" x2="225" y2="30" stroke="#0284c7" strokeWidth="2" />
          <line x1="168" y1="54" x2="225" y2="74" stroke="#0284c7" strokeWidth="2" />
          <rect x="230" y="16" width="66" height="26" rx="5" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.2" />
          <text x="263" y="34" textAnchor="middle" fill="#0f172a" fontFamily={SANS_UI} fontSize="13" fontWeight="bold">cứng</text>
          <rect x="230" y="61" width="66" height="26" rx="5" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.2" />
          <text x="263" y="79" textAnchor="middle" fill="#0f172a" fontFamily={SANS_UI} fontSize="13" fontWeight="bold">mềm</text>

          {/* Branch 2: nằm (142, 152) */}
          <line x1="42" y1="106" x2="120" y2="152" stroke="#0284c7" strokeWidth="2.2" />
          <text x="128" y="157" fill="#0f172a" fontFamily={SANS_UI} fontSize="14" fontWeight="bold">nằm</text>

          <line x1="168" y1="152" x2="225" y2="118" stroke="#0284c7" strokeWidth="2" />
          <line x1="168" y1="152" x2="225" y2="180" stroke="#0284c7" strokeWidth="2" />

          <text x="232" y="114" fill="#0f172a" fontFamily={SANS_UI} fontSize="12.5" fontWeight="bold">khoang</text>
          <text x="232" y="130" fill="#0f172a" fontFamily={SANS_UI} fontSize="12.5" fontWeight="bold">4 giường</text>

          <text x="232" y="176" fill="#0f172a" fontFamily={SANS_UI} fontSize="12.5" fontWeight="bold">khoang</text>
          <text x="232" y="192" fill="#0f172a" fontFamily={SANS_UI} fontSize="12.5" fontWeight="bold">6 giường</text>

          {/* Khoang 4 giường leaves */}
          <line x1="302" y1="118" x2="365" y2="100" stroke="#0284c7" strokeWidth="2" />
          <line x1="302" y1="118" x2="365" y2="132" stroke="#0284c7" strokeWidth="2" />
          <rect x="370" y="86" width="74" height="24" rx="5" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.2" />
          <text x="407" y="103" textAnchor="middle" fill="#0f172a" fontFamily={SANS_UI} fontSize="12.5" fontWeight="bold">tầng 1</text>
          <rect x="370" y="118" width="74" height="24" rx="5" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.2" />
          <text x="407" y="135" textAnchor="middle" fill="#0f172a" fontFamily={SANS_UI} fontSize="12.5" fontWeight="bold">tầng 2</text>

          {/* Khoang 6 giường leaves */}
          <line x1="302" y1="180" x2="365" y2="156" stroke="#0284c7" strokeWidth="2" />
          <line x1="302" y1="180" x2="365" y2="180" stroke="#0284c7" strokeWidth="2" />
          <line x1="302" y1="180" x2="365" y2="204" stroke="#0284c7" strokeWidth="2" />
          {[
            { y: 145, t: 'tầng 1' },
            { y: 170, t: 'tầng 2' },
            { y: 195, t: 'tầng 3' },
          ].map((lv) => (
            <g key={lv.t}>
              <rect x="370" y={lv.y} width="74" height="22" rx="5" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.2" />
              <text x="407" y={lv.y + 15} textAnchor="middle" fill="#0f172a" fontFamily={SANS_UI} fontSize="12" fontWeight="bold">{lv.t}</text>
            </g>
          ))}

          {/* Count summary on right */}
          <text x="488" y="56" textAnchor="middle" fill="#0369a1" fontFamily={SANS_UI} fontSize="12" fontWeight="bold">2 loại</text>
          <text x="488" y="156" textAnchor="middle" fill="#0369a1" fontFamily={SANS_UI} fontSize="12" fontWeight="bold">5 loại</text>
          <text x="488" y="176" textAnchor="middle" fill="#dc2626" fontFamily={SANS_UI} fontSize="12.5" fontWeight="bold">Tổng: 2 + 5 = 7</text>

          <text x="270" y="230" textAnchor="middle" fill="#ea580c" fontFamily={SANS_UI} fontSize="12" fontWeight="bold">
            Hình 8.2 (SGK trang 61): Sơ đồ hình cây minh hoạ Quy tắc cộng (2 + 5 = 7 loại vé)
          </text>
        </svg>
      );

    case 'theory_bai23_mult_h85':
      return (
        <svg viewBox="0 0 540 190" className={SVG_CLS}>
          <defs>
            <marker id="t-h85-bl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.2 L 9.5 5 L 0 8.8 L 2.2 5 z" fill="#0284c7" />
            </marker>
            <marker id="t-h85-tl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.2 L 9.5 5 L 0 8.8 L 2.2 5 z" fill="#0d9488" />
            </marker>
            <marker id="t-h85-rd" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.2 L 9.5 5 L 0 8.8 L 2.2 5 z" fill="#dc2626" />
            </marker>
          </defs>
          {/* Exact replica of Hình 8.5 SGK trang 62: Hà Nội -> (3 ways) -> Huế -> (2 ways) -> TP. Đà Nẵng */}
          {/* Hà Nội (85, 86), Huế (275, 86), Đà Nẵng (438, 86) */}
          <path d="M 88 84 Q 180 18 269 82" fill="none" stroke="#0284c7" strokeWidth="2.4" markerEnd="url(#t-h85-bl)" />
          <line x1="88" y1="86" x2="266" y2="86" stroke="#0d9488" strokeWidth="2.4" markerEnd="url(#t-h85-tl)" />
          <path d="M 88 88 Q 180 154 269 90" fill="none" stroke="#dc2626" strokeWidth="2.4" markerEnd="url(#t-h85-rd)" />

          <path d="M 278 84 Q 356 36 432 82" fill="none" stroke="#0d9488" strokeWidth="2.4" markerEnd="url(#t-h85-tl)" />
          <path d="M 278 88 Q 356 136 432 90" fill="none" stroke="#dc2626" strokeWidth="2.4" markerEnd="url(#t-h85-rd)" />

          {/* Node dots */}
          <circle cx="85" cy="86" r="5" fill="#0f172a" />
          <circle cx="275" cy="86" r="5" fill="#0f172a" />
          <circle cx="438" cy="86" r="5" fill="#0f172a" />

          {/* City labels */}
          <text x="74" y="91" textAnchor="end" fill="#0f172a" fontFamily={SANS_UI} fontSize="13.5" fontWeight="bold">Hà Nội</text>
          <text x="275" y="114" textAnchor="middle" fill="#0f172a" fontFamily={SANS_UI} fontSize="13.5" fontWeight="bold">Huế</text>
          <text x="448" y="91" fill="#0f172a" fontFamily={SANS_UI} fontSize="13.5" fontWeight="bold">Đà Nẵng</text>

          {/* Route labels */}
          <text x="180" y="42" textAnchor="middle" fill="#0284c7" fontFamily={SANS_UI} fontSize="11.5" fontWeight="bold">Máy bay</text>
          <text x="180" y="79" textAnchor="middle" fill="#0f766e" fontFamily={SANS_UI} fontSize="11.5" fontWeight="bold">Ô tô</text>
          <text x="180" y="138" textAnchor="middle" fill="#dc2626" fontFamily={SANS_UI} fontSize="11.5" fontWeight="bold">Tàu hoả</text>

          <text x="356" y="54" textAnchor="middle" fill="#0f766e" fontFamily={SANS_UI} fontSize="11.5" fontWeight="bold">Ô tô</text>
          <text x="356" y="130" textAnchor="middle" fill="#dc2626" fontFamily={SANS_UI} fontSize="11.5" fontWeight="bold">Tàu hoả</text>

          <SvgMath x={180} y={160} textAnchor="middle" fill="#475569" fontFamily={SANS_UI} fontSize={11.5} fontWeight="bold" expr="Công đoạn 1: m_1 = 3 cách" />
          <SvgMath x={356} y={160} textAnchor="middle" fill="#475569" fontFamily={SANS_UI} fontSize={11.5} fontWeight="bold" expr="Công đoạn 2: m_2 = 2 cách" />

          <text x="270" y="182" textAnchor="middle" fill="#ea580c" fontFamily={SANS_UI} fontSize="12" fontWeight="bold">
            Hình 8.5 (SGK trang 62): Quy tắc nhân — Số cách đi từ Hà Nội đến Đà Nẵng là 3 × 2 = 6 cách
          </text>
        </svg>
      );

    case 'theory_bai26_venn_p79':
      return (
        <svg viewBox="0 0 430 210" className={SVG_CLS}>
          {/* Exact replica of Biểu đồ Ven SGK Toán 10 Tập 2 trang 79:
              Orange rectangle Ω with black border, sky-blue ellipse E inside on the right, white Ē on upper left */}
          <rect x="78" y="22" width="274" height="142" fill="#e59a4c" stroke="#0f172a" strokeWidth="2.2" />
          <ellipse cx="258" cy="93" rx="74" ry="52" fill="#0ea5e9" stroke="#0f172a" strokeWidth="2.2" />
          {/* Ē with overline */}
          <line x1="106" y1="41" x2="122" y2="41" stroke="#ffffff" strokeWidth="2.2" />
          <text x="114" y="62" textAnchor="middle" fill="#ffffff" fontFamily={MATH_SERIF} fontSize="22" fontStyle="italic" fontWeight="bold">E</text>
          <text x="258" y="101" textAnchor="middle" fill="#ffffff" fontFamily={MATH_SERIF} fontSize="24" fontStyle="italic" fontWeight="bold">E</text>
          <text x="215" y="184" textAnchor="middle" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="18" fontWeight="bold">Ω</text>
          <SvgMath x={215} y={202} textAnchor="middle" fill="#ea580c" fontFamily={SANS_UI} fontSize={11.5} fontWeight="bold" expr="Hình minh hoạ (SGK trang 79): Biến cố đối \overline{E} = C_Ω E là phần bù của E trong Ω" />
        </svg>
      );

    case 'theory_bai27_prob_tree_p84': {
      // Exact replica of Sơ đồ hình cây Ví dụ 2 (SGK trang 84):
      // Root (280, 26). Hộp I (y=72): Đ(115), X(280), V(445)
      // Hộp II (y=124): each branches to X (-42) and V (+42)
      // Hộp III (y=176): each branches to Đ (-20) and X (+20) -> 12 leaves total!
      // Highlight red path: Root -> Đ(115,72) -> X(73,124) -> Đ(53,176) = ĐXĐ
      const lvl1 = [
        { x: 115, c: '#ef4444', l: 'Đ' },
        { x: 280, c: '#0ea5e9', l: 'X' },
        { x: 445, c: '#eab308', l: 'V' },
      ];
      const lvl2 = lvl1.flatMap((p) => [
        { px: p.x, x: p.x - 42, c: '#0ea5e9', l: 'X', isRed: p.l === 'Đ' },
        { px: p.x, x: p.x + 42, c: '#eab308', l: 'V', isRed: false },
      ]);
      const lvl3 = lvl2.flatMap((p, idx) => [
        { px: p.x, x: p.x - 19, c: '#ef4444', l: 'Đ', isRed: idx === 0 },
        { px: p.x, x: p.x + 19, c: '#0ea5e9', l: 'X', isRed: false },
      ]);
      const outcomes = ['ĐXĐ', 'ĐXX', 'ĐVĐ', 'ĐVX', 'XXĐ', 'XXX', 'XVĐ', 'XVX', 'VXĐ', 'VXX', 'VVĐ', 'VVX'];

      return (
        <svg viewBox="0 0 560 232" className={SVG_CLS}>
          {/* Row labels */}
          <text x="16" y="76" fill="#0f172a" fontFamily={SANS_UI} fontSize="11.5" fontWeight="bold">Hộp I</text>
          <text x="16" y="128" fill="#0f172a" fontFamily={SANS_UI} fontSize="11.5" fontWeight="bold">Hộp II</text>
          <text x="16" y="180" fill="#0f172a" fontFamily={SANS_UI} fontSize="11.5" fontWeight="bold">Hộp III</text>

          {/* Edges level 0 -> 1 */}
          {lvl1.map((n, i) => (
            <line
              key={`e1-${i}`}
              x1="280"
              y1="26"
              x2={n.x}
              y2="72"
              stroke={i === 0 ? '#dc2626' : '#0284c7'}
              strokeWidth={i === 0 ? '2.5' : '1.7'}
            />
          ))}

          {/* Edges level 1 -> 2 */}
          {lvl2.map((n, i) => (
            <line
              key={`e2-${i}`}
              x1={n.px}
              y1="72"
              x2={n.x}
              y2="124"
              stroke={n.isRed ? '#dc2626' : '#0284c7'}
              strokeWidth={n.isRed ? '2.5' : '1.6'}
            />
          ))}

          {/* Edges level 2 -> 3 */}
          {lvl3.map((n, i) => (
            <line
              key={`e3-${i}`}
              x1={n.px}
              y1="124"
              x2={n.x}
              y2="176"
              stroke={n.isRed ? '#dc2626' : '#0284c7'}
              strokeWidth={n.isRed ? '2.5' : '1.5'}
            />
          ))}

          {/* Nodes */}
          <circle cx="280" cy="26" r="4.2" fill="#0284c7" />
          {lvl1.map((n, i) => (
            <circle key={`n1-${i}`} cx={n.x} cy="72" r="5" fill={n.c} stroke="#ffffff" strokeWidth="1.2" />
          ))}
          {lvl2.map((n, i) => (
            <circle key={`n2-${i}`} cx={n.x} cy="124" r="4.5" fill={n.c} stroke="#ffffff" strokeWidth="1.1" />
          ))}
          {lvl3.map((n, i) => (
            <g key={`n3-${i}`}>
              <circle cx={n.x} cy="176" r="4" fill={n.c} stroke="#ffffff" strokeWidth="1" />
              <text
                x={n.x}
                y="196"
                textAnchor="middle"
                fill={i === 0 ? '#dc2626' : '#334155'}
                fontFamily={SANS_UI}
                fontSize="9.5"
                fontWeight={i === 0 ? 'bold' : 'normal'}
              >
                {outcomes[i]}
              </text>
            </g>
          ))}

          {/* Callout box matching SGK */}
          <rect x="372" y="14" width="176" height="28" rx="6" fill="#fef2f2" stroke="#fca5a5" />
          <text x="460" y="32" textAnchor="middle" fill="#b91c1c" fontFamily={SANS_UI} fontSize="10.5" fontWeight="bold">
            Đường màu đỏ: kết quả ĐXĐ
          </text>

          <text x="280" y="220" textAnchor="middle" fill="#ea580c" fontFamily={SANS_UI} fontSize="11.5" fontWeight="bold">
            Ví dụ 2 (SGK trang 84): Sơ đồ hình cây liệt kê đủ n(Ω) = 12 kết quả (Đ: đỏ, X: xanh, V: vàng)
          </text>
        </svg>
      );
    }

    default:
      return null;
  }
}
