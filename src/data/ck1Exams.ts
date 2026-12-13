import { ExamSet } from '../types/exam';

export const ck1ExamSets: ExamSet[] = [
  {
    id: 'de-ck1-01',
    title: 'đề ôn ck1 01',
    subtitle:
      'Đề ôn tập Cuối học kì I — Năm học 2026–2027 (Mệnh đề, Tập hợp, Hệ thức lượng, Vectơ, Tọa độ Oxy, Thống kê)',
    grade: 10,
    durationMinutes: 90,
    totalPoints: 10,
    description:
      'Đề ôn CK1 01 gồm 4 phần chuẩn cấu trúc: Phần I (12 câu trắc nghiệm nhiều phương án - 3,0 điểm), Phần II (2 câu Đúng/Sai - 2,0 điểm), Phần III (4 câu trả lời ngắn - 2,0 điểm), Phần IV (4 câu tự luận sắp xếp bước - 3,0 điểm).',
    part1: [
      {
        id: 'ck1_d1_p1_q1',
        part: 'part1',
        number: 1,
        topic: 'Bài 1: Mệnh đề chứa biến',
        prompt: 'Trong các phát biểu sau, phát biểu nào là mệnh đề chứa biến?',
        options: [
          { key: 'A', content: '$x^2 - 3x + 2 = 0$ với $x \\in \\mathbb{R}$.' },
          { key: 'B', content: '$15$ là số nguyên tố.' },
          { key: 'C', content: 'Hôm nay trời đẹp quá!' },
          { key: 'D', content: 'Tổng ba góc trong một tam giác bằng $180^\\circ$.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Phát biểu "$x^2 - 3x + 2 = 0$ với $x \\in \\mathbb{R}$" chứa biến $x$, tính đúng sai của nó phụ thuộc vào giá trị cụ thể của $x$ nên là mệnh đề chứa biến. B và D là các mệnh đề; C là câu cảm thán không phải mệnh đề.',
        pedagogicalTip:
          'Mệnh đề chứa biến là câu khẳng định có chứa biến ($x, y, n, \\dots$) mà tính đúng/sai chỉ xác định khi thay giá trị cụ thể cho biến.',
        points: 0.25,
      },
      {
        id: 'ck1_d1_p1_q2',
        tikzType: 'ck1_d1_p1_q2',
        part: 'part1',
        number: 2,
        topic: 'Bài 2: Hợp của hai tập hợp số thực',
        prompt:
          'Cho hai tập hợp $A = (-3; 5]$ và $B = [1; 8)$. Tập hợp $A \\cup B$ bằng:',
        options: [
          { key: 'A', content: '$[1; 5]$.' },
          { key: 'B', content: '$(-3; 8)$.' },
          { key: 'C', content: '$(-3; 1)$.' },
          { key: 'D', content: '$(5; 8)$.' },
        ],
        correctAnswer: 'B',
        explanation:
          'Hợp của hai tập hợp $A$ và $B$ là tập hợp gồm các phần tử thuộc $A$ hoặc thuộc $B$: $A \\cup B = (-3; 5] \\cup [1; 8) = (-3; 8)$.',
        pedagogicalTip:
          'Biểu diễn hai tập trên trục số: đoạn giao $[1; 5]$ nối liền hai khoảng nên hợp của chúng trải từ đầu mút nhỏ nhất $(-3$ đến đầu mút lớn nhất $8)$.',
        points: 0.25,
      },
      {
        id: 'ck1_d1_p1_q3',
        part: 'part1',
        number: 3,
        topic: 'Bài 6: Công thức Heron tính diện tích tam giác',
        prompt:
          'Cho tam giác $ABC$ có $BC = a,\\ AC = b,\\ AB = c$ và $p = \\dfrac{a + b + c}{2}$. Công thức nào sau đây tính đúng diện tích $S$ của tam giác $ABC$?',
        options: [
          { key: 'A', content: '$S = \\sqrt{p(p - a)(p - b)(p - c)}$.' },
          { key: 'B', content: '$S = \\sqrt{(p - a)(p - b)(p - c)}$.' },
          { key: 'C', content: '$S = \\dfrac{1}{2}\\sqrt{p(p - a)(p - b)(p - c)}$.' },
          { key: 'D', content: '$S = p(p - a)(p - b)(p - c)$.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Theo công thức Heron tính diện tích tam giác theo độ dài ba cạnh $a, b, c$ và nửa chu vi $p = \\dfrac{a + b + c}{2}$, ta có $S = \\sqrt{p(p - a)(p - b)(p - c)}$.',
        pedagogicalTip:
          'Ghi nhớ công thức Heron có đủ $4$ thừa số dưới dấu căn bậc hai: $p$, $(p-a)$, $(p-b)$ và $(p-c)$, không có hệ số $\\frac{1}{2}$ ở trước căn.',
        points: 0.25,
      },
      {
        id: 'ck1_d1_p1_q4',
        tikzType: 'ck1_d1_p1_q4',
        part: 'part1',
        number: 4,
        topic: 'Bài 6: Hệ quả định lí cosin',
        prompt:
          'Cho tam giác $ABC$ có $AB = 6,\\ BC = 10$ và $AC = 14$. Số đo của góc $B$ bằng:',
        options: [
          { key: 'A', content: '$60^\\circ$.' },
          { key: 'B', content: '$120^\\circ$.' },
          { key: 'C', content: '$45^\\circ$.' },
          { key: 'D', content: '$135^\\circ$.' },
        ],
        correctAnswer: 'B',
        explanation:
          'Áp dụng hệ quả định lí cosin trong tam giác $ABC$: $\\cos B = \\dfrac{AB^2 + BC^2 - AC^2}{2 \\cdot AB \\cdot BC} = \\dfrac{6^2 + 10^2 - 14^2}{2 \\cdot 6 \\cdot 10} = \\dfrac{36 + 100 - 196}{120} = \\dfrac{-60}{120} = -\\dfrac{1}{2}$. Suy ra $\\widehat{B} = 120^\\circ$.',
        pedagogicalTip:
          'Khi $\\cos B = -\\frac{1}{2} < 0$ thì góc $B$ là góc tù: $\\widehat{B} = 180^\\circ - 60^\\circ = 120^\\circ$.',
        points: 0.25,
      },
      {
        id: 'ck1_d1_p1_q5',
        part: 'part1',
        number: 5,
        topic: 'Bài 7: Các khái niệm mở đầu về vectơ',
        prompt:
          'Cho ba điểm phân biệt $A, B, C$. Số các vectơ khác vectơ-không có điểm đầu và điểm cuối lấy từ ba điểm đã cho là:',
        options: [
          { key: 'A', content: '$3$.' },
          { key: 'B', content: '$4$.' },
          { key: 'C', content: '$6$.' },
          { key: 'D', content: '$9$.' },
        ],
        correctAnswer: 'C',
        explanation:
          'Với ba điểm phân biệt $A, B, C$, mỗi cặp $2$ điểm tạo ra $2$ vectơ khác $\\overrightarrow{0}$ có hướng ngược nhau. Cụ thể gồm $6$ vectơ: $\\overrightarrow{AB},\\ \\overrightarrow{BA},\\ \\overrightarrow{AC},\\ \\overrightarrow{CA},\\ \\overrightarrow{BC},\\ \\overrightarrow{CB}$.',
        pedagogicalTip:
          'Với $n$ điểm phân biệt, số vectơ khác $\\overrightarrow{0}$ tạo thành là $n(n - 1)$. Ở đây $n = 3 \\implies 3 \\cdot 2 = 6$.',
        points: 0.25,
      },
      {
        id: 'ck1_d1_p1_q6',
        tikzType: 'ck1_d1_p1_q6',
        part: 'part1',
        number: 6,
        topic: 'Bài 8: Tổng và hiệu của hai vectơ',
        prompt:
          'Cho hình bình hành $ABCD$ có tâm $O$. Khẳng định nào sau đây **sai**?',
        options: [
          { key: 'A', content: '$\\overrightarrow{AB} + \\overrightarrow{AD} = \\overrightarrow{AC}$.' },
          { key: 'B', content: '$\\overrightarrow{OA} + \\overrightarrow{OB} + \\overrightarrow{OC} + \\overrightarrow{OD} = \\overrightarrow{0}$.' },
          { key: 'C', content: '$\\overrightarrow{AB} - \\overrightarrow{AD} = \\overrightarrow{BD}$.' },
          { key: 'D', content: '$\\overrightarrow{BA} + \\overrightarrow{BC} = 2\\overrightarrow{BO}$.' },
        ],
        correctAnswer: 'C',
        explanation:
          'Theo quy tắc hiệu hai vectơ chung gốc: $\\overrightarrow{AB} - \\overrightarrow{AD} = \\overrightarrow{DB} = -\\overrightarrow{BD} \\ne \\overrightarrow{BD}$. Do đó khẳng định C sai. Các khẳng định A (quy tắc hình bình hành), B ($O$ là trung điểm của $AC$ và $BD$) và D ($O$ là trung điểm của $AC$) đều đúng.',
        pedagogicalTip:
          'Quy tắc hiệu: $\\overrightarrow{OB} - \\overrightarrow{OA} = \\overrightarrow{AB}$ (đọc ngược từ điểm cuối vectơ trừ sang điểm cuối vectơ bị trừ). Do đó $\\overrightarrow{AB} - \\overrightarrow{AD} = \\overrightarrow{DB}$.',
        points: 0.25,
      },
      {
        id: 'ck1_d1_p1_q7',
        part: 'part1',
        number: 7,
        topic: 'Bài 10: Vectơ trong mặt phẳng tọa độ',
        prompt:
          'Trong mặt phẳng tọa độ $Oxy$, cho vectơ $\\vec{a} = 5\\vec{i} - \\vec{j}$. Tọa độ của vectơ $\\vec{a}$ là:',
        options: [
          { key: 'A', content: '$(5; -1)$.' },
          { key: 'B', content: '$(-1; 5)$.' },
          { key: 'C', content: '$(5; 1)$.' },
          { key: 'D', content: '$(-5; 1)$.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Vì $\\vec{a} = x\\vec{i} + y\\vec{j} \\Leftrightarrow \\vec{a} = (x; y)$, nên từ $\\vec{a} = 5\\vec{i} - 1\\vec{j}$ ta suy ra $\\vec{a} = (5; -1)$.',
        pedagogicalTip:
          'Hệ số của $\\vec{i}$ là hoành độ, hệ số của $\\vec{j}$ là tung độ.',
        points: 0.25,
      },
      {
        id: 'ck1_d1_p1_q8',
        part: 'part1',
        number: 8,
        topic: 'Bài 10: Tọa độ trung điểm của đoạn thẳng',
        prompt:
          'Trong mặt phẳng tọa độ $Oxy$, cho hai điểm $E(-3; 2)$ và $F(1; -4)$. Tọa độ trung điểm $K$ của đoạn thẳng $EF$ là:',
        options: [
          { key: 'A', content: '$K(-1; -1)$.' },
          { key: 'B', content: '$K(4; -6)$.' },
          { key: 'C', content: '$K(-2; -2)$.' },
          { key: 'D', content: '$K(2; -3)$.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Tọa độ trung điểm $K$ của đoạn thẳng $EF$ là: $x_K = \\dfrac{x_E + x_F}{2} = \\dfrac{-3 + 1}{2} = -1$, $y_K = \\dfrac{y_E + y_F}{2} = \\dfrac{2 + (-4)}{2} = -1$. Vậy $K(-1; -1)$.',
        pedagogicalTip:
          'Công thức trung điểm: cộng tọa độ hai đầu mút rồi chia cho $2$.',
        points: 0.25,
      },
      {
        id: 'ck1_d1_p1_q9',
        part: 'part1',
        number: 9,
        topic: 'Bài 10: Phép trừ vectơ theo tọa độ',
        prompt:
          'Trong mặt phẳng tọa độ $Oxy$, cho hai vectơ $\\vec{u} = (-2; 3)$ và $\\vec{v} = (4; -1)$. Tọa độ của vectơ $\\vec{u} - \\vec{v}$ là:',
        options: [
          { key: 'A', content: '$(2; 2)$.' },
          { key: 'B', content: '$(-6; 4)$.' },
          { key: 'C', content: '$(6; -4)$.' },
          { key: 'D', content: '$(-6; 2)$.' },
        ],
        correctAnswer: 'B',
        explanation:
          'Ta có $\\vec{u} - \\vec{v} = (-2 - 4;\\ 3 - (-1)) = (-6; 4)$.',
        pedagogicalTip:
          'Cẩn thận khi trừ số âm: $3 - (-1) = 3 + 1 = 4$.',
        points: 0.25,
      },
      {
        id: 'ck1_d1_p1_q10',
        part: 'part1',
        number: 10,
        topic: 'Bài 11: Điều kiện hai vectơ vuông góc theo tọa độ',
        prompt:
          'Trong mặt phẳng tọa độ $Oxy$, cho hai vectơ $\\vec{a} = (2; -4)$ và $\\vec{b} = (m; 3)$. Giá trị của tham số $m$ để $\\vec{a} \\perp \\vec{b}$ là:',
        options: [
          { key: 'A', content: '$m = -6$.' },
          { key: 'B', content: '$m = 6$.' },
          { key: 'C', content: '$m = \\dfrac{3}{2}$.' },
          { key: 'D', content: '$m = -\\dfrac{3}{2}$.' },
        ],
        correctAnswer: 'B',
        explanation:
          'Hai vectơ vuông góc khi và chỉ khi tích vô hướng của chúng bằng $0$: $\\vec{a} \\perp \\vec{b} \\Leftrightarrow \\vec{a} \\cdot \\vec{b} = 0 \\Leftrightarrow 2m + (-4) \\cdot 3 = 0 \\Leftrightarrow 2m - 12 = 0 \\Leftrightarrow m = 6$.',
        pedagogicalTip:
          'Với $\\vec{a} = (x_1; y_1)$ và $\\vec{b} = (x_2; y_2)$ thì $\\vec{a} \\perp \\vec{b} \\Leftrightarrow x_1 x_2 + y_1 y_2 = 0$.',
        points: 0.25,
      },
      {
        id: 'ck1_d1_p1_q11',
        part: 'part1',
        number: 11,
        topic: 'Bài 12: Số gần đúng và quy tròn số',
        prompt:
          'Cho số gần đúng $a = 154925$ với độ chính xác $d = 400$. Số quy tròn của số gần đúng $a$ là:',
        options: [
          { key: 'A', content: '$154900$.' },
          { key: 'B', content: '$155000$.' },
          { key: 'C', content: '$150000$.' },
          { key: 'D', content: '$154000$.' },
        ],
        correctAnswer: 'B',
        explanation:
          'Vì độ chính xác $d = 400$ có chữ số lớn nhất ở hàng trăm nên ta quy tròn số $a = 154925$ đến hàng lớn hơn một bậc là hàng nghìn. Chữ số hàng trăm là $9 \\ge 5$ nên cộng thêm $1$ vào hàng nghìn, ta được số quy tròn là $155000$.',
        pedagogicalTip:
          'Quy tắc quy tròn theo độ chính xác $d$: hàng cao nhất của $d$ ở hàng nào thì quy tròn số $a$ lên hàng ngay trước nó (lớn hơn $1$ bậc).',
        points: 0.25,
      },
      {
        id: 'ck1_d1_p1_q12',
        part: 'part1',
        number: 12,
        topic: 'Bài 14: Khoảng biến thiên của mẫu số liệu',
        prompt:
          'Mẫu số liệu sau đây cho biết chiều cao (đơn vị: cm) của $7$ học sinh trong tổ 2: $159;\\ 162;\\ 165;\\ 168;\\ 170;\\ 171;\\ 172$. Khoảng biến thiên của mẫu số liệu trên là:',
        options: [
          { key: 'A', content: '$13$.' },
          { key: 'B', content: '$12$.' },
          { key: 'C', content: '$7$.' },
          { key: 'D', content: '$168$.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Giá trị lớn nhất của mẫu số liệu là $x_{\\max} = 172$, giá trị nhỏ nhất là $x_{\\min} = 159$. Vậy khoảng biến thiên là $R = x_{\\max} - x_{\\min} = 172 - 159 = 13$.',
        pedagogicalTip:
          'Khoảng biến thiên $R$ bằng hiệu giữa giá trị lớn nhất và giá trị nhỏ nhất trong mẫu số liệu.',
        points: 0.25,
      },
    ],
    part2: [
      {
        id: 'ck1_d1_p2_q1',
        tikzType: 'ck1_d1_p2_q1',
        part: 'part2',
        number: 1,
        topic: 'Bài 10 & 11: Tọa độ vectơ, trọng tâm, tích vô hướng và hình bình hành',
        prompt:
          'Trong mặt phẳng tọa độ $Oxy$, cho ba điểm $A(1; 1),\\ B(3; 5),\\ C(-1; 3)$. Xét tính đúng/sai của các khẳng định sau:',
        statements: [
          {
            id: 'a',
            label: 'a',
            statement:
              'Tọa độ của vectơ $\\overrightarrow{AB}$ là $(2; 4)$ và độ dài cạnh $AB$ bằng $2\\sqrt{5}$.',
            isCorrect: true,
            explanation:
              'Ta có $\\overrightarrow{AB} = (3 - 1;\\ 5 - 1) = (2; 4)$ và $AB = |\\overrightarrow{AB}| = \\sqrt{2^2 + 4^2} = \\sqrt{20} = 2\\sqrt{5}$. Khẳng định đúng.',
          },
          {
            id: 'b',
            label: 'b',
            statement:
              'Ba điểm $A, B, C$ không thẳng hàng và trọng tâm của tam giác $ABC$ là $G(1; 3)$.',
            isCorrect: true,
            explanation:
              'Ta có $\\overrightarrow{AB} = (2; 4)$ và $\\overrightarrow{AC} = (-2; 2)$. Vì $\\dfrac{2}{-2} \\ne \\dfrac{4}{2}$ nên hai vectơ không cùng phương, do đó $A, B, C$ không thẳng hàng. Trọng tâm $G$ có tọa độ $x_G = \\dfrac{1 + 3 + (-1)}{3} = 1,\\ y_G = \\dfrac{1 + 5 + 3}{3} = 3 \\implies G(1; 3)$. Khẳng định đúng.',
          },
          {
            id: 'c',
            label: 'c',
            statement: 'Tích vô hướng $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = 4$.',
            isCorrect: true,
            explanation:
              'Ta có $\\overrightarrow{AB} = (2; 4)$ và $\\overrightarrow{AC} = (-2; 2)$. Do đó $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = 2 \\cdot (-2) + 4 \\cdot 2 = -4 + 8 = 4$. Khẳng định đúng.',
          },
          {
            id: 'd',
            label: 'd',
            statement:
              'Điểm $M(a; b)$ để $ABMC$ là hình bình hành có tổng $a + b = 8$.',
            isCorrect: true,
            explanation:
              'Tứ giác $ABMC$ là hình bình hành $\\Leftrightarrow \\overrightarrow{AB} = \\overrightarrow{CM} \\Leftrightarrow \\begin{cases} a - (-1) = 2 \\\\ b - 3 = 4 \\end{cases} \\Leftrightarrow \\begin{cases} a = 1 \\\\ b = 7 \\end{cases}$. Suy ra $a + b = 1 + 7 = 8$. Khẳng định đúng.',
          },
        ],
        pedagogicalTip:
          'Chú ý đúng thứ tự đỉnh của hình bình hành $ABMC$: hai cạnh đối là $AB$ và $CM$ (không phải $MC$), nên điều kiện là $\\overrightarrow{AB} = \\overrightarrow{CM}$.',
      },
      {
        id: 'ck1_d1_p2_q2',
        part: 'part2',
        number: 2,
        topic: 'Bài 13 & 14: Các số đặc trưng đo xu thế trung tâm và độ phân tán',
        prompt:
          'Thời gian chờ xe buýt (đơn vị: phút) của $10$ học sinh tại cùng một bến xe được thống kê như sau: $1;\\ 4;\\ 5;\\ 6;\\ 6;\\ 8;\\ 10;\\ 11;\\ 12;\\ 25$. Xét tính đúng/sai của các khẳng định sau:',
        statements: [
          {
            id: 'a',
            label: 'a',
            statement: 'Khoảng biến thiên của mẫu số liệu trên là $24$.',
            isCorrect: true,
            explanation:
              'Mẫu đã được sắp xếp theo thứ tự không giảm với $x_{\\min} = 1$ và $x_{\\max} = 25$. Khoảng biến thiên là $R = 25 - 1 = 24$. Khẳng định đúng.',
          },
          {
            id: 'b',
            label: 'b',
            statement:
              'Tứ phân vị thứ nhất của mẫu số liệu là $Q_1 = 5$, tứ phân vị thứ ba là $Q_3 = 11$.',
            isCorrect: true,
            explanation:
              'Mẫu có $n = 10$ giá trị. Nửa dữ liệu bên trái là $1; 4; 5; 6; 6$ có trung vị $Q_1 = 5$. Nửa dữ liệu bên phải là $8; 10; 11; 12; 25$ có trung vị $Q_3 = 11$. Khẳng định đúng.',
          },
          {
            id: 'c',
            label: 'c',
            statement:
              'Số trung bình của mẫu số liệu trên bằng $8,8$ phút và số trung vị bằng $7$ phút.',
            isCorrect: true,
            explanation:
              'Số trung bình: $\\bar{x} = \\dfrac{1 + 4 + 5 + 6 + 6 + 8 + 10 + 11 + 12 + 25}{10} = \\dfrac{88}{10} = 8,8$ (phút). Số trung vị là trung bình cộng hai số ở giữa (vị trí thứ 5 và 6): $M_e = \\dfrac{6 + 8}{2} = 7$ (phút). Khẳng định đúng.',
          },
          {
            id: 'd',
            label: 'd',
            statement: 'Mẫu số liệu trên không có giá trị bất thường nào.',
            isCorrect: false,
            explanation:
              'Ta có khoảng tứ phân vị $\\Delta_Q = Q_3 - Q_1 = 11 - 5 = 6$. Ngưỡng trên là $Q_3 + 1,5\\Delta_Q = 11 + 1,5 \\cdot 6 = 20$. Vì $25 > 20$ nên $25$ là giá trị bất thường của mẫu số liệu. Do đó khẳng định sai.',
          },
        ],
        pedagogicalTip:
          'Giá trị $x$ là giá trị bất thường nếu $x < Q_1 - 1,5\\Delta_Q$ hoặc $x > Q_3 + 1,5\\Delta_Q$.',
      },
    ],
    part3: [
      {
        id: 'ck1_d1_p3_q1',
        tikzType: 'ck1_d1_p3_q1',
        part: 'part3',
        number: 1,
        topic: 'Bài 6: Ứng dụng định lí cosin tính khoảng cách hai tàu',
        prompt:
          'Hai tàu đánh cá cùng xuất phát từ bến $A$ và đi thẳng đều về hai vùng biển khác nhau theo hai hướng tạo với nhau một góc $120^\\circ$. Tàu thứ nhất đi với tốc độ $8$ hải lí/giờ và tàu thứ hai đi với tốc độ $10$ hải lí/giờ. Hỏi sau bao nhiêu giờ thì khoảng cách giữa hai tàu là $60$ hải lí (làm tròn kết quả đến hàng phần mười)?',
        acceptableAnswers: ['3,8', '3.8'],
        explanation:
          'Gọi $t$ (giờ, $t > 0$) là thời gian chuyển động kể từ lúc xuất phát. Quãng đường hai tàu đi được lần lượt là $AB = 8t$ và $AC = 10t$ (hải lí), với $\\widehat{BAC} = 120^\\circ$. Áp dụng định lí cosin trong $\\triangle ABC$: $BC^2 = AB^2 + AC^2 - 2 \\cdot AB \\cdot AC \\cdot \\cos 120^\\circ = (8t)^2 + (10t)^2 - 2(8t)(10t)\\left(-\\dfrac{1}{2}\\right) = 244t^2$. Theo đề bài $BC = 60 \\implies 244t^2 = 3600 \\implies t = \\dfrac{60}{\\sqrt{244}} = \\dfrac{30}{\\sqrt{61}} \\approx 3,8$ (giờ).',
        pedagogicalTip:
          'Chú ý $\\cos 120^\\circ = -\\frac{1}{2}$ nên dấu trừ nhân dấu trừ thành dấu cộng: $64 + 100 + 80 = 244$.',
        points: 0.5,
      },
      {
        id: 'ck1_d1_p3_q2',
        tikzType: 'ck1_d1_p3_q2',
        part: 'part3',
        number: 2,
        topic: 'Bài 9: Phân tích một vectơ theo hai vectơ không cùng phương',
        prompt:
          'Cho $\\triangle ABC$. Gọi $M, N$ lần lượt là trung điểm của $AB, AC$. Khi đó: $\\overrightarrow{CB} = a\\overrightarrow{CM} + b\\overrightarrow{BN}$. Tính $a - b$ (làm tròn kết quả đến hàng phần trăm).',
        acceptableAnswers: ['1,33', '1.33', '4/3'],
        explanation:
          'Vì $M$ là trung điểm $AB$ và $N$ là trung điểm $AC$ nên: $\\overrightarrow{CM} = \\dfrac{1}{2}(\\overrightarrow{CA} + \\overrightarrow{CB})$ và $\\overrightarrow{BN} = \\overrightarrow{CN} - \\overrightarrow{CB} = \\dfrac{1}{2}\\overrightarrow{CA} - \\overrightarrow{CB}$. Thay vào hệ thức: $\\overrightarrow{CB} = a \\cdot \\dfrac{1}{2}(\\overrightarrow{CA} + \\overrightarrow{CB}) + b\\left(\\dfrac{1}{2}\\overrightarrow{CA} - \\overrightarrow{CB}\\right) = \\dfrac{a + b}{2}\\overrightarrow{CA} + \\left(\\dfrac{a}{2} - b\\right)\\overrightarrow{CB}$. Vì $\\overrightarrow{CA}, \\overrightarrow{CB}$ không cùng phương nên $\\begin{cases} \\dfrac{a + b}{2} = 0 \\\\ \\dfrac{a}{2} - b = 1 \\end{cases} \\Leftrightarrow \\begin{cases} b = -a \\\\ \\dfrac{3}{2}a = 1 \\end{cases} \\Leftrightarrow \\begin{cases} a = \\dfrac{2}{3} \\\\ b = -\\dfrac{2}{3} \\end{cases}$. Vậy $a - b = \\dfrac{2}{3} - \\left(-\\dfrac{2}{3}\\right) = \\dfrac{4}{3} \\approx 1,33$.',
        pedagogicalTip:
          'Chọn hai vectơ gốc chung là $\\overrightarrow{CA}, \\overrightarrow{CB}$ rồi đồng nhất hệ số hai vế để tìm $a, b$.',
        points: 0.5,
      },
      {
        id: 'ck1_d1_p3_q3',
        tikzType: 'ck1_d1_p3_q3',
        part: 'part3',
        number: 3,
        topic: 'Bài 11: Ứng dụng tích vô hướng tính công cơ học',
        prompt:
          'Một người dùng một lực $\\vec{F}$ có độ lớn $120\\text{ N}$ kéo một thùng hàng di chuyển trên mặt sàn nằm ngang một quãng đường dài $25\\text{ m}$. Biết phương của lực $\\vec{F}$ hợp với hướng dịch chuyển của thùng hàng một góc $30^\\circ$. Tính công sinh bởi lực $\\vec{F}$ (đơn vị: Jun, làm tròn kết quả đến hàng đơn vị).',
        acceptableAnswers: ['2598'],
        explanation:
          'Công sinh bởi lực $\\vec{F}$ là: $A = |\\vec{F}| \\cdot d \\cdot \\cos \\alpha = 120 \\cdot 25 \\cdot \\cos 30^\\circ = 3000 \\cdot \\dfrac{\\sqrt{3}}{2} = 1500\\sqrt{3} \\approx 2598\\text{ (J)}$.',
        pedagogicalTip:
          'Công thức tính công của lực không đổi: $A = \\vec{F} \\cdot \\vec{d} = F \\cdot d \\cdot \\cos(\\vec{F}, \\vec{d})$.',
        points: 0.5,
      },
      {
        id: 'ck1_d1_p3_q4',
        part: 'part3',
        number: 4,
        topic: 'Bài 13: Số trung bình từ bảng tần số',
        prompt:
          'Kết quả khảo sát điểm kiểm tra môn Toán của $40$ học sinh lớp 10B được thống kê trong bảng tần số sau:\n$$\\begin{array}{|c|c|c|c|c|c|c|} \\hline \\textbf{Điểm} & 5 & 6 & 7 & 8 & 9 & 10 \\\\ \\hline \\textbf{Số học sinh} & 3 & 7 & 12 & 10 & 6 & 2 \\\\ \\hline \\end{array}$$\nTính điểm trung bình của $40$ học sinh lớp 10B (kết quả viết dưới dạng số thập phân).',
        acceptableAnswers: ['7,375', '7.375', '59/8'],
        explanation:
          'Điểm trung bình của $40$ học sinh lớp 10B là: $\\bar{x} = \\dfrac{5 \\cdot 3 + 6 \\cdot 7 + 7 \\cdot 12 + 8 \\cdot 10 + 9 \\cdot 6 + 10 \\cdot 2}{40} = \\dfrac{15 + 42 + 84 + 80 + 54 + 20}{40} = \\dfrac{295}{40} = 7,375$.',
        pedagogicalTip:
          'Lấy tổng các tích (Điểm $\\times$ Số học sinh) rồi chia cho tổng số học sinh ($40$).',
        points: 0.5,
      },
    ],
    part4: [
      {
        id: 'ck1_d1_p4_q1',
        tikzType: 'ck1_d1_p4_q1',
        part: 'part4',
        number: 1,
        topic: 'Bài 8: Biến đổi tổng và hiệu nhiều vectơ',
        problemStatement:
          'Cho ngũ giác $ABCDE$. Tính: $\\overrightarrow{AB} + \\overrightarrow{BC} + \\overrightarrow{AD} - \\overrightarrow{AC} + \\overrightarrow{BE} - \\overrightarrow{BD}$.',
        conclusionTarget: 'Rút gọn biểu thức vectơ về một vectơ duy nhất.',
        steps: [
          {
            id: 'ck1_d1_p4_q1_s1',
            originalIndex: 1,
            content:
              'Nhóm các cặp vectơ thuận tiện theo quy tắc ba điểm và quy tắc hiệu: $P = (\\overrightarrow{AB} + \\overrightarrow{BC}) - \\overrightarrow{AC} + \\overrightarrow{AD} + (\\overrightarrow{BE} - \\overrightarrow{BD})$.',
            roleDescription: 'Nhóm các hạng tử để áp dụng quy tắc cộng và trừ vectơ',
          },
          {
            id: 'ck1_d1_p4_q1_s2',
            originalIndex: 2,
            content:
              'Áp dụng quy tắc ba điểm: $\\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}$, suy ra $(\\overrightarrow{AB} + \\overrightarrow{BC}) - \\overrightarrow{AC} = \\overrightarrow{AC} - \\overrightarrow{AC} = \\overrightarrow{0}$.',
            roleDescription: 'Thu gọn nhóm thứ nhất thành vectơ-không',
          },
          {
            id: 'ck1_d1_p4_q1_s3',
            originalIndex: 3,
            content:
              'Áp dụng quy tắc hiệu hai vectơ chung gốc $B$: $\\overrightarrow{BE} - \\overrightarrow{BD} = \\overrightarrow{DE}$.',
            roleDescription: 'Thu gọn hiệu hai vectơ chung gốc',
          },
          {
            id: 'ck1_d1_p4_q1_s4',
            originalIndex: 4,
            content:
              'Cộng các kết quả vừa thu gọn: $P = \\overrightarrow{0} + \\overrightarrow{AD} + \\overrightarrow{DE} = \\overrightarrow{AE}$. Vậy kết quả của biểu thức là $\\overrightarrow{AE}$.',
            roleDescription: 'Áp dụng quy tắc ba điểm lần cuối và kết luận',
          },
        ],
        pedagogicalTip:
          'Với hiệu hai vectơ chung gốc $\\overrightarrow{BE} - \\overrightarrow{BD}$, kết quả đi từ điểm cuối vectơ trừ ($D$) đến điểm cuối vectơ bị trừ ($E$), tức $\\overrightarrow{DE}$.',
        teacherAnalysis:
          'Bài tập rèn luyện sự linh hoạt khi phối hợp quy tắc cộng ba điểm và quy tắc hiệu vectơ.',
        points: 0.75,
      },
      {
        id: 'ck1_d1_p4_q2',
        tikzType: 'ck1_d1_p4_q2',
        part: 'part4',
        number: 2,
        topic: 'Bài 8 & 11: Tổng hợp hai lực đồng quy',
        problemStatement:
          'Cho hai lực $\\vec{F}_1$ và $\\vec{F}_2$ có chung điểm đặt $O$ và tạo với nhau một góc $60^\\circ$. Biết cường độ của lực $\\vec{F}_1$ bằng $60\\text{ N}$ và cường độ của lực $\\vec{F}_2$ bằng $100\\text{ N}$. Tính cường độ hợp lực của hai lực trên (làm tròn kết quả đến hàng đơn vị theo đơn vị Niutơn).',
        conclusionTarget: 'Tính được cường độ hợp lực $|\\vec{F}| = |\\vec{F}_1 + \\vec{F}_2| = ?\\text{ (N)}$.',
        steps: [
          {
            id: 'ck1_d1_p4_q2_s1',
            originalIndex: 1,
            content:
              'Gọi $\\vec{F} = \\vec{F}_1 + \\vec{F}_2$ là hợp lực của hai lực $\\vec{F}_1$ và $\\vec{F}_2$. Bình phương vô hướng hai vế ta có: $|\\vec{F}|^2 = (\\vec{F}_1 + \\vec{F}_2)^2 = |\\vec{F}_1|^2 + |\\vec{F}_2|^2 + 2\\vec{F}_1 \\cdot \\vec{F}_2$.',
            roleDescription: 'Thiết lập công thức bình phương độ dài hợp lực',
          },
          {
            id: 'ck1_d1_p4_q2_s2',
            originalIndex: 2,
            content:
              'Áp dụng định nghĩa tích vô hướng với góc xen giữa $60^\\circ$: $\\vec{F}_1 \\cdot \\vec{F}_2 = |\\vec{F}_1| \\cdot |\\vec{F}_2| \\cdot \\cos 60^\\circ = 60 \\cdot 100 \\cdot \\dfrac{1}{2} = 3000$.',
            roleDescription: 'Tính tích vô hướng của hai vectơ lực',
          },
          {
            id: 'ck1_d1_p4_q2_s3',
            originalIndex: 3,
            content:
              'Thay số vào công thức tính $|\\vec{F}|^2$: $|\\vec{F}|^2 = 60^2 + 100^2 + 2 \\cdot 3000 = 3600 + 10000 + 6000 = 19600$.',
            roleDescription: 'Tính bình phương cường độ hợp lực',
          },
          {
            id: 'ck1_d1_p4_q2_s4',
            originalIndex: 4,
            content:
              'Lấy căn bậc hai: $|\\vec{F}| = \\sqrt{19600} = 140\\text{ (N)}$. Vậy cường độ hợp lực của hai lực trên là $140\\text{ N}$.',
            roleDescription: 'Tìm cường độ hợp lực và kết luận',
          },
        ],
        pedagogicalTip:
          'Công thức tính nhanh độ lớn hợp lực: $F = \\sqrt{F_1^2 + F_2^2 + 2F_1 F_2 \\cos \\alpha}$ (dấu cộng trước $2F_1 F_2 \\cos \\alpha$).',
        teacherAnalysis:
          'Bài toán liên môn Toán – Vật lí ứng dụng tích vô hướng và quy tắc hình bình hành.',
        points: 0.75,
      },
      {
        id: 'ck1_d1_p4_q3',
        tikzType: 'ck1_d1_p4_q3',
        part: 'part4',
        number: 3,
        topic: 'Bài 11: Tìm tọa độ điểm để tam giác vuông bằng tích vô hướng',
        problemStatement:
          'Trong mặt phẳng tọa độ $Oxy$, cho hai điểm $A(1; 4)$ và $B(4; 1)$. Tìm tọa độ điểm $E$ trên trục $Ox$ để tam giác $ABE$ vuông tại $A$.',
        conclusionTarget: 'Xác định tọa độ điểm $E(x; 0)$ thỏa mãn $\\triangle ABE$ vuông tại $A$.',
        steps: [
          {
            id: 'ck1_d1_p4_q3_s1',
            originalIndex: 1,
            content:
              'Vì điểm $E$ nằm trên trục hoành $Ox$ nên tọa độ của điểm $E$ có dạng $E(x; 0)$ với $x \\in \\mathbb{R}$.',
            roleDescription: 'Tham số hóa tọa độ điểm E thuộc trục Ox',
          },
          {
            id: 'ck1_d1_p4_q3_s2',
            originalIndex: 2,
            content:
              'Tính tọa độ các vectơ cạnh góc vuông xuất phát từ $A$: $\\overrightarrow{AB} = (4 - 1;\\ 1 - 4) = (3; -3)$ và $\\overrightarrow{AE} = (x - 1;\\ 0 - 4) = (x - 1; -4)$.',
            roleDescription: 'Xác định tọa độ hai vectơ AB và AE',
          },
          {
            id: 'ck1_d1_p4_q3_s3',
            originalIndex: 3,
            content:
              'Để tam giác $ABE$ vuông tại $A$ thì $\\overrightarrow{AB} \\perp \\overrightarrow{AE} \\Leftrightarrow \\overrightarrow{AB} \\cdot \\overrightarrow{AE} = 0 \\Leftrightarrow 3(x - 1) + (-3) \\cdot (-4) = 0$.',
            roleDescription: 'Thiết lập phương trình điều kiện vuông góc',
          },
          {
            id: 'ck1_d1_p4_q3_s4',
            originalIndex: 4,
            content:
              'Giải phương trình: $3x - 3 + 12 = 0 \\Leftrightarrow 3x = -9 \\Leftrightarrow x = -3$. Vậy tọa độ điểm cần tìm là $E(-3; 0)$.',
            roleDescription: 'Giải tìm x và kết luận tọa độ điểm E',
          },
        ],
        pedagogicalTip:
          'Điểm thuộc trục $Ox$ luôn có tung độ bằng $0$, tức $E(x; 0)$; điểm thuộc trục $Oy$ luôn có hoành độ bằng $0$, tức $E(0; y)$.',
        teacherAnalysis:
          'Kiểm tra kỹ năng chuyển điều kiện hình học vuông góc sang biểu thức tọa độ tích vô hướng.',
        points: 0.75,
      },
      {
        id: 'ck1_d1_p4_q4',
        tikzType: 'ck1_d1_p4_q4',
        part: 'part4',
        number: 4,
        topic: 'Bài 11: Tính tích vô hướng trong hình thang vuông',
        problemStatement:
          'Cho hình thang vuông $ABCD$ vuông tại $A$ và $D$ có đáy lớn $CD = 6$, đáy nhỏ $AB = 3$ và đường cao $AD = 4$. Gọi $M$ là trung điểm của cạnh $AD$. Tính tích vô hướng $\\overrightarrow{MB} \\cdot \\overrightarrow{MC}$.',
        conclusionTarget: 'Tính được giá trị tích vô hướng $\\overrightarrow{MB} \\cdot \\overrightarrow{MC} = ?$.',
        steps: [
          {
            id: 'ck1_d1_p4_q4_s1',
            originalIndex: 1,
            content:
              'Phân tích hai vectơ $\\overrightarrow{MB}$ và $\\overrightarrow{MC}$ theo các cạnh vuông góc của hình thang: $\\overrightarrow{MB} = \\overrightarrow{MA} + \\overrightarrow{AB}$ và $\\overrightarrow{MC} = \\overrightarrow{MD} + \\overrightarrow{DC}$.',
            roleDescription: 'Chèn các đỉnh A và D để đưa về các vectơ dọc theo cạnh hình thang',
          },
          {
            id: 'ck1_d1_p4_q4_s2',
            originalIndex: 2,
            content:
              'Khai triển tích vô hướng: $\\overrightarrow{MB} \\cdot \\overrightarrow{MC} = (\\overrightarrow{MA} + \\overrightarrow{AB})(\\overrightarrow{MD} + \\overrightarrow{DC}) = \\overrightarrow{MA} \\cdot \\overrightarrow{MD} + \\overrightarrow{MA} \\cdot \\overrightarrow{DC} + \\overrightarrow{AB} \\cdot \\overrightarrow{MD} + \\overrightarrow{AB} \\cdot \\overrightarrow{DC}$.',
            roleDescription: 'Nhân phân phối tích vô hướng',
          },
          {
            id: 'ck1_d1_p4_q4_s3',
            originalIndex: 3,
            content:
              'Vì $AD \\perp AB$ và $AD \\perp DC$ nên $\\overrightarrow{MA} \\cdot \\overrightarrow{DC} = 0$ và $\\overrightarrow{AB} \\cdot \\overrightarrow{MD} = 0$. Do $M$ là trung điểm $AD$ nên $MA = MD = 2$ và $\\overrightarrow{MA}, \\overrightarrow{MD}$ ngược hướng $\\implies \\overrightarrow{MA} \\cdot \\overrightarrow{MD} = -2 \\cdot 2 = -4$.',
            roleDescription: 'Đánh giá các tích vô hướng vuông góc và ngược hướng',
          },
          {
            id: 'ck1_d1_p4_q4_s4',
            originalIndex: 4,
            content:
              'Vì $\\overrightarrow{AB}$ và $\\overrightarrow{DC}$ cùng hướng nên $\\overrightarrow{AB} \\cdot \\overrightarrow{DC} = AB \\cdot DC = 3 \\cdot 6 = 18$. Suy ra $\\overrightarrow{MB} \\cdot \\overrightarrow{MC} = -4 + 0 + 0 + 18 = 14$.',
            roleDescription: 'Tính tích vô hướng hai đáy cùng hướng và kết luận',
          },
        ],
        pedagogicalTip:
          'Ngoài cách phân tích vectơ, có thể gắn hệ trục tọa độ $D(0;0), C(6;0), A(0;4), B(3;4), M(0;2)$ để kiểm tra nhanh: $\\overrightarrow{MB} = (3; 2),\\ \\overrightarrow{MC} = (6; -2) \\implies 3 \\cdot 6 + 2 \\cdot (-2) = 14$.',
        teacherAnalysis:
          'Bài toán vận dụng cao về phân tích vectơ theo hai phương vuông góc để tính tích vô hướng rất hiệu quả.',
        points: 0.75,
      },
    ],
  },
  {
    id: 'de-ck1-02',
    title: 'đề ôn ck1 02',
    subtitle:
      'Đề ôn tập Cuối học kì I — Năm học 2026–2027 (Mệnh đề, Tập hợp, Hệ thức lượng, Vectơ, Tọa độ Oxy, Thống kê)',
    grade: 10,
    durationMinutes: 90,
    totalPoints: 10,
    description:
      'Đề ôn CK1 02 gồm 4 phần chuẩn cấu trúc: Phần I (12 câu trắc nghiệm nhiều phương án - 3,0 điểm), Phần II (2 câu Đúng/Sai - 2,0 điểm), Phần III (4 câu trả lời ngắn - 2,0 điểm), Phần IV (4 câu tự luận sắp xếp bước - 3,0 điểm).',
    part1: [
      {
        id: 'ck1_d2_p1_q1',
        part: 'part1',
        number: 1,
        topic: 'Bài 1: Mệnh đề toán học',
        prompt: 'Trong các câu sau, câu nào là một mệnh đề **đúng**?',
        options: [
          { key: 'A', content: '$\\pi$ là một số hữu tỉ.' },
          { key: 'B', content: 'Tổng hai cạnh của một tam giác nhỏ hơn cạnh thứ ba.' },
          { key: 'C', content: 'Phương trình $x^2 + 1 = 0$ vô nghiệm trên tập số thực $\\mathbb{R}$.' },
          { key: 'D', content: 'Số $15$ là số nguyên tố.' },
        ],
        correctAnswer: 'C',
        explanation:
          'Với mọi $x \\in \\mathbb{R}$, ta luôn có $x^2 \\ge 0 \\implies x^2 + 1 \\ge 1 > 0$, nên phương trình $x^2 + 1 = 0$ vô nghiệm trên $\\mathbb{R}$. Do đó C là mệnh đề đúng. A sai ($\\pi$ là số vô tỉ), B sai (tổng hai cạnh luôn lớn hơn cạnh thứ ba), D sai ($15 = 3 \\cdot 5$ là hợp số).',
        pedagogicalTip:
          'Kiểm tra tính đúng/sai của từng khẳng định toán học cơ bản trước khi chọn.',
        points: 0.25,
      },
      {
        id: 'ck1_d2_p1_q2',
        part: 'part1',
        number: 2,
        topic: 'Bài 2: Liệt kê phần tử tập hợp số nguyên',
        prompt:
          'Cho tập hợp $X = \\{x \\in \\mathbb{Z} \\mid (x^2 - 1)(2x - 3) = 0\\}$. Số phần tử của tập hợp $X$ là:',
        options: [
          { key: 'A', content: '$1$.' },
          { key: 'B', content: '$2$.' },
          { key: 'C', content: '$3$.' },
          { key: 'D', content: '$0$.' },
        ],
        correctAnswer: 'B',
        explanation:
          'Giải phương trình $(x^2 - 1)(2x - 3) = 0 \\Leftrightarrow \\left[\\begin{aligned} x &= 1 \\\\ x &= -1 \\\\ x &= \\dfrac{3}{2} \\end{aligned}\\right.$. Vì $x \\in \\mathbb{Z}$ nên loại $x = \\dfrac{3}{2}$, suy ra $X = \\{-1; 1\}$ có $2$ phần tử.',
        pedagogicalTip:
          'Luôn đối chiếu nghiệm tìm được với tập số cho trước ($\\mathbb{N}, \\mathbb{Z}, \\mathbb{Q}, \\mathbb{R}$).',
        points: 0.25,
      },
      {
        id: 'ck1_d2_p1_q3',
        part: 'part1',
        number: 3,
        topic: 'Bài 6: Hệ quả định lí cosin trong tam giác',
        prompt:
          'Cho tam giác $ABC$ có $BC = a,\\ AC = b,\\ AB = c$. Mệnh đề nào sau đây đúng?',
        options: [
          { key: 'A', content: '$\\cos A = \\dfrac{b^2 + c^2 - a^2}{2bc}$.' },
          { key: 'B', content: '$\\cos A = \\dfrac{a^2 + c^2 - b^2}{2ac}$.' },
          { key: 'C', content: '$\\cos A = \\dfrac{b^2 + c^2 + a^2}{2bc}$.' },
          { key: 'D', content: '$\\cos A = \\dfrac{b^2 + c^2 - a^2}{bc}$.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Theo hệ quả định lí cosin trong tam giác $ABC$, ta có $\\cos A = \\dfrac{b^2 + c^2 - a^2}{2bc}$.',
        pedagogicalTip:
          'Muốn tính $\\cos A$ thì trên tử trừ đi bình phương cạnh đối diện $a^2$, dưới mẫu là $2$ lần tích hai cạnh kề $2bc$.',
        points: 0.25,
      },
      {
        id: 'ck1_d2_p1_q4',
        tikzType: 'ck1_d2_p1_q4',
        part: 'part1',
        number: 4,
        topic: 'Bài 6: Định lí sin trong tam giác',
        prompt:
          'Cho tam giác $ABC$ có $\\widehat{B} = 45^\\circ,\\ \\widehat{C} = 60^\\circ$ và cạnh $AB = 6\\sqrt{2}$. Độ dài cạnh $AC$ bằng:',
        options: [
          { key: 'A', content: '$4\\sqrt{3}$.' },
          { key: 'B', content: '$6\\sqrt{3}$.' },
          { key: 'C', content: '$3\\sqrt{6}$.' },
          { key: 'D', content: '$12$.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Áp dụng định lí sin trong tam giác $ABC$: $\\dfrac{AC}{\\sin B} = \\dfrac{AB}{\\sin C} \\implies AC = \\dfrac{AB \\cdot \\sin B}{\\sin C} = \\dfrac{6\\sqrt{2} \\cdot \\sin 45^\\circ}{\\sin 60^\\circ} = \\dfrac{6\\sqrt{2} \\cdot \\frac{\\sqrt{2}}{2}}{\\frac{\\sqrt{3}}{2}} = \\dfrac{12}{\\sqrt{3}} = 4\\sqrt{3}$.',
        pedagogicalTip:
          'Cạnh $AC$ đối diện góc $B$, cạnh $AB$ đối diện góc $C$ nên lập ngay tỉ lệ $\\frac{AC}{\\sin B} = \\frac{AB}{\\sin C}$.',
        points: 0.25,
      },
      {
        id: 'ck1_d2_p1_q5',
        tikzType: 'ck1_d2_p1_q5',
        part: 'part1',
        number: 5,
        topic: 'Bài 7: Hai vectơ cùng phương',
        prompt:
          'Cho hình bình hành $ABCD$. Có bao nhiêu vectơ khác vectơ-không cùng phương với vectơ $\\overrightarrow{AB}$ có điểm đầu và điểm cuối là các đỉnh của hình bình hành đã cho?',
        options: [
          { key: 'A', content: '$2$.' },
          { key: 'B', content: '$3$.' },
          { key: 'C', content: '$4$.' },
          { key: 'D', content: '$6$.' },
        ],
        correctAnswer: 'C',
        explanation:
          'Trong hình bình hành $ABCD$, hai đường thẳng $AB$ và $CD$ song song với nhau. Các vectơ khác $\\overrightarrow{0}$ có điểm đầu và điểm cuối là các đỉnh của hình bình hành và có giá song song hoặc trùng với đường thẳng $AB$ gồm $4$ vectơ: $\\overrightarrow{AB},\\ \\overrightarrow{BA},\\ \\overrightarrow{CD},\\ \\overrightarrow{DC}$.',
        pedagogicalTip:
          'Đề hỏi các vectơ khác $\\overrightarrow{0}$ cùng phương với $\\overrightarrow{AB}$ (không yêu cầu khác $\\overrightarrow{AB}$) nên tính cả chính $\\overrightarrow{AB}$, tổng cộng có $4$ vectơ.',
        points: 0.25,
      },
      {
        id: 'ck1_d2_p1_q6',
        tikzType: 'ck1_d2_p1_q6',
        part: 'part1',
        number: 6,
        topic: 'Bài 9: Quy tắc trung điểm của vectơ',
        prompt:
          'Cho tam giác $ABC$ có $I$ là trung điểm của cạnh $BC$ và $M$ là điểm tùy ý. Khẳng định nào sau đây đúng?',
        options: [
          { key: 'A', content: '$\\overrightarrow{MA} + \\overrightarrow{MB} = 2\\overrightarrow{MI}$.' },
          { key: 'B', content: '$\\overrightarrow{MB} + \\overrightarrow{MC} = 2\\overrightarrow{MI}$.' },
          { key: 'C', content: '$\\overrightarrow{MB} - \\overrightarrow{MC} = 2\\overrightarrow{MI}$.' },
          { key: 'D', content: '$\\overrightarrow{IB} - \\overrightarrow{IC} = \\overrightarrow{0}$.' },
        ],
        correctAnswer: 'B',
        explanation:
          'Vì $I$ là trung điểm của đoạn thẳng $BC$ nên với điểm $M$ bất kỳ ta luôn có quy tắc trung điểm: $\\overrightarrow{MB} + \\overrightarrow{MC} = 2\\overrightarrow{MI}$.',
        pedagogicalTip:
          'Với trung điểm $I$ của $BC$, hai đẳng thức chuẩn là $\\overrightarrow{IB} + \\overrightarrow{IC} = \\overrightarrow{0}$ và $\\overrightarrow{MB} + \\overrightarrow{MC} = 2\\overrightarrow{MI}$.',
        points: 0.25,
      },
      {
        id: 'ck1_d2_p1_q7',
        part: 'part1',
        number: 7,
        topic: 'Bài 10: Tọa độ vectơ từ hai điểm',
        prompt:
          'Trong mặt phẳng tọa độ $Oxy$, cho hai điểm $A(-2; 3)$ và $B(4; -1)$. Tọa độ của vectơ $\\overrightarrow{AB}$ là:',
        options: [
          { key: 'A', content: '$(6; -4)$.' },
          { key: 'B', content: '$(-6; 4)$.' },
          { key: 'C', content: '$(2; 2)$.' },
          { key: 'D', content: '$(1; 1)$.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Ta có $\\overrightarrow{AB} = (x_B - x_A;\\ y_B - y_A) = (4 - (-2);\\ -1 - 3) = (6; -4)$.',
        pedagogicalTip:
          'Tọa độ vectơ $\\overrightarrow{AB}$ bằng tọa độ điểm cuối $B$ trừ đi tọa độ điểm đầu $A$.',
        points: 0.25,
      },
      {
        id: 'ck1_d2_p1_q8',
        part: 'part1',
        number: 8,
        topic: 'Bài 10: Độ dài của vectơ trong mặt phẳng tọa độ',
        prompt:
          'Trong mặt phẳng tọa độ $Oxy$, cho vectơ $\\vec{v} = (-6; 8)$. Độ dài của vectơ $\\vec{v}$ bằng:',
        options: [
          { key: 'A', content: '$10$.' },
          { key: 'B', content: '$14$.' },
          { key: 'C', content: '$2$.' },
          { key: 'D', content: '$100$.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Độ dài của vectơ $\\vec{v} = (-6; 8)$ là $|\\vec{v}| = \\sqrt{(-6)^2 + 8^2} = \\sqrt{36 + 64} = \\sqrt{100} = 10$.',
        pedagogicalTip:
          'Đừng quên lấy căn bậc hai sau khi tính $x^2 + y^2$.',
        points: 0.25,
      },
      {
        id: 'ck1_d2_p1_q9',
        part: 'part1',
        number: 9,
        topic: 'Bài 10: Tọa độ trọng tâm của tam giác',
        prompt:
          'Trong mặt phẳng tọa độ $Oxy$, cho ba điểm $M(2; -1),\\ N(0; 5)$ và $P(-5; 2)$. Tọa độ trọng tâm $G$ của tam giác $MNP$ là:',
        options: [
          { key: 'A', content: '$G(-1; 2)$.' },
          { key: 'B', content: '$G(-3; 6)$.' },
          { key: 'C', content: '$G(1; -2)$.' },
          { key: 'D', content: '$G(-1; -2)$.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Tọa độ trọng tâm $G$ của tam giác $MNP$ là: $x_G = \\dfrac{2 + 0 + (-5)}{3} = -1$, $y_G = \\dfrac{-1 + 5 + 2}{3} = 2$. Vậy $G(-1; 2)$.',
        pedagogicalTip:
          'Trọng tâm $G$ có tọa độ bằng trung bình cộng tọa độ ba đỉnh (chia $3$).',
        points: 0.25,
      },
      {
        id: 'ck1_d2_p1_q10',
        tikzType: 'ck1_d2_p1_q10',
        part: 'part1',
        number: 10,
        topic: 'Bài 11: Tích vô hướng của hai vectơ trong tam giác vuông',
        prompt:
          'Cho tam giác $ABC$ vuông tại $A$ có $AB = 3$ và $BC = 5$. Giá trị của tích vô hướng $\\overrightarrow{BA} \\cdot \\overrightarrow{BC}$ bằng:',
        options: [
          { key: 'A', content: '$9$.' },
          { key: 'B', content: '$15$.' },
          { key: 'C', content: '$12$.' },
          { key: 'D', content: '$-9$.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Trong tam giác $ABC$ vuông tại $A$, góc giữa hai vectơ $\\overrightarrow{BA}$ và $\\overrightarrow{BC}$ chính là góc nhọn $\\widehat{ABC}$, với $\\cos \\widehat{ABC} = \\dfrac{BA}{BC} = \\dfrac{3}{5}$. Do đó $\\overrightarrow{BA} \\cdot \\overrightarrow{BC} = BA \\cdot BC \\cdot \\cos \\widehat{ABC} = 3 \\cdot 5 \\cdot \\dfrac{3}{5} = 9$.',
        pedagogicalTip:
          'Vì $\\triangle ABC$ vuông tại $A$ nên hình chiếu của $\\overrightarrow{BC}$ lên đường thẳng $BA$ chính là $\\overrightarrow{BA}$, suy ra $\\overrightarrow{BA} \\cdot \\overrightarrow{BC} = BA^2 = 3^2 = 9$.',
        points: 0.25,
      },
      {
        id: 'ck1_d2_p1_q11',
        part: 'part1',
        number: 11,
        topic: 'Bài 12: Sai số tương đối của phép đo',
        prompt:
          'Kết quả đo chiều dài một cây cầu được ghi là $152\\text{ m} \\pm 0,2\\text{ m}$. Sai số tương đối của phép đo này không vượt quá:',
        options: [
          { key: 'A', content: '$0,13\\%$.' },
          { key: 'B', content: '$0,2\\%$.' },
          { key: 'C', content: '$1,3\\%$.' },
          { key: 'D', content: '$0,013\\%$.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Ta có $a = 152$ và độ chính xác $d = 0,2$. Sai số tương đối của phép đo thỏa mãn: $\\delta_a \\le \\dfrac{d}{|a|} = \\dfrac{0,2}{152} \\approx 0,001316 \\approx 0,13\\%$.',
        pedagogicalTip:
          'Sai số tương đối tối đa tính bằng $\\frac{d}{|a|} \\times 100\\%$.',
        points: 0.25,
      },
      {
        id: 'ck1_d2_p1_q12',
        part: 'part1',
        number: 12,
        topic: 'Bài 14: Phương sai của mẫu số liệu',
        prompt:
          'Cho mẫu số liệu: $4;\\ 6;\\ 8;\\ 10;\\ 12$. Phương sai của mẫu số liệu trên bằng:',
        options: [
          { key: 'A', content: '$8$.' },
          { key: 'B', content: '$2\\sqrt{2}$.' },
          { key: 'C', content: '$10$.' },
          { key: 'D', content: '$40$.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Số trung bình của mẫu số liệu là $\\bar{x} = \\dfrac{4 + 6 + 8 + 10 + 12}{5} = 8$. Phương sai là: $s^2 = \\dfrac{(4 - 8)^2 + (6 - 8)^2 + (8 - 8)^2 + (10 - 8)^2 + (12 - 8)^2}{5} = \\dfrac{16 + 4 + 0 + 4 + 16}{5} = \\dfrac{40}{5} = 8$.',
        pedagogicalTip:
          'Phân biệt rõ phương sai ($s^2 = 8$) với độ lệch chuẩn ($s = \\sqrt{8} = 2\\sqrt{2}$).',
        points: 0.25,
      },
    ],
    part2: [
      {
        id: 'ck1_d2_p2_q1',
        tikzType: 'ck1_d2_p2_q1',
        part: 'part2',
        number: 1,
        topic: 'Bài 10 & 11: Tọa độ trong tam giác cân trên mặt phẳng Oxy',
        prompt:
          'Trong mặt phẳng tọa độ $Oxy$, cho tam giác $ABC$ có $A(2; 0),\\ B(0; 4),\\ C(-2; 0)$. Xét tính đúng/sai của các khẳng định sau:',
        statements: [
          {
            id: 'a',
            label: 'a',
            statement:
              'Tọa độ của vectơ $\\overrightarrow{AB}$ là $(-2; 4)$ và tọa độ của vectơ $\\overrightarrow{AC}$ là $(-4; 0)$.',
            isCorrect: true,
            explanation:
              'Ta có $\\overrightarrow{AB} = (0 - 2;\\ 4 - 0) = (-2; 4)$ và $\\overrightarrow{AC} = (-2 - 2;\\ 0 - 0) = (-4; 0)$. Khẳng định đúng.',
          },
          {
            id: 'b',
            label: 'b',
            statement: 'Tam giác $ABC$ là tam giác cân tại đỉnh $B$.',
            isCorrect: true,
            explanation:
              'Ta tính được $BA = \\sqrt{(-2)^2 + 4^2} = 2\\sqrt{5}$ và $BC = \\sqrt{(-2 - 0)^2 + (0 - 4)^2} = \\sqrt{4 + 16} = 2\\sqrt{5}$. Do $BA = BC$ (và $AC = 4 \\ne 2\\sqrt{5}$) nên $\\triangle ABC$ cân tại $B$. Khẳng định đúng.',
          },
          {
            id: 'c',
            label: 'c',
            statement: 'Diện tích của tam giác $ABC$ bằng $8$.',
            isCorrect: true,
            explanation:
              'Hai điểm $A(2; 0)$ và $C(-2; 0)$ nằm trên trục $Ox$ nên $AC = |2 - (-2)| = 4$. Điểm $B(0; 4)$ nằm trên trục $Oy$ nên đường cao $BO \\perp AC$ có độ dài $BO = 4$. Diện tích tam giác $ABC$ là $S = \\dfrac{1}{2} \\cdot BO \\cdot AC = \\dfrac{1}{2} \\cdot 4 \\cdot 4 = 8$. Khẳng định đúng.',
          },
          {
            id: 'd',
            label: 'd',
            statement:
              'Gọi $D$ là chân đường phân giác trong kẻ từ đỉnh $B$ của tam giác $ABC$. Tọa độ điểm $D$ là $D(0; 0)$.',
            isCorrect: true,
            explanation:
              'Vì $\\triangle ABC$ cân tại $B$ nên đường phân giác trong kẻ từ đỉnh $B$ đồng thời là đường trung tuyến ứng với cạnh $AC$. Do đó $D$ là trung điểm của $AC$, suy ra $D\\left(\\dfrac{2 + (-2)}{2};\\ \\dfrac{0 + 0}{2}\\right) = (0; 0)$. Khẳng định đúng.',
          },
        ],
        pedagogicalTip:
          'Nhận xét tính đối xứng: $A(2; 0)$ và $C(-2; 0)$ đối xứng nhau qua trục $Oy$, còn $B(0; 4) \\in Oy$ nên ngay lập tức thấy $\\triangle ABC$ cân tại $B$ và $BO$ vừa là đường cao, trung tuyến, vừa là phân giác.',
      },
      {
        id: 'ck1_d2_p2_q2',
        part: 'part2',
        number: 2,
        topic: 'Bài 13 & 14: Tứ phân vị, mốt và giá trị bất thường',
        prompt:
          'Khảo sát cân nặng (đơn vị: gam) của $20$ quả trứng gà tại một trang trại chăn nuôi được kết quả như sau: $29;\\ 36;\\ 38;\\ 39;\\ 39;\\ 40;\\ 40;\\ 40;\\ 41;\\ 41;\\ 41;\\ 41;\\ 42;\\ 42;\\ 42;\\ 43;\\ 43;\\ 44;\\ 45;\\ 48$. Xét tính đúng/sai của các khẳng định sau:',
        statements: [
          {
            id: 'a',
            label: 'a',
            statement:
              'Khoảng biến thiên của mẫu số liệu trên là $19\\text{ g}$ và mốt của mẫu số liệu là $41\\text{ g}$.',
            isCorrect: true,
            explanation:
              'Ta có $R = x_{\\max} - x_{\\min} = 48 - 29 = 19\\text{ (g)}$. Giá trị $41$ xuất hiện nhiều nhất ($4$ lần) nên mốt là $M_o = 41\\text{ g}$. Khẳng định đúng.',
          },
          {
            id: 'b',
            label: 'b',
            statement:
              'Tứ phân vị thứ nhất của mẫu số liệu là $Q_1 = 39,5$; tứ phân vị thứ ba là $Q_3 = 42,5$.',
            isCorrect: true,
            explanation:
              'Mẫu có $20$ số liệu đã sắp xếp không giảm. Nửa dưới gồm $10$ số liệu đầu: $Q_1$ là trung bình cộng số thứ $5$ ($39$) và số thứ $6$ ($40$), tức $Q_1 = \\dfrac{39 + 40}{2} = 39,5$. Nửa trên gồm $10$ số liệu cuối: $Q_3$ là trung bình cộng số thứ $15$ ($42$) và số thứ $16$ ($43$), tức $Q_3 = \\dfrac{42 + 43}{2} = 42,5$. Khẳng định đúng.',
          },
          {
            id: 'c',
            label: 'c',
            statement: 'Khoảng tứ phân vị của mẫu số liệu trên là $\\Delta_Q = 3$.',
            isCorrect: true,
            explanation:
              'Khoảng tứ phân vị là $\\Delta_Q = Q_3 - Q_1 = 42,5 - 39,5 = 3$. Khẳng định đúng.',
          },
          {
            id: 'd',
            label: 'd',
            statement:
              'Trong mẫu số liệu trên có đúng hai giá trị bất thường là $29$ và $48$.',
            isCorrect: true,
            explanation:
              'Ta tính các ngưỡng phát hiện giá trị bất thường: $Q_1 - 1,5\\Delta_Q = 39,5 - 1,5 \\cdot 3 = 35$ và $Q_3 + 1,5\\Delta_Q = 42,5 + 1,5 \\cdot 3 = 47$. Trong mẫu chỉ có $29 < 35$ và $48 > 47$ nằm ngoài đoạn $[35; 47]$. Vậy có đúng hai giá trị bất thường là $29$ và $48$. Khẳng định đúng.',
          },
        ],
        pedagogicalTip:
          'Với mẫu $n = 20$ (chẵn), nửa dưới có $10$ phần tử nên $Q_1$ là trung bình cộng phần tử thứ $5$ và $6$; $Q_3$ là trung bình cộng phần tử thứ $15$ và $16$.',
      },
    ],
    part3: [
      {
        id: 'ck1_d2_p3_q1',
        tikzType: 'ck1_d2_p3_q1',
        part: 'part3',
        number: 1,
        topic: 'Bài 6: Bài toán thực tế đo chiều cao ngọn đồi',
        prompt:
          'Trên ngọn đồi có một cái tháp truyền hình cao $90\\text{ m}$. Đỉnh tháp $B$ và chân tháp $C$ lần lượt nhìn điểm $A$ ở chân đồi dưới các góc tương ứng bằng $30^\\circ$ và $60^\\circ$ so với phương thẳng đứng. Tính chiều cao $h$ của ngọn đồi (đơn vị: mét).',
        acceptableAnswers: ['45'],
        explanation:
          'Gọi $H$ là chân đường thẳng đứng hạ từ $B, C$ xuống mặt phẳng ngang đi qua $A$, khi đó $BC = 90\\text{ m},\\ CH = h$. Theo đề bài $\\widehat{ABH} = 30^\\circ$ và $\\widehat{ACH} = 60^\\circ \\implies \\widehat{ACB} = 180^\\circ - 60^\\circ = 120^\\circ$. Trong $\\triangle ABC$, ta có $\\widehat{BAC} = 180^\\circ - (30^\\circ + 120^\\circ) = 30^\\circ = \\widehat{ABC}$. Suy ra $\\triangle ABC$ cân tại $C$, nên $AC = BC = 90\\text{ m}$. Xét $\\triangle AHC$ vuông tại $H$: $h = CH = AC \\cdot \\cos 60^\\circ = 90 \\cdot \\dfrac{1}{2} = 45\\text{ (m)}$.',
        pedagogicalTip:
          'Nhận ra ngay $\\triangle ABC$ cân tại $C$ (do có hai góc $30^\\circ$) giúp tính $AC = BC = 90\\text{ m}$ cực nhanh, từ đó $h = 90 \\cos 60^\\circ = 45\\text{ m}$.',
        points: 0.5,
      },
      {
        id: 'ck1_d2_p3_q2',
        tikzType: 'ck1_d2_p3_q2',
        part: 'part3',
        number: 2,
        topic: 'Bài 9: Phân tích vectơ bằng quy tắc chèn điểm',
        prompt:
          'Cho tam giác $ABC$, điểm $I$ thỏa mãn: $5\\overrightarrow{MA} = 2\\overrightarrow{MB}$ thì $\\overrightarrow{IA} = m\\overrightarrow{IM} + n\\overrightarrow{IB}$. Tính $m \\cdot n$ (làm tròn kết quả đến hàng phần trăm).',
        acceptableAnswers: ['0,24', '0.24', '6/25'],
        explanation:
          'Chèn điểm $I$ vào hai vế của đẳng thức $5\\overrightarrow{MA} = 2\\overrightarrow{MB}$ theo quy tắc hiệu: $5(\\overrightarrow{IA} - \\overrightarrow{IM}) = 2(\\overrightarrow{IB} - \\overrightarrow{IM}) \\Leftrightarrow 5\\overrightarrow{IA} - 5\\overrightarrow{IM} = 2\\overrightarrow{IB} - 2\\overrightarrow{IM} \\Leftrightarrow 5\\overrightarrow{IA} = 3\\overrightarrow{IM} + 2\\overrightarrow{IB} \\Leftrightarrow \\overrightarrow{IA} = \\dfrac{3}{5}\\overrightarrow{IM} + \\dfrac{2}{5}\\overrightarrow{IB}$. Do đó $m = \\dfrac{3}{5} = 0,6$ và $n = \\dfrac{2}{5} = 0,4$. Suy ra $m \\cdot n = 0,6 \\cdot 0,4 = 0,24$.',
        pedagogicalTip:
          'Khi cần chuyển sang các vectơ chung gốc $I$, chỉ cần thay $\\overrightarrow{MA} = \\overrightarrow{IA} - \\overrightarrow{IM}$ và $\\overrightarrow{MB} = \\overrightarrow{IB} - \\overrightarrow{IM}$.',
        points: 0.5,
      },
      {
        id: 'ck1_d2_p3_q3',
        tikzType: 'ck1_d2_p3_q3',
        part: 'part3',
        number: 3,
        topic: 'Bài 11: Tính công sinh bởi lực không đổi',
        prompt:
          'Một vật chịu tác dụng của một lực không đổi $\\vec{F}$ có độ lớn $60\\text{ N}$ chuyển động thẳng trên mặt phẳng ngang một đoạn đường $s = 50\\text{ m}$. Biết góc tạo bởi vectơ lực $\\vec{F}$ và vectơ độ dịch chuyển $\\vec{s}$ bằng $45^\\circ$. Tính công sinh ra bởi lực $\\vec{F}$ (đơn vị: Jun, làm tròn kết quả đến hàng đơn vị).',
        acceptableAnswers: ['2121'],
        explanation:
          'Công sinh ra bởi lực $\\vec{F}$ là: $A = \\vec{F} \\cdot \\vec{s} = |\\vec{F}| \\cdot |\\vec{s}| \\cdot \\cos 45^\\circ = 60 \\cdot 50 \\cdot \\dfrac{\\sqrt{2}}{2} = 1500\\sqrt{2} \\approx 2121\\text{ (J)}$.',
        pedagogicalTip:
          'Áp dụng công thức $A = F \\cdot s \\cdot \\cos \\alpha$ với $\\cos 45^\\circ = \\frac{\\sqrt{2}}{2}$.',
        points: 0.5,
      },
      {
        id: 'ck1_d2_p3_q4',
        part: 'part3',
        number: 4,
        topic: 'Bài 13: Tính số trung bình từ bảng tần số',
        prompt:
          'Bảng sau đây thống kê số lượng đơn hàng giao được mỗi ngày của một nhân viên giao hàng trong $25$ ngày làm việc:\n$$\\begin{array}{|c|c|c|c|c|c|} \\hline \\textbf{Số đơn hàng} & 35 & 40 & 45 & 50 & 55 \\\\ \\hline \\textbf{Số ngày} & 3 & 5 & 8 & 6 & 3 \\\\ \\hline \\end{array}$$\nTính số đơn hàng trung bình mỗi ngày của nhân viên giao hàng đó.',
        acceptableAnswers: ['45,2', '45.2', '226/5'],
        explanation:
          'Số đơn hàng trung bình mỗi ngày là: $\\bar{x} = \\dfrac{35 \\cdot 3 + 40 \\cdot 5 + 45 \\cdot 8 + 50 \\cdot 6 + 55 \\cdot 3}{25} = \\dfrac{105 + 200 + 360 + 300 + 165}{25} = \\dfrac{1130}{25} = 45,2$.',
        pedagogicalTip:
          'Kiểm tra tổng tần số $3 + 5 + 8 + 6 + 3 = 25$ ngày trước khi tính trung bình cộng.',
        points: 0.5,
      },
    ],
    part4: [
      {
        id: 'ck1_d2_p4_q1',
        tikzType: 'ck1_d2_p4_q1',
        part: 'part4',
        number: 1,
        topic: 'Bài 8 & 9: Rút gọn biểu thức vectơ trong hình bình hành',
        problemStatement:
          'Cho hình bình hành $ABCD$ có tâm $O$. Tính: $\\overrightarrow{AB} + \\overrightarrow{AC} + \\overrightarrow{AD} + \\overrightarrow{OC} - 4\\overrightarrow{AO} - \\overrightarrow{OD}$.',
        conclusionTarget: 'Rút gọn biểu thức đã cho về một vectơ cạnh của hình bình hành.',
        steps: [
          {
            id: 'ck1_d2_p4_q1_s1',
            originalIndex: 1,
            content:
              'Vì $ABCD$ là hình bình hành nên theo quy tắc hình bình hành ta có: $\\overrightarrow{AB} + \\overrightarrow{AD} = \\overrightarrow{AC}$.',
            roleDescription: 'Áp dụng quy tắc hình bình hành thu gọn tổng hai cạnh kề',
          },
          {
            id: 'ck1_d2_p4_q1_s2',
            originalIndex: 2,
            content:
              'Do $O$ là tâm hình bình hành nên $O$ là trung điểm đường chéo $AC$, suy ra $\\overrightarrow{AC} = 2\\overrightarrow{AO}$, từ đó $\\overrightarrow{AB} + \\overrightarrow{AC} + \\overrightarrow{AD} = 2\\overrightarrow{AC} = 4\\overrightarrow{AO}$.',
            roleDescription: 'Biểu diễn 2 lần đường chéo AC theo vectơ AO',
          },
          {
            id: 'ck1_d2_p4_q1_s3',
            originalIndex: 3,
            content:
              'Thay vào biểu thức cần tính: $P = (4\\overrightarrow{AO} - 4\\overrightarrow{AO}) + (\\overrightarrow{OC} - \\overrightarrow{OD}) = \\overrightarrow{0} + (\\overrightarrow{OC} - \\overrightarrow{OD})$.',
            roleDescription: 'Triệt tiêu 4 lần vectơ AO',
          },
          {
            id: 'ck1_d2_p4_q1_s4',
            originalIndex: 4,
            content:
              'Áp dụng quy tắc hiệu hai vectơ chung gốc $O$: $\\overrightarrow{OC} - \\overrightarrow{OD} = \\overrightarrow{DC}$. Vậy kết quả của biểu thức là $\\overrightarrow{DC}$ (hoặc $\\overrightarrow{AB}$).',
            roleDescription: 'Thu gọn hiệu cuối cùng và kết luận',
          },
        ],
        pedagogicalTip:
          'Trong hình bình hành $ABCD$, ta luôn có $\\overrightarrow{DC} = \\overrightarrow{AB}$, nên kết quả ghi $\\overrightarrow{DC}$ hay $\\overrightarrow{AB}$ đều tương đương nhau.',
        teacherAnalysis:
          'Bài tập kết hợp quy tắc hình bình hành, tính chất trung điểm đường chéo và quy tắc hiệu vectơ.',
        points: 0.75,
      },
      {
        id: 'ck1_d2_p4_q2',
        tikzType: 'ck1_d2_p4_q2',
        part: 'part4',
        number: 2,
        topic: 'Bài 8 & 11: Cân bằng của ba lực đồng quy',
        problemStatement:
          'Một ô tô đứng yên trên mặt đường nằm ngang dưới tác dụng của ba lực $\\vec{F}_1, \\vec{F}_2, \\vec{F}_3$ nằm trong cùng một mặt phẳng tại điểm $O$. Biết cường độ của hai lực $\\vec{F}_1$ và $\\vec{F}_2$ đều bằng $25\\text{ N}$ và góc tạo bởi hai vectơ lực $\\vec{F}_1, \\vec{F}_2$ bằng $60^\\circ$. Tính cường độ của lực $\\vec{F}_3$ (làm tròn kết quả đến hàng phần mười theo đơn vị Niutơn).',
        conclusionTarget: 'Tính được cường độ lực cân bằng $|\\vec{F}_3| = ?\\text{ (N)}$.',
        steps: [
          {
            id: 'ck1_d2_p4_q2_s1',
            originalIndex: 1,
            content:
              'Vì ô tô ở trạng thái đứng yên (cân bằng) dưới tác dụng của ba lực nên $\\vec{F}_1 + \\vec{F}_2 + \\vec{F}_3 = \\overrightarrow{0} \\implies \\vec{F}_3 = -(\\vec{F}_1 + \\vec{F}_2)$, do đó $|\\vec{F}_3| = |\\vec{F}_1 + \\vec{F}_2|$.',
            roleDescription: 'Thiết lập điều kiện cân bằng của ba lực đồng quy',
          },
          {
            id: 'ck1_d2_p4_q2_s2',
            originalIndex: 2,
            content:
              'Tính bình phương độ dài hợp lực của $\\vec{F}_1$ và $\\vec{F}_2$: $|\\vec{F}_3|^2 = |\\vec{F}_1 + \\vec{F}_2|^2 = |\\vec{F}_1|^2 + |\\vec{F}_2|^2 + 2|\\vec{F}_1|\\cdot|\\vec{F}_2|\\cdot\\cos 60^\\circ$.',
            roleDescription: 'Bình phương hai vế theo công thức tích vô hướng',
          },
          {
            id: 'ck1_d2_p4_q2_s3',
            originalIndex: 3,
            content:
              'Thay $|\\vec{F}_1| = |\\vec{F}_2| = 25\\text{ N}$ và $\\cos 60^\\circ = \\dfrac{1}{2}$: $|\\vec{F}_3|^2 = 25^2 + 25^2 + 2 \\cdot 25 \\cdot 25 \\cdot \\dfrac{1}{2} = 625 + 625 + 625 = 1875$.',
            roleDescription: 'Thay số và tính giá trị bình phương cường độ',
          },
          {
            id: 'ck1_d2_p4_q2_s4',
            originalIndex: 4,
            content:
              'Lấy căn bậc hai: $|\\vec{F}_3| = \\sqrt{1875} = 25\\sqrt{3} \\approx 43,3\\text{ (N)}$. Vậy cường độ của lực $\\vec{F}_3$ xấp xỉ $43,3\\text{ N}$.',
            roleDescription: 'Khai căn, làm tròn đến hàng phần mười và kết luận',
          },
        ],
        pedagogicalTip:
          'Khi hai lực có cùng độ lớn $F_0$ và hợp nhau góc $60^\\circ$, hợp lực có độ lớn luôn bằng $F_0\\sqrt{3} = 25\\sqrt{3} \\approx 43,3\\text{ N}$.',
        teacherAnalysis:
          'Bài toán thực tế chuẩn SGK về điều kiện cân bằng $\\vec{F}_1 + \\vec{F}_2 + \\vec{F}_3 = \\overrightarrow{0}$.',
        points: 0.75,
      },
      {
        id: 'ck1_d2_p4_q3',
        tikzType: 'ck1_d2_p4_q3',
        part: 'part4',
        number: 3,
        topic: 'Bài 10: Bài toán cực trị độ dài tổng vectơ trên trục tọa độ',
        problemStatement:
          'Trong mặt phẳng tọa độ $Oxy$, cho tam giác $ABC$ có $A(2; 1),\\ B(-1; -2)$ và $C(3; -2)$. Tìm tọa độ điểm $M$ thuộc trục hoành $Ox$ sao cho $|\\overrightarrow{MA} + \\overrightarrow{MB} + \\overrightarrow{MC}|$ đạt giá trị nhỏ nhất.',
        conclusionTarget: 'Xác định tọa độ điểm $M \\in Ox$ để $|\\overrightarrow{MA} + \\overrightarrow{MB} + \\overrightarrow{MC}|$ nhỏ nhất.',
        steps: [
          {
            id: 'ck1_d2_p4_q3_s1',
            originalIndex: 1,
            content:
              'Gọi $G$ là trọng tâm tam giác $ABC$. Tọa độ của $G$ là: $x_G = \\dfrac{2 + (-1) + 3}{3} = \\dfrac{4}{3}$, $y_G = \\dfrac{1 + (-2) + (-2)}{3} = -1$. Vậy $G\\left(\\dfrac{4}{3}; -1\\right)$.',
            roleDescription: 'Tìm tọa độ trọng tâm G của tam giác ABC',
          },
          {
            id: 'ck1_d2_p4_q3_s2',
            originalIndex: 2,
            content:
              'Theo tính chất trọng tâm tam giác, với điểm $M$ bất kỳ ta luôn có: $\\overrightarrow{MA} + \\overrightarrow{MB} + \\overrightarrow{MC} = 3\\overrightarrow{MG}$.',
            roleDescription: 'Đưa tổng ba vectơ về một vectơ duy nhất nhờ trọng tâm G',
          },
          {
            id: 'ck1_d2_p4_q3_s3',
            originalIndex: 3,
            content:
              'Suy ra $|\\overrightarrow{MA} + \\overrightarrow{MB} + \\overrightarrow{MC}| = |3\\overrightarrow{MG}| = 3MG$. Biểu thức đạt giá trị nhỏ nhất khi và chỉ khi độ dài đoạn $MG$ nhỏ nhất.',
            roleDescription: 'Chuyển bài toán cực trị vectơ sang bài toán khoảng cách ngắn nhất',
          },
          {
            id: 'ck1_d2_p4_q3_s4',
            originalIndex: 4,
            content:
              'Vì $M$ chạy trên trục hoành $Ox$ nên $MG$ nhỏ nhất khi $M$ là hình chiếu vuông góc của $G\\left(\\dfrac{4}{3}; -1\\right)$ lên trục $Ox$. Vậy $M\\left(\\dfrac{4}{3}; 0\\right)$.',
            roleDescription: 'Xác định hình chiếu vuông góc của G lên trục Ox và kết luận',
          },
        ],
        pedagogicalTip:
          'Hình chiếu vuông góc của điểm $G(x_G; y_G)$ lên trục $Ox$ là $(x_G; 0)$, lên trục $Oy$ là $(0; y_G)$.',
        teacherAnalysis:
          'Dạng bài cực trị vectơ kinh điển: luôn chèn trọng tâm $G$ để rút gọn tổng $\\overrightarrow{MA} + \\overrightarrow{MB} + \\overrightarrow{MC} = 3\\overrightarrow{MG}$.',
        points: 0.75,
      },
      {
        id: 'ck1_d2_p4_q4',
        tikzType: 'ck1_d2_p4_q4',
        part: 'part4',
        number: 4,
        topic: 'Bài 11: Tính tích vô hướng liên quan đến đường trung tuyến trong tam giác vuông',
        problemStatement:
          'Cho tam giác $ABC$ vuông tại $A$ có $AB = a,\\ AC = 2a$ và $AM$ là đường trung tuyến ($M \\in BC$). Tính tích vô hướng $\\overrightarrow{AM} \\cdot \\overrightarrow{BC}$ theo $a$.',
        conclusionTarget: 'Tính được $\\overrightarrow{AM} \\cdot \\overrightarrow{BC} = ?$ theo $a$.',
        steps: [
          {
            id: 'ck1_d2_p4_q4_s1',
            originalIndex: 1,
            content:
              'Vì $AM$ là đường trung tuyến của tam giác $ABC$ nên $M$ là trung điểm của cạnh $BC$, suy ra $\\overrightarrow{AM} = \\dfrac{1}{2}(\\overrightarrow{AB} + \\overrightarrow{AC})$.',
            roleDescription: 'Biểu diễn vectơ đường trung tuyến AM theo hai cạnh góc vuông',
          },
          {
            id: 'ck1_d2_p4_q4_s2',
            originalIndex: 2,
            content:
              'Áp dụng quy tắc hiệu hai vectơ chung gốc $A$ cho cạnh huyền $BC$: $\\overrightarrow{BC} = \\overrightarrow{AC} - \\overrightarrow{AB}$.',
            roleDescription: 'Biểu diễn vectơ BC theo hai cạnh góc vuông',
          },
          {
            id: 'ck1_d2_p4_q4_s3',
            originalIndex: 3,
            content:
              'Nhân tích vô hướng hai vectơ vừa biểu diễn: $\\overrightarrow{AM} \\cdot \\overrightarrow{BC} = \\dfrac{1}{2}(\\overrightarrow{AC} + \\overrightarrow{AB}) \\cdot (\\overrightarrow{AC} - \\overrightarrow{AB}) = \\dfrac{1}{2}(|\\overrightarrow{AC}|^2 - |\\overrightarrow{AB}|^2) = \\dfrac{1}{2}(AC^2 - AB^2)$.',
            roleDescription: 'Áp dụng hằng đẳng thức tích vô hướng để rút gọn',
          },
          {
            id: 'ck1_d2_p4_q4_s4',
            originalIndex: 4,
            content:
              'Thay $AB = a$ và $AC = 2a$ vào kết quả: $\\overrightarrow{AM} \\cdot \\overrightarrow{BC} = \\dfrac{1}{2}\\big((2a)^2 - a^2\\big) = \\dfrac{1}{2}(4a^2 - a^2) = \\dfrac{3}{2}a^2$.',
            roleDescription: 'Thay độ dài các cạnh theo a và kết luận',
          },
        ],
        pedagogicalTip:
          'Công thức đáng nhớ cho mọi tam giác $ABC$ có trung tuyến $AM$: $\\overrightarrow{AM} \\cdot \\overrightarrow{BC} = \\frac{1}{2}(AC^2 - AB^2)$ (không cần dùng tới góc vuông tại $A$!).',
        teacherAnalysis:
          'Bài tập giúp học sinh nhận ra sức mạnh của hằng đẳng thức $(\\vec{u} + \\vec{v})(\\vec{u} - \\vec{v}) = |\\vec{u}|^2 - |\\vec{v}|^2$.',
        points: 0.75,
      },
    ],
  },
  {
    id: 'de-ck1-03',
    title: 'đề ôn ck1 03',
    subtitle:
      'Đề ôn tập Cuối học kì I — Toán 10 (Mệnh đề, Tập hợp, Hệ thức lượng, Vectơ, Tọa độ Oxy, Thống kê)',
    grade: 10,
    durationMinutes: 90,
    totalPoints: 10,
    description:
      'Đề ôn CK1 03 gồm 4 phần chuẩn cấu trúc: Phần I (12 câu trắc nghiệm nhiều phương án - 3,0 điểm), Phần II (2 câu Đúng/Sai - 2,0 điểm), Phần III (4 câu trả lời ngắn - 2,0 điểm), Phần IV (4 câu tự luận sắp xếp bước - 3,0 điểm).',
    part1: [
      {
        id: 'ck1_d3_p1_q1',
        part: 'part1',
        number: 1,
        topic: 'Bài 1: Mệnh đề toán học',
        prompt: 'Trong các phát biểu sau, phát biểu nào là một mệnh đề toán học **sai**?',
        options: [
          { key: 'A', content: 'Số $2$ là số nguyên tố chẵn duy nhất.' },
          { key: 'B', content: '$\\sqrt{9} = 3$.' },
          { key: 'C', content: 'Mọi số tự nhiên đều là số nguyên dương.' },
          { key: 'D', content: 'Tổng ba góc trong của một tam giác bằng $180^\\circ$.' },
        ],
        correctAnswer: 'C',
        explanation:
          'Số $0$ là số tự nhiên ($0 \\in \\mathbb{N}$) nhưng $0$ không phải là số nguyên dương ($\\mathbb{Z}^+ = \\{1; 2; 3; \\dots\\}$). Do đó phát biểu "Mọi số tự nhiên đều là số nguyên dương" là mệnh đề sai. Các phát biểu A, B, D đều đúng.',
        pedagogicalTip:
          'Tập số tự nhiên $\\mathbb{N} = \\{0; 1; 2; \\dots\\}$ có chứa số $0$, còn tập số nguyên dương $\\mathbb{N}^* = \\{1; 2; 3; \\dots\\}$ không chứa số $0$.',
        points: 0.25,
      },
      {
        id: 'ck1_d3_p1_q2',
        tikzType: 'ck1_d3_p1_q2',
        part: 'part1',
        number: 2,
        topic: 'Bài 2: Hiệu của hai tập hợp số thực',
        prompt:
          'Cho hai tập hợp $A = (-2; 4]$ và $B = [1; 6)$. Tập hợp $A \\setminus B$ bằng:',
        options: [
          { key: 'A', content: '$(-2; 1)$.' },
          { key: 'B', content: '$(-2; 1]$.' },
          { key: 'C', content: '$[1; 4]$.' },
          { key: 'D', content: '$(4; 6)$.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Hiệu $A \\setminus B$ gồm các phần tử thuộc $A$ nhưng không thuộc $B$. Vì $1 \\in B$ nên khi bỏ phần tử của $B$ ra khỏi $A = (-2; 4]$, phần tử $1$ cũng bị loại. Do đó $A \\setminus B = (-2; 1)$.',
        pedagogicalTip:
          'Khi lấy hiệu $A \\setminus B$, nếu đầu mút thuộc $B$ (dấu ngoặc vuông $[1$) thì bị loại đi nên kết quả đổi sang ngoặc tròn $1)$.',
        points: 0.25,
      },
      {
        id: 'ck1_d3_p1_q3',
        part: 'part1',
        number: 3,
        topic: 'Bài 6: Định lí sin trong tam giác',
        prompt:
          'Cho tam giác $ABC$ có $BC = a,\\ CA = b,\\ AB = c$ và $R$ là bán kính đường tròn ngoại tiếp tam giác $ABC$. Khẳng định nào sau đây đúng?',
        options: [
          { key: 'A', content: '$\\dfrac{a}{\\sin A} = R$.' },
          { key: 'B', content: '$\\dfrac{a}{\\sin A} = 2R$.' },
          { key: 'C', content: '$\\dfrac{a}{\\cos A} = 2R$.' },
          { key: 'D', content: '$a = R\\sin A$.' },
        ],
        correctAnswer: 'B',
        explanation:
          'Theo định lí sin trong tam giác $ABC$: $\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C} = 2R$.',
        pedagogicalTip:
          'Nhớ hệ số $2R$ (đường kính đường tròn ngoại tiếp), tránh nhầm lẫn với $R$.',
        points: 0.25,
      },
      {
        id: 'ck1_d3_p1_q4',
        tikzType: 'ck1_d3_p1_q4',
        part: 'part1',
        number: 4,
        topic: 'Bài 6: Định lí cosin trong tam giác',
        prompt:
          'Cho tam giác $MNP$ có $MN = 5,\\ MP = 8$ và $\\widehat{M} = 60^\\circ$. Độ dài cạnh $NP$ bằng:',
        options: [
          { key: 'A', content: '$\\sqrt{129}$.' },
          { key: 'B', content: '$6$.' },
          { key: 'C', content: '$\\sqrt{39}$.' },
          { key: 'D', content: '$7$.' },
        ],
        correctAnswer: 'D',
        explanation:
          'Áp dụng định lí cosin trong $\\triangle MNP$: $NP^2 = MN^2 + MP^2 - 2 \\cdot MN \\cdot MP \\cdot \\cos M = 5^2 + 8^2 - 2 \\cdot 5 \\cdot 8 \\cdot \\cos 60^\\circ = 25 + 64 - 80 \\cdot \\dfrac{1}{2} = 89 - 40 = 49$. Suy ra $NP = 7$.',
        pedagogicalTip:
          'Cẩn thận dấu trừ trong định lí cosin: $NP^2 = MN^2 + MP^2 - 2\\cdot MN\\cdot MP\\cdot \\cos M$ (nếu nhầm thành dấu cộng sẽ ra $\\sqrt{129}$).',
        points: 0.25,
      },
      {
        id: 'ck1_d3_p1_q5',
        tikzType: 'ck1_d3_p1_q5',
        part: 'part1',
        number: 5,
        topic: 'Bài 7: Hai vectơ bằng nhau',
        prompt: 'Cho hình chữ nhật $ABCD$. Vectơ nào sau đây bằng vectơ $\\overrightarrow{AB}$?',
        options: [
          { key: 'A', content: '$\\overrightarrow{CD}$.' },
          { key: 'B', content: '$\\overrightarrow{DC}$.' },
          { key: 'C', content: '$\\overrightarrow{BA}$.' },
          { key: 'D', content: '$\\overrightarrow{AD}$.' },
        ],
        correctAnswer: 'B',
        explanation:
          'Trong hình chữ nhật $ABCD$, hai cạnh đối $AB$ và $DC$ song song và bằng nhau, đồng thời $\\overrightarrow{AB}$ và $\\overrightarrow{DC}$ cùng hướng nên $\\overrightarrow{AB} = \\overrightarrow{DC}$.',
        pedagogicalTip:
          'Hai vectơ bằng nhau khi và chỉ khi chúng cùng hướng và cùng độ dài; chú ý $\\overrightarrow{CD}$ ngược hướng với $\\overrightarrow{AB}$.',
        points: 0.25,
      },
      {
        id: 'ck1_d3_p1_q6',
        part: 'part1',
        number: 6,
        topic: 'Bài 9: Tính chất trọng tâm của tam giác',
        prompt:
          'Cho tam giác $ABC$ có trọng tâm $G$ và $M$ là một điểm bất kì trong mặt phẳng. Khẳng định nào sau đây đúng?',
        options: [
          { key: 'A', content: '$\\overrightarrow{MA} + \\overrightarrow{MB} + \\overrightarrow{MC} = 3\\overrightarrow{MG}$.' },
          { key: 'B', content: '$\\overrightarrow{MA} + \\overrightarrow{MB} + \\overrightarrow{MC} = \\overrightarrow{MG}$.' },
          { key: 'C', content: '$\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} = 3\\overrightarrow{MG}$.' },
          { key: 'D', content: '$\\overrightarrow{MA} + \\overrightarrow{MB} + \\overrightarrow{MC} = \\overrightarrow{0}$.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Với trọng tâm $G$ của tam giác $ABC$ và điểm $M$ bất kì trong mặt phẳng, ta luôn có đẳng thức trọng tâm: $\\overrightarrow{MA} + \\overrightarrow{MB} + \\overrightarrow{MC} = 3\\overrightarrow{MG}$.',
        pedagogicalTip:
          'Phân biệt hai đẳng thức: $\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} = \\overrightarrow{0}$ và $\\overrightarrow{MA} + \\overrightarrow{MB} + \\overrightarrow{MC} = 3\\overrightarrow{MG}$.',
        points: 0.25,
      },
      {
        id: 'ck1_d3_p1_q7',
        part: 'part1',
        number: 7,
        topic: 'Bài 10: Tọa độ vectơ theo hai vectơ đơn vị',
        prompt:
          'Trong mặt phẳng tọa độ $Oxy$, cho vectơ $\\vec{a} = -4\\vec{j} + 2\\vec{i}$. Tọa độ của vectơ $\\vec{a}$ là:',
        options: [
          { key: 'A', content: '$(-4; 2)$.' },
          { key: 'B', content: '$(4; -2)$.' },
          { key: 'C', content: '$(2; -4)$.' },
          { key: 'D', content: '$(-2; 4)$.' },
        ],
        correctAnswer: 'C',
        explanation:
          'Viết lại theo đúng thứ tự $\\vec{i}$ trước, $\\vec{j}$ sau: $\\vec{a} = 2\\vec{i} - 4\\vec{j}$. Vậy tọa độ của $\\vec{a}$ là $(2; -4)$.',
        pedagogicalTip:
          'Cẩn thận bẫy đảo thứ tự $\\vec{j}$ đứng trước $\\vec{i}$! Hoành độ luôn là hệ số của $\\vec{i}$, tung độ là hệ số của $\\vec{j}$.',
        points: 0.25,
      },
      {
        id: 'ck1_d3_p1_q8',
        part: 'part1',
        number: 8,
        topic: 'Bài 10: Khoảng cách giữa hai điểm trên mặt phẳng tọa độ',
        prompt:
          'Trong mặt phẳng tọa độ $Oxy$, cho hai điểm $P(1; -2)$ và $Q(4; 2)$. Độ dài đoạn thẳng $PQ$ bằng:',
        options: [
          { key: 'A', content: '$25$.' },
          { key: 'B', content: '$7$.' },
          { key: 'C', content: '$\\sqrt{7}$.' },
          { key: 'D', content: '$5$.' },
        ],
        correctAnswer: 'D',
        explanation:
          'Ta có $\\overrightarrow{PQ} = (4 - 1;\\ 2 - (-2)) = (3; 4)$. Suy ra $PQ = \\sqrt{3^2 + 4^2} = \\sqrt{9 + 16} = \\sqrt{25} = 5$.',
        pedagogicalTip:
          'Đừng quên lấy căn bậc hai sau khi tính $(x_Q - x_P)^2 + (y_Q - y_P)^2$ để tránh chọn nhầm $25$.',
        points: 0.25,
      },
      {
        id: 'ck1_d3_p1_q9',
        part: 'part1',
        number: 9,
        topic: 'Bài 10: Biểu thức tọa độ tổ hợp tuyến tính hai vectơ',
        prompt:
          'Trong mặt phẳng tọa độ $Oxy$, cho hai vectơ $\\vec{a} = (2; -1)$ và $\\vec{b} = (-3; 4)$. Tọa độ của vectơ $\\vec{c} = 3\\vec{a} + 2\\vec{b}$ là:',
        options: [
          { key: 'A', content: '$(0; 5)$.' },
          { key: 'B', content: '$(0; -5)$.' },
          { key: 'C', content: '$(-1; 3)$.' },
          { key: 'D', content: '$(12; 5)$.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Ta có $3\\vec{a} = (6; -3)$ và $2\\vec{b} = (-6; 8)$. Suy ra $\\vec{c} = 3\\vec{a} + 2\\vec{b} = (6 + (-6);\\ -3 + 8) = (0; 5)$.',
        pedagogicalTip:
          'Nhân hệ số vào từng tọa độ rồi mới cộng hoành độ với hoành độ, tung độ với tung độ.',
        points: 0.25,
      },
      {
        id: 'ck1_d3_p1_q10',
        part: 'part1',
        number: 10,
        topic: 'Bài 11: Góc giữa hai vectơ theo tọa độ',
        prompt:
          'Trong mặt phẳng tọa độ $Oxy$, cho hai vectơ $\\vec{u} = (1; 1)$ và $\\vec{v} = (-3; 0)$. Số đo góc giữa hai vectơ $\\vec{u}$ và $\\vec{v}$ bằng:',
        options: [
          { key: 'A', content: '$45^\\circ$.' },
          { key: 'B', content: '$135^\\circ$.' },
          { key: 'C', content: '$120^\\circ$.' },
          { key: 'D', content: '$60^\\circ$.' },
        ],
        correctAnswer: 'B',
        explanation:
          'Ta có $\\cos(\\vec{u}, \\vec{v}) = \\dfrac{\\vec{u} \\cdot \\vec{v}}{|\\vec{u}| \\cdot |\\vec{v}|} = \\dfrac{1 \\cdot (-3) + 1 \\cdot 0}{\\sqrt{1^2 + 1^2} \\cdot \\sqrt{(-3)^2 + 0^2}} = \\dfrac{-3}{\\sqrt{2} \\cdot 3} = -\\dfrac{\\sqrt{2}}{2}$. Suy ra $(\\vec{u}, \\vec{v}) = 135^\\circ$.',
        pedagogicalTip:
          'Khi $\\cos(\\vec{u}, \\vec{v}) = -\\frac{\\sqrt{2}}{2} < 0$ thì góc giữa hai vectơ là góc tù $135^\\circ$.',
        points: 0.25,
      },
      {
        id: 'ck1_d3_p1_q11',
        part: 'part1',
        number: 11,
        topic: 'Bài 12: Quy tròn số gần đúng theo độ chính xác d',
        prompt:
          'Cho số gần đúng $a = 3,1415926$ với độ chính xác $d = 0,002$. Số quy tròn của số gần đúng $a$ là:',
        options: [
          { key: 'A', content: '$3,142$.' },
          { key: 'B', content: '$3,1$.' },
          { key: 'C', content: '$3,14$.' },
          { key: 'D', content: '$3,1416$.' },
        ],
        correctAnswer: 'C',
        explanation:
          'Độ chính xác $d = 0,002$ có hàng cao nhất khác $0$ là hàng phần nghìn ($10^{-3}$), nên ta quy tròn số $a$ đến hàng lớn hơn một bậc là hàng phần trăm ($10^{-2}$). Vì chữ số hàng phần nghìn là $1 < 5$ nên số quy tròn là $3,14$.',
        pedagogicalTip:
          'Hàng cao nhất của $d = 0,002$ là hàng phần nghìn $\\implies$ quy tròn lên hàng phần trăm ($2$ chữ số thập phân).',
        points: 0.25,
      },
      {
        id: 'ck1_d3_p1_q12',
        part: 'part1',
        number: 12,
        topic: 'Bài 14: Khoảng tứ phân vị của mẫu số liệu',
        prompt:
          'Thời gian tập thể dục mỗi ngày (đơn vị: phút) của $7$ học sinh trong tổ 1 được sắp xếp theo thứ tự tăng dần là: $14;\\ 16;\\ 19;\\ 21;\\ 24;\\ 27;\\ 30$. Khoảng tứ phân vị của mẫu số liệu trên là:',
        options: [
          { key: 'A', content: '$16$.' },
          { key: 'B', content: '$9$.' },
          { key: 'C', content: '$13$.' },
          { key: 'D', content: '$11$.' },
        ],
        correctAnswer: 'D',
        explanation:
          'Mẫu có $n = 7$ số liệu (lẻ) nên trung vị là $Q_2 = 21$. Nửa dưới gồm $14; 16; 19$ có trung vị $Q_1 = 16$. Nửa trên gồm $24; 27; 30$ có trung vị $Q_3 = 27$. Vậy khoảng tứ phân vị là $\\Delta_Q = Q_3 - Q_1 = 27 - 16 = 11$.',
        pedagogicalTip:
          'Với mẫu có số phần tử lẻ, bỏ phần tử trung vị $Q_2$ ở giữa trước khi tìm $Q_1$ và $Q_3$ ở hai nửa còn lại.',
        points: 0.25,
      },
    ],
    part2: [
      {
        id: 'ck1_d3_p2_q1',
        tikzType: 'ck1_d3_p2_q1',
        part: 'part2',
        number: 1,
        topic: 'Bài 10 & 11: Tam giác vuông, đường tròn ngoại tiếp và hình chiếu trên Oxy',
        prompt:
          'Trong mặt phẳng tọa độ $Oxy$, cho tam giác $ABC$ có các đỉnh $A(-1; 1),\\ B(2; 2)$ và $C(1; -5)$. Xét tính đúng/sai của các khẳng định sau:',
        statements: [
          {
            id: 'a',
            label: 'a',
            statement:
              'Tọa độ của vectơ $\\overrightarrow{AB}$ là $(3; 1)$ và tọa độ của vectơ $\\overrightarrow{AC}$ là $(2; -6)$.',
            isCorrect: true,
            explanation:
              'Ta có $\\overrightarrow{AB} = (2 - (-1);\\ 2 - 1) = (3; 1)$ và $\\overrightarrow{AC} = (1 - (-1);\\ -5 - 1) = (2; -6)$. Khẳng định đúng.',
          },
          {
            id: 'b',
            label: 'b',
            statement: 'Tam giác $ABC$ vuông tại $A$ và có diện tích bằng $10$.',
            isCorrect: true,
            explanation:
              'Ta có $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = 3 \\cdot 2 + 1 \\cdot (-6) = 0 \\implies AB \\perp AC$, nên $\\triangle ABC$ vuông tại $A$. Độ dài $AB = \\sqrt{3^2 + 1^2} = \\sqrt{10}$, $AC = \\sqrt{2^2 + (-6)^2} = 2\\sqrt{10}$. Diện tích $S = \\dfrac{1}{2}AB \\cdot AC = \\dfrac{1}{2} \\cdot \\sqrt{10} \\cdot 2\\sqrt{10} = 10$. Khẳng định đúng.',
          },
          {
            id: 'c',
            label: 'c',
            statement:
              'Độ dài cạnh $BC$ bằng $5\\sqrt{2}$ và bán kính đường tròn ngoại tiếp tam giác $ABC$ bằng $5\\sqrt{2}$.',
            isCorrect: false,
            explanation:
              'Ta có $\\overrightarrow{BC} = (-1; -7) \\implies BC = \\sqrt{(-1)^2 + (-7)^2} = \\sqrt{50} = 5\\sqrt{2}$. Tuy nhiên, vì $\\triangle ABC$ vuông tại $A$ nên bán kính đường tròn ngoại tiếp bằng nửa cạnh huyền: $R = \\dfrac{BC}{2} = \\dfrac{5\\sqrt{2}}{2} \\ne 5\\sqrt{2}$. Khẳng định sai.',
          },
          {
            id: 'd',
            label: 'd',
            statement:
              'Gọi $H(x_H; y_H)$ là hình chiếu vuông góc của đỉnh $A$ lên đường thẳng $BC$. Khi đó $x_H + y_H = \\dfrac{12}{5}$.',
            isCorrect: true,
            explanation:
              'Vì $H \\in BC$ nên $\\overrightarrow{BH} = t\\overrightarrow{BC} = (-t; -7t) \\implies H(2 - t;\\ 2 - 7t)$ và $\\overrightarrow{AH} = (3 - t;\\ 1 - 7t)$. Điều kiện $AH \\perp BC \\Leftrightarrow \\overrightarrow{AH} \\cdot \\overrightarrow{BC} = 0 \\Leftrightarrow -(3 - t) - 7(1 - 7t) = 0 \\Leftrightarrow 50t = 10 \\Leftrightarrow t = \\dfrac{1}{5}$. Suy ra $x_H = 2 - \\dfrac{1}{5} = \\dfrac{9}{5},\\ y_H = 2 - \\dfrac{7}{5} = \\dfrac{3}{5}$, do đó $x_H + y_H = \\dfrac{12}{5}$. Khẳng định đúng.',
          },
        ],
        pedagogicalTip:
          'Ở ý c, chú ý phân biệt đường kính $BC = 5\\sqrt{2}$ với bán kính đường tròn ngoại tiếp $R = \\frac{BC}{2} = \\frac{5\\sqrt{2}}{2}$.',
      },
      {
        id: 'ck1_d3_p2_q2',
        part: 'part2',
        number: 2,
        topic: 'Bài 13 & 14: Các số đặc trưng của mẫu số liệu chưa sắp xếp',
        prompt:
          'Số ly cà phê bán được mỗi ngày trong $10$ ngày đầu tháng của một quán cà phê nhỏ được thống kê như sau: $42;\\ 38;\\ 45;\\ 40;\\ 44;\\ 39;\\ 41;\\ 45;\\ 72;\\ 44$. Xét tính đúng/sai của các khẳng định sau:',
        statements: [
          {
            id: 'a',
            label: 'a',
            statement: 'Khoảng biến thiên của mẫu số liệu trên là $R = 34$.',
            isCorrect: true,
            explanation:
              'Sắp xếp mẫu số liệu theo thứ tự không giảm: $38;\\ 39;\\ 40;\\ 41;\\ 42;\\ 44;\\ 44;\\ 45;\\ 45;\\ 72$. Khoảng biến thiên là $R = x_{\\max} - x_{\\min} = 72 - 38 = 34$. Khẳng định đúng.',
          },
          {
            id: 'b',
            label: 'b',
            statement: 'Khoảng tứ phân vị của mẫu số liệu trên là $\\Delta_Q = 5$.',
            isCorrect: true,
            explanation:
              'Nửa dưới gồm $38; 39; 40; 41; 42$ có trung vị $Q_1 = 40$. Nửa trên gồm $44; 44; 45; 45; 72$ có trung vị $Q_3 = 45$. Khoảng tứ phân vị là $\\Delta_Q = Q_3 - Q_1 = 45 - 40 = 5$. Khẳng định đúng.',
          },
          {
            id: 'c',
            label: 'c',
            statement:
              'Số trung bình của mẫu số liệu trên là $\\bar{x} = 45$ và số trung vị là $M_e = 42$.',
            isCorrect: false,
            explanation:
              'Số trung bình: $\\bar{x} = \\dfrac{38 + 39 + 40 + 41 + 42 + 44 + 44 + 45 + 45 + 72}{10} = \\dfrac{450}{10} = 45$. Tuy nhiên, số trung vị của $10$ số đã sắp xếp là trung bình cộng hai số ở vị trí thứ 5 ($42$) và thứ 6 ($44$): $M_e = \\dfrac{42 + 44}{2} = 43 \\ne 42$. Khẳng định sai.',
          },
          {
            id: 'd',
            label: 'd',
            statement: 'Mẫu số liệu trên có đúng một giá trị bất thường là $72$.',
            isCorrect: true,
            explanation:
              'Các ngưỡng phát hiện giá trị bất thường là $Q_1 - 1,5\\Delta_Q = 40 - 1,5 \\cdot 5 = 32,5$ và $Q_3 + 1,5\\Delta_Q = 45 + 1,5 \\cdot 5 = 52,5$. Chỉ có duy nhất giá trị $72 > 52,5$ nằm ngoài đoạn $[32,5; 52,5]$. Vậy có đúng một giá trị bất thường là $72$. Khẳng định đúng.',
          },
        ],
        pedagogicalTip:
          'Bước đầu tiên bắt buộc khi làm bài thống kê là sắp xếp lại dãy số theo thứ tự không giảm trước khi tìm $M_e, Q_1, Q_3$.',
      },
    ],
    part3: [
      {
        id: 'ck1_d3_p3_q1',
        tikzType: 'ck1_d3_p3_q1',
        part: 'part3',
        number: 1,
        topic: 'Bài 6: Ứng dụng định lí sin và cosin đo chiều dài đường hầm xuyên núi',
        prompt:
          'Để thiết kế một đường hầm thẳng xuyên qua một ngọn núi nối hai cửa hầm $A$ và $B$, các kĩ sư trắc địa chọn hai điểm quan sát $C$ và $D$ ở cùng một phía ngoài núi sao cho $CD = 200\\text{ m}$ và đo được $\\widehat{ACD} = 105^\\circ,\\ \\widehat{ADC} = 45^\\circ$. Đồng thời, các kĩ sư đo trực tiếp được khoảng cách $BC = 350\\text{ m}$ và góc $\\widehat{ACB} = 60^\\circ$. Tính chiều dài đường hầm $AB$ (đơn vị: mét, làm tròn kết quả đến hàng đơn vị).',
        acceptableAnswers: ['322'],
        explanation:
          'Trong $\\triangle ACD$, ta có $\\widehat{CAD} = 180^\\circ - (105^\\circ + 45^\\circ) = 30^\\circ$. Áp dụng định lí sin cho $\\triangle ACD$: $\\dfrac{AC}{\\sin 45^\\circ} = \\dfrac{CD}{\\sin 30^\\circ} \\implies AC = \\dfrac{200 \\cdot \\frac{\\sqrt{2}}{2}}{\\frac{1}{2}} = 200\\sqrt{2}\\text{ (m)}$. Áp dụng định lí cosin trong $\\triangle ABC$: $AB^2 = AC^2 + BC^2 - 2 \\cdot AC \\cdot BC \\cdot \\cos 60^\\circ = (200\\sqrt{2})^2 + 350^2 - 2 \\cdot 200\\sqrt{2} \\cdot 350 \\cdot \\dfrac{1}{2} = 80000 + 122500 - 70000\\sqrt{2} = 202500 - 70000\\sqrt{2} \\approx 103505,05$. Suy ra $AB \\approx 321,72 \\approx 322\\text{ (m)}$.',
        pedagogicalTip:
          'Giải theo 2 bước: tính góc còn lại và cạnh $AC$ trong $\\triangle ACD$ bằng định lí sin, sau đó giữ nguyên giá trị chính xác $AC = 200\\sqrt{2}$ thay vào định lí cosin trong $\\triangle ABC$ để tránh sai số làm tròn sớm.',
        points: 0.5,
      },
      {
        id: 'ck1_d3_p3_q2',
        tikzType: 'ck1_d3_p3_q2',
        part: 'part3',
        number: 2,
        topic: 'Bài 9: Điều kiện ba điểm thẳng hàng bằng vectơ',
        prompt:
          'Cho tam giác $ABC$. Gọi $M$ là điểm nằm trên cạnh $BC$ sao cho $BM = 2MC$ và $I$ là trung điểm của đoạn thẳng $AM$. Đường thẳng $BI$ cắt cạnh $AC$ tại điểm $N$. Biết rằng $\\overrightarrow{AN} = k\\overrightarrow{AC}$, hãy tìm giá trị của số thực $k$ (viết kết quả dưới dạng số thập phân).',
        acceptableAnswers: ['0,4', '0.4', '2/5'],
        explanation:
          'Vì $M$ nằm trên cạnh $BC$ và $BM = 2MC$ nên $\\overrightarrow{BM} = \\dfrac{2}{3}\\overrightarrow{BC} = \\dfrac{2}{3}(\\overrightarrow{AC} - \\overrightarrow{AB}) \\implies \\overrightarrow{AM} = \\overrightarrow{AB} + \\overrightarrow{BM} = \\dfrac{1}{3}\\overrightarrow{AB} + \\dfrac{2}{3}\\overrightarrow{AC}$. Vì $I$ là trung điểm của $AM$ nên $\\overrightarrow{AI} = \\dfrac{1}{2}\\overrightarrow{AM} = \\dfrac{1}{6}\\overrightarrow{AB} + \\dfrac{1}{3}\\overrightarrow{AC}$. Do đó $\\overrightarrow{BI} = \\overrightarrow{AI} - \\overrightarrow{AB} = -\\dfrac{5}{6}\\overrightarrow{AB} + \\dfrac{1}{3}\\overrightarrow{AC}$. Mặt khác $\\overrightarrow{BN} = \\overrightarrow{AN} - \\overrightarrow{AB} = -\\overrightarrow{AB} + k\\overrightarrow{AC}$. Vì $B, I, N$ thẳng hàng nên $\\dfrac{-5/6}{-1} = \\dfrac{1/3}{k} \\Leftrightarrow \\dfrac{5}{6} = \\dfrac{1}{3k} \\Leftrightarrow k = \\dfrac{2}{5} = 0,4$.',
        pedagogicalTip:
          'Phân tích hai vectơ $\\overrightarrow{BI}$ và $\\overrightarrow{BN}$ theo cùng cặp cơ sở $\\overrightarrow{AB}, \\overrightarrow{AC}$ rồi lập tỉ lệ hoành/tung hệ số vì $B, I, N$ thẳng hàng.',
        points: 0.5,
      },
      {
        id: 'ck1_d3_p3_q3',
        tikzType: 'ck1_d3_p3_q3',
        part: 'part3',
        number: 3,
        topic: 'Bài 11: Tìm độ lớn lực kéo từ công cơ học',
        prompt:
          'Một nhân viên sân bay kéo một chiếc xe đẩy hành lí chuyển động thẳng trên mặt sàn nằm ngang một quãng đường dài $40\\text{ m}$ bằng một lực không đổi $\\vec{F}$ hợp với hướng chuyển động một góc $30^\\circ$. Biết rằng công sinh ra bởi lực $\\vec{F}$ là $2000\\text{ J}$. Tính độ lớn của lực kéo $\\vec{F}$ (đơn vị: N, làm tròn kết quả đến hàng phần mười).',
        acceptableAnswers: ['57,7', '57.7'],
        explanation:
          'Áp dụng công thức tính công của lực không đổi: $A = |\\vec{F}| \\cdot d \\cdot \\cos 30^\\circ$. Thay số ta có $2000 = |\\vec{F}| \\cdot 40 \\cdot \\dfrac{\\sqrt{3}}{2} = 20\\sqrt{3} \\cdot |\\vec{F}|$. Suy ra $|\\vec{F}| = \\dfrac{2000}{20\\sqrt{3}} = \\dfrac{100}{\\sqrt{3}} = \\dfrac{100\\sqrt{3}}{3} \\approx 57,7\\text{ (N)}$.',
        pedagogicalTip:
          'Từ $A = F \\cdot d \\cdot \\cos \\alpha$, rút ra ngay $F = \\dfrac{A}{d \\cdot \\cos \\alpha}$.',
        points: 0.5,
      },
      {
        id: 'ck1_d3_p3_q4',
        part: 'part3',
        number: 4,
        topic: 'Bài 13: Tìm số trung vị từ bảng tần số',
        prompt:
          'Thống kê số cuốn sách đọc được trong học kì I của $30$ học sinh lớp 10A được cho trong bảng tần số sau:\n$$\\begin{array}{|c|c|c|c|c|c|c|} \\hline \\textbf{Số cuốn sách} & 2 & 3 & 4 & 5 & 6 & 7 \\\\ \\hline \\textbf{Số học sinh} & 3 & 5 & 7 & 8 & 5 & 2 \\\\ \\hline \\end{array}$$\nTìm số trung vị của mẫu số liệu trên (viết kết quả dưới dạng số thập phân).',
        acceptableAnswers: ['4,5', '4.5', '9/2'],
        explanation:
          'Cỡ mẫu là $n = 30$ (chẵn) nên số trung vị là trung bình cộng của số liệu thứ $15$ và số liệu thứ $16$ sau khi sắp xếp tăng dần. Cộng dồn tần số: $3$ học sinh đọc $2$ cuốn; $3 + 5 = 8$ học sinh đọc $\\le 3$ cuốn; $8 + 7 = 15$ học sinh đọc $\\le 4$ cuốn; $15 + 8 = 23$ học sinh đọc $\\le 5$ cuốn. Do đó $x_{15} = 4$ và $x_{16} = 5$, suy ra $M_e = \\dfrac{4 + 5}{2} = 4,5$.',
        pedagogicalTip:
          'Với bảng tần số có $n = 30$ (chẵn), tính tần số tích lũy để xác định chính xác giá trị ở vị trí thứ $15$ và vị trí thứ $16$.',
        points: 0.5,
      },
    ],
    part4: [
      {
        id: 'ck1_d3_p4_q1',
        tikzType: 'ck1_d3_p4_q1',
        part: 'part4',
        number: 1,
        topic: 'Bài 8 & 9: Chứng minh đẳng thức vectơ về trung điểm trong tứ giác',
        problemStatement:
          'Cho tứ giác $ABCD$. Gọi $M$ và $N$ lần lượt là trung điểm của hai cạnh $AB$ và $CD$. Chứng minh rằng: $\\overrightarrow{AD} + \\overrightarrow{BC} = 2\\overrightarrow{MN}$.',
        conclusionTarget: 'Chứng minh hoàn chỉnh đẳng thức $\\overrightarrow{AD} + \\overrightarrow{BC} = 2\\overrightarrow{MN}$.',
        steps: [
          {
            id: 'ck1_d3_p4_q1_s1',
            originalIndex: 1,
            content:
              'Áp dụng quy tắc chèn điểm $M$ và $N$ vào hai vectơ ở vế trái: $\\overrightarrow{AD} = \\overrightarrow{AM} + \\overrightarrow{MN} + \\overrightarrow{ND}$ và $\\overrightarrow{BC} = \\overrightarrow{BM} + \\overrightarrow{MN} + \\overrightarrow{NC}$.',
            roleDescription: 'Chèn hai trung điểm M và N để làm xuất hiện vectơ MN',
          },
          {
            id: 'ck1_d3_p4_q1_s2',
            originalIndex: 2,
            content:
              'Cộng vế theo vế hai đẳng thức trên rồi nhóm các hạng tử tương ứng: $\\overrightarrow{AD} + \\overrightarrow{BC} = (\\overrightarrow{AM} + \\overrightarrow{BM}) + 2\\overrightarrow{MN} + (\\overrightarrow{ND} + \\overrightarrow{NC})$.',
            roleDescription: 'Cộng vế theo vế và nhóm cặp vectơ đối nhau',
          },
          {
            id: 'ck1_d3_p4_q1_s3',
            originalIndex: 3,
            content:
              'Vì $M$ là trung điểm của $AB$ và $N$ là trung điểm của $CD$ nên ta có $\\overrightarrow{AM} + \\overrightarrow{BM} = \\overrightarrow{0}$ và $\\overrightarrow{ND} + \\overrightarrow{NC} = \\overrightarrow{0}$.',
            roleDescription: 'Sử dụng tính chất vectơ của trung điểm đoạn thẳng',
          },
          {
            id: 'ck1_d3_p4_q1_s4',
            originalIndex: 4,
            content:
              'Thay vào tổng trên ta thu được $\\overrightarrow{AD} + \\overrightarrow{BC} = \\overrightarrow{0} + 2\\overrightarrow{MN} + \\overrightarrow{0} = 2\\overrightarrow{MN}$ (điều phải chứng minh).',
            roleDescription: 'Thu gọn biểu thức và kết luận điều phải chứng minh',
          },
        ],
        pedagogicalTip:
          'Đây là bổ đề trung điểm rất quen thuộc cho tứ giác bất kì: chỉ cần chèn liên tiếp hai trung điểm $M, N$ là xuất hiện ngay $2\\overrightarrow{MN}$ và các cặp vectơ đối nhau triệt tiêu.',
        teacherAnalysis:
          'Kiểm tra kỹ năng chèn điểm linh hoạt và vận dụng tính chất trung điểm để chứng minh đẳng thức vectơ.',
        points: 0.75,
      },
      {
        id: 'ck1_d3_p4_q2',
        tikzType: 'ck1_d3_p4_q2',
        part: 'part4',
        number: 2,
        topic: 'Bài 8 & 11: Tổng hợp hai vectơ vận tốc ca nô qua sông',
        problemStatement:
          'Một chiếc ca nô chạy qua một khúc sông thẳng có dòng nước chảy đều song song với bờ với vận tốc $\\vec{v}_n$ có độ lớn $6\\text{ km/h}$. Người lái điều khiển mũi ca nô hướng chếch ngược dòng sao cho vectơ vận tốc riêng $\\vec{v}_r$ của ca nô (khi nước đứng yên) có độ lớn $18\\text{ km/h}$ và tạo với vectơ vận tốc dòng nước $\\vec{v}_n$ một góc $120^\\circ$. Tính độ lớn vận tốc thực tế $\\vec{v} = \\vec{v}_r + \\vec{v}_n$ của ca nô so với bờ (đơn vị: km/h, làm tròn kết quả đến hàng phần mười).',
        conclusionTarget: 'Tính được độ lớn vận tốc thực tế $|\\vec{v}| = |\\vec{v}_r + \\vec{v}_n| = ?\\text{ (km/h)}$.',
        steps: [
          {
            id: 'ck1_d3_p4_q2_s1',
            originalIndex: 1,
            content:
              'Từ hệ thức tổng hợp vận tốc $\\vec{v} = \\vec{v}_r + \\vec{v}_n$, bình phương vô hướng hai vế ta có: $|\\vec{v}|^2 = (\\vec{v}_r + \\vec{v}_n)^2 = |\\vec{v}_r|^2 + |\\vec{v}_n|^2 + 2\\vec{v}_r \\cdot \\vec{v}_n$.',
            roleDescription: 'Thiết lập công thức bình phương độ lớn vận tốc thực tế',
          },
          {
            id: 'ck1_d3_p4_q2_s2',
            originalIndex: 2,
            content:
              'Tính tích vô hướng của $\\vec{v}_r$ và $\\vec{v}_n$ với góc xen giữa $120^\\circ$: $\\vec{v}_r \\cdot \\vec{v}_n = |\\vec{v}_r| \\cdot |\\vec{v}_n| \\cdot \\cos 120^\\circ = 18 \\cdot 6 \\cdot \\left(-\\dfrac{1}{2}\\right) = -54$.',
            roleDescription: 'Tính tích vô hướng hai vectơ vận tốc',
          },
          {
            id: 'ck1_d3_p4_q2_s3',
            originalIndex: 3,
            content:
              'Thay số vào biểu thức bình phương độ lớn: $|\\vec{v}|^2 = 18^2 + 6^2 + 2 \\cdot (-54) = 324 + 36 - 108 = 252$.',
            roleDescription: 'Tính giá trị bình phương độ lớn vận tốc',
          },
          {
            id: 'ck1_d3_p4_q2_s4',
            originalIndex: 4,
            content:
              'Lấy căn bậc hai: $|\\vec{v}| = \\sqrt{252} = 6\\sqrt{7} \\approx 15,9\\text{ (km/h)}$. Vậy độ lớn vận tốc thực tế của ca nô so với bờ xấp xỉ $15,9\\text{ km/h}$.',
            roleDescription: 'Khai căn, làm tròn đến hàng phần mười và kết luận',
          },
        ],
        pedagogicalTip:
          'Vì góc giữa $\\vec{v}_r$ và $\\vec{v}_n$ là $120^\\circ$ nên $\\cos 120^\\circ = -\\frac{1}{2} < 0$, làm giảm độ lớn vận tốc thực tế xuống còn $\\sqrt{252} \\approx 15,9\\text{ km/h}$.',
        teacherAnalysis:
          'Bài toán thực tế liên môn Toán – Vật lí giúp rèn luyện công thức độ dài tổng hai vectơ $|\\vec{a} + \\vec{b}| = \\sqrt{|\\vec{a}|^2 + |\\vec{b}|^2 + 2|\\vec{a}||\\vec{b}|\\cos(\\vec{a}, \\vec{b})}$.',
        points: 0.75,
      },
      {
        id: 'ck1_d3_p4_q3',
        tikzType: 'ck1_d3_p4_q3',
        part: 'part4',
        number: 3,
        topic: 'Bài 11: Tìm tọa độ trực tâm tam giác bằng tích vô hướng',
        problemStatement:
          'Trong mặt phẳng tọa độ $Oxy$, cho tam giác $ABC$ có $A(1; 2),\\ B(-2; 5)$ và $C(4; 3)$. Tìm tọa độ trực tâm $H$ của tam giác $ABC$.',
        conclusionTarget: 'Xác định tọa độ trực tâm $H(x; y)$ của tam giác $ABC$.',
        steps: [
          {
            id: 'ck1_d3_p4_q3_s1',
            originalIndex: 1,
            content:
              'Gọi $H(x; y)$ là trực tâm của tam giác $ABC$. Ta tính tọa độ các vectơ: $\\overrightarrow{AH} = (x - 1;\\ y - 2)$, $\\overrightarrow{BC} = (6; -2)$, $\\overrightarrow{BH} = (x + 2;\\ y - 5)$ và $\\overrightarrow{AC} = (3; 1)$.',
            roleDescription: 'Đặt ẩn tọa độ trực tâm H và tính các vectơ cần thiết',
          },
          {
            id: 'ck1_d3_p4_q3_s2',
            originalIndex: 2,
            content:
              'Vì $H$ là trực tâm tam giác $ABC$ nên $AH \\perp BC$ và $BH \\perp AC$, suy ra hệ điều kiện tích vô hướng: $\\begin{cases} \\overrightarrow{AH} \\cdot \\overrightarrow{BC} = 0 \\\\ \\overrightarrow{BH} \\cdot \\overrightarrow{AC} = 0 \\end{cases}$.',
            roleDescription: 'Thiết lập hệ điều kiện vuông góc của hai đường cao',
          },
          {
            id: 'ck1_d3_p4_q3_s3',
            originalIndex: 3,
            content:
              'Thay tọa độ vào hệ phương trình: $\\begin{cases} 6(x - 1) - 2(y - 2) = 0 \\\\ 3(x + 2) + 1(y - 5) = 0 \\end{cases} \\Leftrightarrow \\begin{cases} 3x - y = 1 \\\\ 3x + y = -1 \\end{cases}$.',
            roleDescription: 'Rút gọn thành hệ phương trình bậc nhất hai ẩn x, y',
          },
          {
            id: 'ck1_d3_p4_q3_s4',
            originalIndex: 4,
            content:
              'Cộng hai phương trình của hệ ta được $6x = 0 \\Leftrightarrow x = 0$, thay lại suy ra $y = -1$. Vậy tọa độ trực tâm của tam giác $ABC$ là $H(0; -1)$.',
            roleDescription: 'Giải hệ tìm x, y và kết luận tọa độ trực tâm H',
          },
        ],
        pedagogicalTip:
          'Sau khi tìm ra $H(0; -1)$, nên kiểm tra nhanh đường cao thứ ba: $\\overrightarrow{CH} = (-4; -4)$ và $\\overrightarrow{AB} = (-3; 3)$ có tích vô hướng $12 - 12 = 0$, bảo đảm chính xác $100\\%$.',
        teacherAnalysis:
          'Dạng bài kinh điển ứng dụng tích vô hướng giải hệ phương trình tìm trực tâm $H$ trong mặt phẳng $Oxy$.',
        points: 0.75,
      },
      {
        id: 'ck1_d3_p4_q4',
        tikzType: 'ck1_d3_p4_q4',
        part: 'part4',
        number: 4,
        topic: 'Bài 11: Tính tích vô hướng trong hình thoi bằng phương pháp phân tích vectơ',
        problemStatement:
          'Cho hình thoi $ABCD$ có cạnh bằng $a$ và góc $\\widehat{BAD} = 60^\\circ$. Gọi $M$ là trung điểm của cạnh $BC$. Tính tích vô hướng $\\overrightarrow{AM} \\cdot \\overrightarrow{BD}$ theo $a$.',
        conclusionTarget: 'Tính được giá trị tích vô hướng $\\overrightarrow{AM} \\cdot \\overrightarrow{BD} = ?$ theo $a$.',
        steps: [
          {
            id: 'ck1_d3_p4_q4_s1',
            originalIndex: 1,
            content:
              'Phân tích hai vectơ $\\overrightarrow{AM}$ và $\\overrightarrow{BD}$ theo hai vectơ cạnh chung gốc $\\overrightarrow{AB}, \\overrightarrow{AD}$: vì $M$ là trung điểm $BC$ và $\\overrightarrow{BC} = \\overrightarrow{AD}$ nên $\\overrightarrow{AM} = \\overrightarrow{AB} + \\overrightarrow{BM} = \\overrightarrow{AB} + \\dfrac{1}{2}\\overrightarrow{AD}$, đồng thời $\\overrightarrow{BD} = \\overrightarrow{AD} - \\overrightarrow{AB}$.',
            roleDescription: 'Biểu diễn các vectơ AM và BD theo hai cạnh AB, AD',
          },
          {
            id: 'ck1_d3_p4_q4_s2',
            originalIndex: 2,
            content:
              'Khai triển tích vô hướng: $\\overrightarrow{AM} \\cdot \\overrightarrow{BD} = \\left(\\overrightarrow{AB} + \\dfrac{1}{2}\\overrightarrow{AD}\\right)(\\overrightarrow{AD} - \\overrightarrow{AB}) = \\dfrac{1}{2}\\overrightarrow{AB} \\cdot \\overrightarrow{AD} - AB^2 + \\dfrac{1}{2}AD^2$.',
            roleDescription: 'Nhân phân phối và thu gọn biểu thức tích vô hướng',
          },
          {
            id: 'ck1_d3_p4_q4_s3',
            originalIndex: 3,
            content:
              'Vì hình thoi $ABCD$ có cạnh bằng $a$ và $\\widehat{BAD} = 60^\\circ$ nên $AB = AD = a$ và $\\overrightarrow{AB} \\cdot \\overrightarrow{AD} = a \\cdot a \\cdot \\cos 60^\\circ = \\dfrac{a^2}{2}$.',
            roleDescription: 'Tính tích vô hướng hai cạnh kề AB và AD theo a',
          },
          {
            id: 'ck1_d3_p4_q4_s4',
            originalIndex: 4,
            content:
              'Thay vào biểu thức ta được: $\\overrightarrow{AM} \\cdot \\overrightarrow{BD} = \\dfrac{1}{2} \\cdot \\dfrac{a^2}{2} - a^2 + \\dfrac{1}{2}a^2 = \\dfrac{a^2}{4} - \\dfrac{a^2}{2} = -\\dfrac{a^2}{4}$.',
            roleDescription: 'Thay giá trị theo a, rút gọn và kết luận',
          },
        ],
        pedagogicalTip:
          'Trong hình bình hành / hình thoi $ABCD$, luôn chọn cặp vectơ gốc $A$ là $\\overrightarrow{AB}, \\overrightarrow{AD}$ (đã biết rõ độ dài và góc xen giữa $\\widehat{BAD}$) để phân tích mọi vectơ khác.',
        teacherAnalysis:
          'Bài tập vận dụng cao giúp học sinh thành thạo kỹ thuật phân tích vectơ theo hai vectơ cơ sở để tính tích vô hướng nhanh gọn và chính xác.',
        points: 0.75,
      },
    ],
  },
];
