import { LessonTheoryData } from '../../types/exam';

export const THEORY_TAP_1_A: LessonTheoryData[] = [
  // =========================================================================
  // BÀI 1: MỆNH ĐỀ (SGK Toán 10 Tập 1 - Trang 5 đến 11)
  // =========================================================================
  {
    lessonId: 'bai-1',
    lessonNumber: 1,
    name: 'Bài 1',
    topicTitle: 'Mệnh đề',
    chapter: 'Chương I. Mệnh đề và tập hợp',
    volume: 'Tập 1',
    pageRange: 'SGK Tập 1 · Trang 5 – 11',
    terms: [
      'Mệnh đề',
      'Mệnh đề phủ định',
      'Mệnh đề kéo theo, mệnh đề đảo',
      'Mệnh đề tương đương',
      'Điều kiện cần, điều kiện đủ, điều kiện cần và đủ',
      'Các kí hiệu: ∀, ∃',
    ],
    objectives: [
      'Thiết lập và phát biểu mệnh đề phủ định, mệnh đề đảo, mệnh đề kéo theo, mệnh đề tương đương.',
      'Thiết lập và phát biểu các mệnh đề có chứa kí hiệu $\\forall$, $\\exists$.',
      'Xác định tính đúng sai của một mệnh đề trong những trường hợp đơn giản.',
    ],
    sections: [
      {
        id: 'bai-1-sec-1',
        title: '1. Mệnh đề, mệnh đề chứa biến',
        theoryPoints: [
          '**a) Mệnh đề:** Những khẳng định có tính đúng hoặc sai được gọi là **mệnh đề lôgic** (gọi tắt là **mệnh đề**). Những câu không xác định được tính đúng sai (như câu nghi vấn, câu cảm thán, câu cầu khiến) không phải là mệnh đề.',
          '**Chú ý:** Người ta thường sử dụng các chữ cái $P, Q, R, \\dots$ để biểu thị các mệnh đề. Những mệnh đề liên quan đến toán học được gọi là **mệnh đề toán học**.',
          '**b) Mệnh đề chứa biến:** Câu khẳng định chứa một hoặc nhiều biến (ví dụ: "$n$ chia hết cho $2$" với $n$ là số tự nhiên; "$x > 5$" với $x \\in \\mathbb{R}$) chưa khẳng định được tính đúng sai nên chưa phải là mệnh đề. Tuy nhiên, khi thay biến bằng một giá trị cụ thể thuộc miền xác định thì câu đó cho ta một mệnh đề (đúng hoặc sai). Những câu như vậy được gọi là **mệnh đề chứa biến**.',
        ],
        formulas: [
          {
            label: 'Khung kiến thức: Tính chất cơ bản của mệnh đề (SGK trang 6)',
            formula:
              '• Mỗi mệnh đề phải hoặc đúng hoặc sai.\n• Một mệnh đề không thể vừa đúng vừa sai.',
            note: 'Những câu nghi vấn (câu hỏi), câu cảm thán, câu cầu khiến không phải là mệnh đề.',
          },
        ],
        notes: [
          {
            type: 'chu_y',
            title: 'Chú ý (SGK trang 6)',
            content:
              '• Người ta thường dùng các chữ cái in hoa $P, Q, R, \\dots$ để kí hiệu mệnh đề.\n• **Mệnh đề chứa biến** $P(x)$ chưa phải là một mệnh đề; chỉ khi thay biến $x$ bằng một giá trị cụ thể thuộc miền xác định ta mới nhận được một mệnh đề (đúng hoặc sai).',
          },
        ],
      },
      {
        id: 'bai-1-sec-2',
        title: '2. Mệnh đề phủ định',
        theoryPoints: [
          'Để phủ định một mệnh đề $P$, người ta thường thêm (hoặc bớt) từ **"không"** hoặc **"không phải"** vào trước vị ngữ của mệnh đề $P$.',
          'Ta kí hiệu mệnh đề phủ định của mệnh đề $P$ là $\\overline{P}$.',
        ],
        formulas: [
          {
            label: 'Khung kiến thức: Mệnh đề phủ định (SGK trang 7)',
            formula:
              'Mệnh đề $P$ và mệnh đề $\\overline{P}$ là hai phát biểu trái ngược nhau. Nếu $P$ đúng thì $\\overline{P}$ sai, còn nếu $P$ sai thì $\\overline{P}$ đúng.',
          },
        ],
        notes: [
          {
            type: 'chu_y',
            title: 'Chú ý khi lập mệnh đề phủ định',
            content:
              'Khi phủ định các quan hệ toán học, cần đổi dấu chính xác:\n• Phủ định của "$=$" là "$\\ne$"; của "$>$" là "$\\le$"; của "$<$" là "$\\ge$".\n• Phủ định của "chia hết cho" là "không chia hết cho"; của "$A$ và $B$" là "không $A$ hoặc không $B$".',
          },
        ],
      },
      {
        id: 'bai-1-sec-3',
        title: '3. Mệnh đề kéo theo, mệnh đề đảo',
        theoryPoints: [
          '**a) Mệnh đề kéo theo:** Mệnh đề "Nếu $P$ thì $Q$" được gọi là một **mệnh đề kéo theo** và kí hiệu là $P \\Rightarrow Q$.',
          '**Tính đúng sai của mệnh đề $P \\Rightarrow Q$:** Mệnh đề $P \\Rightarrow Q$ **chỉ sai khi $P$ đúng và $Q$ sai**. Do đó ta chỉ cần xét tính đúng sai của mệnh đề $P \\Rightarrow Q$ khi $P$ đúng: nếu $Q$ đúng thì $P \\Rightarrow Q$ đúng, nếu $Q$ sai thì $P \\Rightarrow Q$ sai (khi $P$ sai thì $P \\Rightarrow Q$ luôn đúng).',
          '**Định lí toán học:** Các định lí toán học là những mệnh đề đúng và thường có dạng $P \\Rightarrow Q$.',
          '**b) Mệnh đề đảo:** Mệnh đề $Q \\Rightarrow P$ được gọi là **mệnh đề đảo** của mệnh đề $P \\Rightarrow Q$.',
        ],
        formulas: [
          {
            label: 'Khung kiến thức: Mệnh đề kéo theo & Điều kiện cần, điều kiện đủ (SGK trang 8)',
            formula:
              '• Mệnh đề "Nếu $P$ thì $Q$" được gọi là một mệnh đề kéo theo và kí hiệu là $P \\Rightarrow Q$.\n• Khi định lí $P \\Rightarrow Q$ đúng, ta nói:\n  – $P$ là giả thiết của định lí, $Q$ là kết luận của định lí, hoặc\n  – "$P$ là điều kiện đủ để có $Q$" hoặc "$Q$ là điều kiện cần để có $P$".',
          },
          {
            label: 'Khung kiến thức: Mệnh đề đảo (SGK trang 9)',
            formula: 'Mệnh đề $Q \\Rightarrow P$ được gọi là mệnh đề đảo của mệnh đề $P \\Rightarrow Q$.',
          },
        ],
        notes: [
          {
            type: 'nhan_xet',
            title: 'Nhận xét quan trọng (SGK trang 8–9)',
            content:
              '• Mệnh đề kéo theo $P \\Rightarrow Q$ **chỉ sai khi $P$ đúng và $Q$ sai** (khi $P$ sai thì $P \\Rightarrow Q$ luôn đúng).\n• Mệnh đề đảo của một mệnh đề đúng **không nhất thiết là đúng**.\n• Mẹo nhớ: Trong định lí $P \\Rightarrow Q$ đúng, mũi tên chỉ từ **điều kiện đủ ($P$)** sang **điều kiện cần ($Q$)**.',
          },
        ],
      },
      {
        id: 'bai-1-sec-4',
        title: '4. Mệnh đề tương đương',
        theoryPoints: [
          'Mệnh đề "$P$ nếu và chỉ nếu $Q$" được gọi là một **mệnh đề tương đương** và kí hiệu là $P \\Leftrightarrow Q$.',
          '**Nhận xét:** Nếu cả hai mệnh đề $P \\Rightarrow Q$ và $Q \\Rightarrow P$ đều đúng thì mệnh đề tương đương $P \\Leftrightarrow Q$ đúng. Khi đó ta nói **"$P$ tương đương với $Q$"** hoặc **"$P$ là điều kiện cần và đủ để có $Q$"** hoặc **"$P$ khi và chỉ khi $Q$"**.',
        ],
        formulas: [
          {
            label: 'Khung kiến thức: Mệnh đề tương đương & Điều kiện cần và đủ (SGK trang 9)',
            formula:
              '$$P \\Leftrightarrow Q \\text{ đúng } \\iff \\begin{cases} P \\Rightarrow Q \\text{ đúng} \\\\ Q \\Rightarrow P \\text{ đúng} \\end{cases}$$',
            note: 'Khi $P \\Leftrightarrow Q$ đúng, ta nói "$P$ là điều kiện cần và đủ để có $Q$" (hoặc "$P$ khi và chỉ khi $Q$").',
          },
        ],
        notes: [
          {
            type: 'nhan_xet',
            title: 'Nhận xét (SGK trang 9)',
            content:
              'Mệnh đề tương đương $P \\Leftrightarrow Q$ đúng khi và chỉ khi hai mệnh đề $P$ và $Q$ **cùng đúng hoặc cùng sai**. Trong các định lí toán học, cụm từ "nếu và chỉ nếu" thường được thay bằng "khi và chỉ khi".',
          },
        ],
      },
      {
        id: 'bai-1-sec-5',
        title: '5. Mệnh đề có chứa kí hiệu ∀, ∃',
        theoryPoints: [
          'Kí hiệu $\\forall$ đọc là **"với mọi"**; kí hiệu $\\exists$ đọc là **"tồn tại"** (hoặc "có một", "có ít nhất một").',
          'Mệnh đề "$\\forall x \\in X, P(x)$" đúng khi với mọi $x_0 \\in X$, $P(x_0)$ đều là mệnh đề đúng; sai khi tồn tại ít nhất một $x_0 \\in X$ làm cho $P(x_0)$ sai.',
          'Mệnh đề "$\\exists x \\in X, P(x)$" đúng khi có ít nhất một $x_0 \\in X$ làm cho $P(x_0)$ đúng; sai khi với mọi $x_0 \\in X$, $P(x_0)$ đều sai.',
        ],
        formulas: [
          {
            label: 'Khung kiến thức: Phủ định mệnh đề có chứa kí hiệu ∀, ∃ (SGK trang 10)',
            formula:
              '• Phủ định của mệnh đề $P: \\text{"}\\forall x \\in X,\\; P(x)\\text{"}$ là mệnh đề $\\overline{P}: \\text{"}\\exists x \\in X,\\; \\overline{P(x)}\\text{"}$.\n• Phủ định của mệnh đề $Q: \\text{"}\\exists x \\in X,\\; P(x)\\text{"}$ là mệnh đề $\\overline{Q}: \\text{"}\\forall x \\in X,\\; \\overline{P(x)}\\text{"}$.',
            note: 'Ví dụ: Phủ định của mệnh đề $P: \\text{"}\\exists x \\in \\mathbb{R}, x^2 + 1 = 0\\text{"}$ là $\\overline{P}: \\text{"}\\forall x \\in \\mathbb{R}, x^2 + 1 \\ne 0\\text{"}$.',
          },
        ],
        notes: [
          {
            type: 'chu_y',
            title: 'Chú ý xét tính đúng sai của mệnh đề chứa ∀, ∃',
            content:
              '• Để chứng tỏ mệnh đề "$\\forall x \\in X, P(x)$" **sai**, chỉ cần chỉ ra **một phản ví dụ** $x_0 \\in X$ sao cho $P(x_0)$ sai.\n• Để chứng tỏ mệnh đề "$\\exists x \\in X, P(x)$" **đúng**, chỉ cần chỉ ra **một giá trị** $x_0 \\in X$ sao cho $P(x_0)$ đúng.\n• Khi lập phủ định, **giữ nguyên** tập xác định $x \\in X$, chỉ đổi $\\forall \\leftrightarrow \\exists$ và phủ định tính chất $P(x)$.',
          },
        ],
      },
    ],
    quickFormulas: [
      {
        name: 'Tính đúng sai của P ⇒ Q',
        expression: 'P \\Rightarrow Q \\text{ chỉ sai khi } P \\text{ đúng và } Q \\text{ sai}',
        description: 'Trong mọi trường hợp còn lại, mệnh đề kéo theo P ⇒ Q đều đúng.',
      },
      {
        name: 'Điều kiện cần và điều kiện đủ',
        expression: 'P \\Rightarrow Q \\text{ đúng: } P \\text{ là ĐK đủ để có } Q;\\; Q \\text{ là ĐK cần để có } P',
        description: 'Giả thiết P là điều kiện đủ; kết luận Q là điều kiện cần.',
      },
      {
        name: 'Mệnh đề tương đương',
        expression: 'P \\Leftrightarrow Q \\text{ đúng } \\iff (P \\Rightarrow Q \\text{ đúng và } Q \\Rightarrow P \\text{ đúng})',
        description: 'P là điều kiện cần và đủ để có Q (P khi và chỉ khi Q).',
      },
      {
        name: 'Phủ định mệnh đề chứa ∀, ∃',
        expression: '\\overline{\\forall x \\in X, P(x)} \\equiv \\exists x \\in X, \\overline{P(x)};\\quad \\overline{\\exists x \\in X, P(x)} \\equiv \\forall x \\in X, \\overline{P(x)}',
        description: 'Đổi ∀ thành ∃ (và ngược lại), đồng thời phủ định tính chất P(x).',
      },
    ],
  },

  // =========================================================================
  // BÀI 2: TẬP HỢP VÀ CÁC PHÉP TOÁN TRÊN TẬP HỢP (SGK Toán 10 Tập 1 - Trang 12 đến 19)
  // =========================================================================
  {
    lessonId: 'bai-2',
    lessonNumber: 2,
    name: 'Bài 2',
    topicTitle: 'Tập hợp và các phép toán trên tập hợp',
    chapter: 'Chương I. Mệnh đề và tập hợp',
    volume: 'Tập 1',
    pageRange: 'SGK Tập 1 · Trang 12 – 19',
    terms: [
      'Tập hợp, tập con, tập hợp bằng nhau, tập rỗng',
      'Hợp, giao, hiệu của hai tập hợp, phần bù của một tập con',
      'Biểu đồ Ven',
    ],
    objectives: [
      'Nhận biết các khái niệm cơ bản về tập hợp.',
      'Thực hiện các phép toán trên tập hợp và vận dụng giải một số bài toán có nội dung thực tiễn.',
      'Sử dụng biểu đồ Ven để biểu diễn tập hợp và các phép toán trên tập hợp.',
    ],
    sections: [
      {
        id: 'bai-2-sec-1',
        title: '1. Các khái niệm cơ bản về tập hợp',
        theoryPoints: [
          '**a) Tập hợp:** Kí hiệu $a \\in S$ chỉ phần tử $a$ thuộc tập hợp $S$; kí hiệu $a \\notin S$ chỉ phần tử $a$ không thuộc tập hợp $S$. Số phần tử của tập hợp hữu hạn $S$ được kí hiệu là $n(S)$.',
          '**Tập rỗng:** Tập hợp không chứa phần tử nào được gọi là **tập rỗng**, kí hiệu là $\\varnothing$ ($n(\\varnothing) = 0$).',
          '**b) Tập hợp con:** Nếu mọi phần tử của tập hợp $T$ đều là phần tử của tập hợp $S$ thì ta nói $T$ là một **tập hợp con (tập con)** của $S$ và viết là $T \\subset S$ (hoặc $S \\supset T$). Kí hiệu $T \\not\\subset S$ chỉ $T$ không là tập con của $S$. Quy ước $\\varnothing$ là tập con của mọi tập hợp.',
          '**Biểu đồ Ven:** Người ta thường minh hoạ một tập hợp bằng một hình phẳng được bao quanh bởi một đường kín, gọi là **biểu đồ Ven**.',
          '**c) Hai tập hợp bằng nhau:** Hai tập hợp $S$ và $T$ được gọi là **hai tập hợp bằng nhau** nếu mỗi phần tử của $T$ cũng là phần tử của tập hợp $S$ và ngược lại. Kí hiệu là $S = T$.',
        ],
        formulas: [
          {
            label: 'Khung kiến thức: Cách mô tả tập hợp, Tập con & Hai tập hợp bằng nhau (SGK trang 13–14)',
            formula:
              '• Có thể mô tả một tập hợp bằng một trong hai cách:\n  – Cách 1: Liệt kê các phần tử của tập hợp;\n  – Cách 2: Chỉ ra tính chất đặc trưng cho các phần tử của tập hợp.\n• Tập con: $T \\subset S \\iff (\\forall x,\\; x \\in T \\Rightarrow x \\in S)$.\n• Hai tập hợp bằng nhau: $S = T \\iff (S \\subset T \\text{ và } T \\subset S)$.',
            note: 'Một tập hợp hữu hạn có $n$ phần tử thì có tất cả $2^n$ tập hợp con.',
          },
        ],
        notes: [
          {
            type: 'chu_y',
            title: 'Chú ý quan trọng (SGK trang 13–14)',
            content:
              '• Phân biệt rõ kí hiệu: $\\in, \\notin$ dùng cho **phần tử với tập hợp**; $\\subset, \\not\\subset$ dùng cho **tập hợp với tập hợp** (ví dụ: $a \\in A$ nhưng $\\{a\\} \\subset A$).\n• Quy ước $\\varnothing \\subset S$ và $S \\subset S$ với mọi tập hợp $S$. Không nhầm lẫn giữa tập rỗng $\\varnothing$ và tập $\\{0\\}$ (tập $\\{0\\}$ có $1$ phần tử là số $0$).',
          },
        ],
        tikzType: 'theory_bai2_subset_venn',
        tikzCaption: 'Biểu đồ Ven tập con T ⊂ S (Hình 1.1) và quan hệ bao hàm ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ',
      },
      {
        id: 'bai-2-sec-2',
        title: '2. Các tập hợp số',
        theoryPoints: [
          '**a) Mối quan hệ giữa các tập hợp số:** Tập hợp các số tự nhiên $\\mathbb{N} = \\{0; 1; 2; 3; 4; \\dots\\}$; tập hợp các số nguyên $\\mathbb{Z} = \\{\\dots; -3; -2; -1; 0; 1; 2; 3; \\dots\\}$; tập hợp các số hữu tỉ $\\mathbb{Q} = \\left\\{\\dfrac{a}{b} \\;\\middle|\\; a, b \\in \\mathbb{Z}, b \\ne 0\\right\\}$; tập hợp các số thực $\\mathbb{R}$ gồm các số hữu tỉ và các số vô tỉ.',
          '**b) Các tập con thường dùng của $\\mathbb{R}$:** Khoảng, đoạn, nửa khoảng với hai đầu mút $a, b$ ($a < b$) và các kí hiệu $+\\infty$ (dương vô cực), $-\\infty$ (âm vô cực).',
        ],
        formulas: [
          {
            label: 'Khung kiến thức: Quan hệ bao hàm giữa các tập hợp số (SGK trang 15)',
            formula: '$$\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{Q} \\subset \\mathbb{R}$$',
          },
          {
            label: 'Khung kiến thức: Các tập con thường dùng của tập số thực ℝ (SGK trang 16, với a < b)',
            formula:
              '• Khoảng:\n  $(a; b) = \\{x \\in \\mathbb{R} \\mid a < x < b\\}$;\n  $(a; +\\infty) = \\{x \\in \\mathbb{R} \\mid x > a\\}$;\n  $(-\\infty; b) = \\{x \\in \\mathbb{R} \\mid x < b\\}$;\n  $(-\\infty; +\\infty) = \\mathbb{R}$.\n• Đoạn:\n  $[a; b] = \\{x \\in \\mathbb{R} \\mid a \\le x \\le b\\}$.\n• Nửa khoảng:\n  $[a; b) = \\{x \\in \\mathbb{R} \\mid a \\le x < b\\}$;\n  $(a; b] = \\{x \\in \\mathbb{R} \\mid a < x \\le b\\}$;\n  $[a; +\\infty) = \\{x \\in \\mathbb{R} \\mid x \\ge a\\}$;\n  $(-\\infty; b] = \\{x \\in \\mathbb{R} \\mid x \\le b\\}$.',
          },
        ],
        notes: [
          {
            type: 'chu_y',
            title: 'Chú ý biểu diễn tập số trên trục số (SGK trang 16)',
            content:
              '• Dấu ngoặc vuông "$[$", "$]$" biểu thị **có lấy đầu mút** ($\\le, \\ge$); dấu ngoặc tròn "$($" , "$)$" biểu thị **không lấy đầu mút** ($<, >$).\n• Tại hai đầu $-\\infty$ và $+\\infty$ luôn sử dụng ngoặc tròn. Tập số nguyên dương kí hiệu $\\mathbb{N}^* = \\{1; 2; 3; \\dots\\}$.',
          },
        ],
        tikzType: 'theory_bai2_intervals_axis',
        tikzCaption: 'Biểu diễn khoảng, đoạn, nửa khoảng trên trục số (SGK Tập 1, trang 16)',
      },
      {
        id: 'bai-2-sec-3',
        title: '3. Các phép toán trên tập hợp',
        theoryPoints: [
          '**a) Giao của hai tập hợp:** Tập hợp gồm các phần tử thuộc cả hai tập hợp $S$ và $T$ gọi là **giao của hai tập hợp** $S$ và $T$, kí hiệu là $S \\cap T$.',
          '**b) Hợp của hai tập hợp:** Tập hợp gồm các phần tử thuộc tập hợp $S$ hoặc thuộc tập hợp $T$ gọi là **hợp của hai tập hợp** $S$ và $T$, kí hiệu là $S \\cup T$.',
          '**c) Hiệu của hai tập hợp và Phần bù:** Hiệu của hai tập hợp $S$ và $T$ là tập hợp gồm các phần tử thuộc $S$ nhưng không thuộc $T$, kí hiệu là $S \\setminus T$. Nếu $T \\subset S$ thì $S \\setminus T$ được gọi là **phần bù** của $T$ trong $S$, kí hiệu là $C_S T$ (chú ý: $C_S S = \\varnothing$).',
        ],
        formulas: [
          {
            label: 'Khung kiến thức: Giao, Hợp, Hiệu, Phần bù & Công thức số phần tử (SGK trang 17–18)',
            formula:
              '$$S \\cap T = \\{x \\mid x \\in S \\text{ và } x \\in T\\}$$\n$$S \\cup T = \\{x \\mid x \\in S \\text{ hoặc } x \\in T\\}$$\n$$S \\setminus T = \\{x \\mid x \\in S \\text{ và } x \\notin T\\}$$\n$$C_S T = S \\setminus T \\quad (\\text{khi } T \\subset S)$$\n$$n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$$',
            note: 'Đặc biệt: nếu $A \\cap B = \\varnothing$ thì $n(A \\cup B) = n(A) + n(B)$.',
          },
        ],
        notes: [
          {
            type: 'nhan_xet',
            title: 'Nhận xét quan trọng (SGK trang 17–18)',
            content:
              '• Phép hiệu hai tập hợp **không có tính giao hoán**: nói chung $S \\setminus T \\ne T \\setminus S$.\n• Chỉ nói đến phần bù $C_S T$ khi $T \\subset S$; luôn có $C_S S = \\varnothing$, $C_S \\varnothing = S$ và $C_{\\mathbb{R}} A = \\mathbb{R} \\setminus A$.\n• Khi thực hiện phép toán trên khoảng/đoạn, nên vẽ trục số và kiểm tra kĩ xem các đầu mút có thuộc kết quả hay không.',
          },
        ],
        tikzType: 'theory_bai2_set_ops_venn',
        tikzCaption: 'Biểu đồ Ven giao S ∩ T, hợp S ∪ T, hiệu S \\ T và phần bù C_S T (Hình 1.2 – 1.5 SGK)',
      },
    ],
    quickFormulas: [
      {
        name: 'Giao của hai tập hợp',
        expression: 'S \\cap T = \\{x \\mid x \\in S \\text{ và } x \\in T\\}',
        description: 'Lấy các phần tử chung thuộc cả S và T.',
      },
      {
        name: 'Hợp của hai tập hợp',
        expression: 'S \\cup T = \\{x \\mid x \\in S \\text{ hoặc } x \\in T\\}',
        description: 'Lấy tất cả các phần tử thuộc S hoặc thuộc T.',
      },
      {
        name: 'Hiệu và Phần bù',
        expression: 'S \\setminus T = \\{x \\mid x \\in S, x \\notin T\\};\\quad C_S T = S \\setminus T\\; (T \\subset S)',
        description: 'Các phần tử thuộc S nhưng không thuộc T.',
      },
      {
        name: 'Công thức số phần tử của hợp hai tập hợp',
        expression: 'n(A \\cup B) = n(A) + n(B) - n(A \\cap B)',
        description: 'Công thức giải bài toán thực tế bằng biểu đồ Ven.',
      },
    ],
  },

  // =========================================================================
  // BÀI 3: BẤT PHƯƠNG TRÌNH BẬC NHẤT HAI ẨN (SGK Toán 10 Tập 1 - Trang 22 đến 25)
  // =========================================================================
  {
    lessonId: 'bai-3',
    lessonNumber: 3,
    name: 'Bài 3',
    topicTitle: 'Bất phương trình bậc nhất hai ẩn',
    chapter: 'Chương II. Bất phương trình và hệ bất phương trình bậc nhất hai ẩn',
    volume: 'Tập 1',
    pageRange: 'SGK Tập 1 · Trang 22 – 25',
    terms: [
      'Bất phương trình bậc nhất hai ẩn',
      'Miền nghiệm của bất phương trình bậc nhất hai ẩn',
    ],
    objectives: [
      'Nhận biết bất phương trình bậc nhất hai ẩn.',
      'Biết biểu diễn miền nghiệm của bất phương trình bậc nhất hai ẩn trên mặt phẳng toạ độ.',
      'Vận dụng kiến thức về bất phương trình bậc nhất hai ẩn vào giải quyết bài toán thực tiễn.',
    ],
    sections: [
      {
        id: 'bai-3-sec-1',
        title: '1. Bất phương trình bậc nhất hai ẩn',
        theoryPoints: [
          'Bất phương trình bậc nhất hai ẩn $x, y$ có dạng tổng quát là $ax + by \\le c$ (hoặc $ax + by \\ge c$, $ax + by < c$, $ax + by > c$), trong đó $a, b, c$ là những số thực đã cho, $a$ và $b$ không đồng thời bằng $0$, $x$ và $y$ là các ẩn số.',
          'Cặp số $(x_0; y_0)$ được gọi là **một nghiệm** của bất phương trình bậc nhất hai ẩn $ax + by \\le c$ nếu bất đẳng thức $ax_0 + by_0 \\le c$ đúng.',
          '**Nhận xét:** Bất phương trình bậc nhất hai ẩn luôn có vô số nghiệm.',
        ],
        formulas: [
          {
            label: 'Khung kiến thức: Dạng tổng quát và Nghiệm của BPT bậc nhất hai ẩn (SGK trang 23)',
            formula:
              '• Dạng tổng quát: $ax + by \\le c$ ($ax + by \\ge c$, $ax + by < c$, $ax + by > c$) với $a, b, c \\in \\mathbb{R}$ và $a^2 + b^2 \\ne 0$.\n• Cặp số $(x_0; y_0)$ là một nghiệm của $ax + by \\le c$ khi và chỉ khi $ax_0 + by_0 \\le c$ là bất đẳng thức đúng.',
          },
        ],
        notes: [
          {
            type: 'nhan_xet',
            title: 'Nhận xét (SGK trang 23)',
            content:
              '• Bất phương trình bậc nhất hai ẩn **luôn có vô số nghiệm**.\n• Lưu ý nhận diện: các bất phương trình chứa $x^2, y^2, xy, \\dfrac{1}{x}, \\sqrt{x}$ hoặc có đồng thời $a = b = 0$ đều **không phải** là bất phương trình bậc nhất hai ẩn.',
          },
        ],
      },
      {
        id: 'bai-3-sec-2',
        title: '2. Biểu diễn miền nghiệm của bất phương trình bậc nhất hai ẩn trên mặt phẳng toạ độ',
        theoryPoints: [
          'Trong mặt phẳng toạ độ $Oxy$, tập hợp các điểm có toạ độ là nghiệm của bất phương trình $ax + by \\le c$ được gọi là **miền nghiệm** của bất phương trình đó.',
          'Đường thẳng $d: ax + by = c$ chia mặt phẳng toạ độ $Oxy$ thành hai nửa mặt phẳng bờ $d$: một nửa mặt phẳng (không kể bờ $d$) gồm các điểm có toạ độ $(x; y)$ thoả mãn $ax + by > c$; nửa mặt phẳng còn lại (không kể bờ $d$) gồm các điểm có toạ độ $(x; y)$ thoả mãn $ax + by < c$. Bờ $d$ gồm các điểm có toạ độ $(x; y)$ thoả mãn $ax + by = c$.',
        ],
        formulas: [
          {
            label: 'Khung kiến thức: Cách biểu diễn miền nghiệm của BPT ax + by ≤ c (SGK trang 24)',
            formula:
              '• Bước 1: Vẽ đường thẳng $d: ax + by = c$ trên mặt phẳng toạ độ $Oxy$.\n• Bước 2: Lấy một điểm $M_0(x_0; y_0)$ không thuộc $d$ (nếu $c \\ne 0$ thường chọn gốc toạ độ $O(0; 0)$; nếu $c = 0$ thường chọn $(1; 0)$ hoặc $(0; 1)$).\n• Bước 3: Tính $ax_0 + by_0$ và so sánh với $c$.\n• Bước 4: Nếu $ax_0 + by_0 < c$ thì nửa mặt phẳng bờ $d$ chứa $M_0$ là miền nghiệm của bất phương trình. Nếu $ax_0 + by_0 > c$ thì nửa mặt phẳng bờ $d$ không chứa $M_0$ là miền nghiệm của bất phương trình.',
          },
        ],
        notes: [
          {
            type: 'chu_y',
            title: 'Chú ý khi vẽ miền nghiệm (SGK trang 24)',
            content:
              '• Miền nghiệm của bất phương trình $ax + by < c$ (hoặc $> c$) **không kể bờ $d$**, nên ta vẽ đường thẳng $d$ bằng **nét đứt**.\n• Miền nghiệm của bất phương trình $ax + by \\le c$ (hoặc $\\ge c$) **có kể bờ $d$**, nên ta vẽ đường thẳng $d$ bằng **nét liền**.\n• Khi $c = 0$, đường thẳng $d$ đi qua gốc toạ độ $O(0; 0)$ nên **không được chọn $O(0; 0)$** làm điểm thử.',
          },
        ],
        tikzType: 'theory_bai3_bpt_halfplane',
        tikzCaption: 'Biểu diễn miền nghiệm của bất phương trình ax + by ≤ c trên mặt phẳng Oxy (SGK trang 24)',
      },
    ],
    quickFormulas: [
      {
        name: 'Dạng tổng quát BPT bậc nhất hai ẩn',
        expression: 'ax + by \\le c\\; (\\ge, <, >) \\text{ với } a^2 + b^2 \\ne 0',
        description: 'Bất phương trình bậc nhất hai ẩn luôn có vô số nghiệm.',
      },
      {
        name: 'Quy tắc thử điểm $M_0(x_0; y_0) \\notin d$',
        expression: '\\text{Thay } (x_0; y_0) \\text{ vào } ax + by \\text{ rồi so sánh với } c',
        description: 'Nếu thỏa mãn BPT thì nửa mặt phẳng bờ $d$ chứa $M_0$ là miền nghiệm.',
      },
    ],
  },

  // =========================================================================
  // BÀI 4: HỆ BẤT PHƯƠNG TRÌNH BẬC NHẤT HAI ẨN (SGK Toán 10 Tập 1 - Trang 26 đến 30)
  // =========================================================================
  {
    lessonId: 'bai-4',
    lessonNumber: 4,
    name: 'Bài 4',
    topicTitle: 'Hệ bất phương trình bậc nhất hai ẩn',
    chapter: 'Chương II. Bất phương trình và hệ bất phương trình bậc nhất hai ẩn',
    volume: 'Tập 1',
    pageRange: 'SGK Tập 1 · Trang 26 – 30',
    terms: [
      'Hệ bất phương trình bậc nhất hai ẩn',
      'Miền nghiệm của hệ bất phương trình bậc nhất hai ẩn',
    ],
    objectives: [
      'Nhận biết hệ bất phương trình bậc nhất hai ẩn.',
      'Biết biểu diễn miền nghiệm của hệ bất phương trình bậc nhất hai ẩn trên mặt phẳng toạ độ.',
      'Vận dụng kiến thức hệ bất phương trình bậc nhất hai ẩn vào giải quyết bài toán thực tiễn.',
    ],
    sections: [
      {
        id: 'bai-4-sec-1',
        title: '1. Hệ bất phương trình bậc nhất hai ẩn',
        theoryPoints: [
          '**Hệ bất phương trình bậc nhất hai ẩn** là một hệ gồm hai hay nhiều bất phương trình bậc nhất hai ẩn.',
          'Cặp số $(x_0; y_0)$ là **nghiệm** của một hệ bất phương trình bậc nhất hai ẩn khi $(x_0; y_0)$ đồng thời là nghiệm của tất cả các bất phương trình trong hệ đó.',
        ],
        formulas: [
          {
            label: 'Khung kiến thức: Hệ bất phương trình bậc nhất hai ẩn (SGK trang 26)',
            formula:
              '• Hệ bất phương trình bậc nhất hai ẩn là một hệ gồm hai hay nhiều bất phương trình bậc nhất hai ẩn.\n• Cặp số $(x_0; y_0)$ là nghiệm của hệ khi $(x_0; y_0)$ đồng thời nghiệm đúng tất cả các bất phương trình trong hệ.',
          },
        ],
        notes: [
          {
            type: 'chu_y',
            title: 'Chú ý khi kiểm tra nghiệm của hệ BPT',
            content:
              'Cặp số $(x_0; y_0)$ là nghiệm của hệ khi và chỉ khi nó thoả mãn **đồng thời tất cả** các bất phương trình trong hệ. Chỉ cần không thoả mãn **một** bất phương trình trong hệ thì $(x_0; y_0)$ không phải là nghiệm.',
          },
        ],
      },
      {
        id: 'bai-4-sec-2',
        title: '2. Biểu diễn miền nghiệm của hệ bất phương trình bậc nhất hai ẩn trên mặt phẳng toạ độ',
        theoryPoints: [
          'Trong mặt phẳng toạ độ, tập hợp các điểm có toạ độ là nghiệm của hệ bất phương trình bậc nhất hai ẩn là **miền nghiệm** của hệ bất phương trình đó.',
          'Miền nghiệm của hệ là **giao các miền nghiệm** của các bất phương trình trong hệ.',
        ],
        formulas: [
          {
            label: 'Khung kiến thức: Cách xác định miền nghiệm của hệ BPT bậc nhất hai ẩn (SGK trang 28)',
            formula:
              '• Trên cùng một mặt phẳng toạ độ, xác định miền nghiệm của mỗi bất phương trình bậc nhất hai ẩn trong hệ và gạch bỏ miền còn lại.\n• Miền không bị gạch là miền nghiệm của hệ bất phương trình đã cho.',
          },
        ],
        notes: [
          {
            type: 'chu_y',
            title: 'Chú ý (SGK trang 28)',
            content:
              '• Phương trình trục hoành $Ox$ là $y = 0$ (nửa mặt phẳng $y \\ge 0$ nằm phía trên trục $Ox$); phương trình trục tung $Oy$ là $x = 0$ (nửa mặt phẳng $x \\ge 0$ nằm bên phải trục $Oy$).\n• Miền nghiệm của hệ có thể là một miền đa giác lồi khép kín, một miền không bị chặn, hoặc thậm chí là tập rỗng $\\varnothing$.',
          },
        ],
        tikzType: 'theory_bai4_system_feasible',
        tikzCaption: 'Miền đa giác nghiệm OABC (phần không bị gạch) của hệ bất phương trình bậc nhất hai ẩn',
      },
      {
        id: 'bai-4-sec-3',
        title: '3. Ứng dụng của hệ bất phương trình bậc nhất hai ẩn',
        theoryPoints: [
          'Tổng quát, người ta chứng minh được rằng giá trị lớn nhất (hay nhỏ nhất) của biểu thức bậc nhất $F(x; y) = ax + by$, với $(x; y)$ là toạ độ các điểm thuộc miền đa giác $A_1A_2\\dots A_n$ (tức là các điểm nằm bên trong hay nằm trên các cạnh của đa giác), **đạt được tại một trong các đỉnh của đa giác đó**.',
        ],
        formulas: [
          {
            label: 'Khung kiến thức: Tìm GTLN, GTNN của F(x; y) = ax + by trên miền đa giác (SGK trang 29)',
            formula:
              '• Bước 1: Xác định miền nghiệm của hệ bất phương trình trên mặt phẳng $Oxy$. Tìm toạ độ các đỉnh của miền đa giác nghiệm.\n• Bước 2: Tính giá trị của biểu thức $F(x; y) = ax + by$ tại các đỉnh của đa giác đó.\n• Bước 3: So sánh các giá trị thu được ở Bước 2 để kết luận giá trị lớn nhất hoặc giá trị nhỏ nhất của $F(x; y)$.',
          },
        ],
        notes: [
          {
            type: 'nhan_xet',
            title: 'Nhận xét khi giải bài toán tối ưu thực tế',
            content:
              '• Luôn đặt đầy đủ các ràng buộc không âm ($x \\ge 0, y \\ge 0$) theo ý nghĩa thực tế của bài toán.\n• Toạ độ mỗi đỉnh của miền đa giác được tìm bằng cách giải hệ $2$ phương trình bậc nhất hai ẩn của hai đường thẳng bờ cắt nhau tại đỉnh đó.',
          },
        ],
        tikzType: 'theory_bai4_linear_opt',
        tikzCaption: 'Giá trị lớn nhất / nhỏ nhất của F(x; y) = ax + by luôn đạt tại một đỉnh của miền đa giác nghiệm',
      },
    ],
    quickFormulas: [
      {
        name: 'Miền nghiệm của hệ BPT',
        expression: 'D = D_1 \\cap D_2 \\cap \\dots \\cap D_k',
        description: 'Miền không bị gạch là giao các miền nghiệm của từng bất phương trình trong hệ.',
      },
      {
        name: 'Định lí cực trị trên miền đa giác',
        expression: '\\max / \\min_{(x;y) \\in \\text{đa giác}} F(x; y) \\text{ đạt tại một trong các đỉnh } A_i',
        description: 'Tính giá trị F(x; y) = ax + by tại tất cả các đỉnh của miền đa giác rồi so sánh.',
      },
    ],
  },

  // =========================================================================
  // BÀI 5: GIÁ TRỊ LƯỢNG GIÁC CỦA MỘT GÓC TỪ 0° ĐẾN 180° (SGK Toán 10 Tập 1 - Trang 33 đến 37)
  // =========================================================================
  {
    lessonId: 'bai-5',
    lessonNumber: 5,
    name: 'Bài 5',
    topicTitle: 'Giá trị lượng giác của một góc từ 0° đến 180°',
    chapter: 'Chương III. Hệ thức lượng trong tam giác',
    volume: 'Tập 1',
    pageRange: 'SGK Tập 1 · Trang 33 – 37',
    terms: [
      'Giá trị lượng giác của một góc',
      'Hai góc bù nhau',
      'Nửa đường tròn đơn vị',
    ],
    objectives: [
      'Nhận biết giá trị lượng giác của một góc từ $0^\\circ$ đến $180^\\circ$.',
      'Giải thích hệ thức liên hệ giữa các giá trị lượng giác của hai góc phụ nhau, bù nhau.',
      'Sử dụng máy tính cầm tay để tính các giá trị lượng giác của một góc.',
      'Vận dụng giải một số bài toán có nội dung thực tiễn.',
    ],
    sections: [
      {
        id: 'bai-5-sec-1',
        title: '1. Giá trị lượng giác của một góc',
        theoryPoints: [
          'Trong mặt phẳng toạ độ $Oxy$, nửa đường tròn tâm $O$, bán kính $R = 1$ nằm phía trên trục hoành được gọi là **nửa đường tròn đơn vị**.',
          'Với mỗi góc $\\alpha$ ($0^\\circ \\le \\alpha \\le 180^\\circ$), gọi $M(x_0; y_0)$ là điểm duy nhất trên nửa đường tròn đơn vị sao cho $\\widehat{xOM} = \\alpha$. Khi đó:',
          '• **sin** của góc $\\alpha$ là tung độ $y_0$ của điểm $M$, kí hiệu là $\\sin\\alpha = y_0$;',
          '• **côsin** của góc $\\alpha$ là hoành độ $x_0$ của điểm $M$, kí hiệu là $\\cos\\alpha = x_0$;',
          '• Khi $\\alpha \\ne 90^\\circ$ (hay $x_0 \\ne 0$), **tang** của $\\alpha$ là $\\dfrac{y_0}{x_0}$, kí hiệu là $\\tan\\alpha = \\dfrac{y_0}{x_0}$;',
          '• Khi $\\alpha \\ne 0^\\circ$ và $\\alpha \\ne 180^\\circ$ (hay $y_0 \\ne 0$), **côtang** của $\\alpha$ là $\\dfrac{x_0}{y_0}$, kí hiệu là $\\cot\\alpha = \\dfrac{x_0}{y_0}$.',
          '**Dấu của các giá trị lượng giác:** Với $0^\\circ < \\alpha < 180^\\circ$ thì $\\sin\\alpha > 0$. Nếu $0^\\circ < \\alpha < 90^\\circ$ (góc nhọn) thì $\\cos\\alpha > 0, \\tan\\alpha > 0, \\cot\\alpha > 0$; nếu $90^\\circ < \\alpha < 180^\\circ$ (góc tù) thì $\\cos\\alpha < 0, \\tan\\alpha < 0, \\cot\\alpha < 0$.',
        ],
        formulas: [
          {
            label: 'Khung kiến thức: Liên hệ giữa tan α, cot α, sin α, cos α & Hệ thức cơ bản (SGK trang 34, 37)',
            formula:
              '$$\\tan\\alpha = \\frac{\\sin\\alpha}{\\cos\\alpha}\\; (\\alpha \\ne 90^\\circ);\\quad \\cot\\alpha = \\frac{\\cos\\alpha}{\\sin\\alpha}\\; (\\alpha \\notin \\{0^\\circ; 180^\\circ\\});\\quad \\tan\\alpha = \\frac{1}{\\cot\\alpha}\\; (\\alpha \\notin \\{0^\\circ; 90^\\circ; 180^\\circ\\})$$\n$$\\sin^2\\alpha + \\cos^2\\alpha = 1;\\quad 1 + \\tan^2\\alpha = \\frac{1}{\\cos^2\\alpha}\\; (\\alpha \\ne 90^\\circ);\\quad 1 + \\cot^2\\alpha = \\frac{1}{\\sin^2\\alpha}\\; (0^\\circ < \\alpha < 180^\\circ)$$',
          },
          {
            label: 'Bảng giá trị lượng giác của một số góc đặc biệt (SGK trang 34)',
            formula:
              'Sau đây là bảng giá trị lượng giác (GTLG) của một số góc đặc biệt mà chúng ta nên nhớ:',
            table: {
              cornerTopRight: '$\\alpha$',
              cornerBottomLeft: 'GTLG',
              headers: [
                '$0^\\circ$',
                '$30^\\circ$',
                '$45^\\circ$',
                '$60^\\circ$',
                '$90^\\circ$',
                '$120^\\circ$',
                '$135^\\circ$',
                '$150^\\circ$',
                '$180^\\circ$',
              ],
              rows: [
                {
                  rowHeader: '$\\sin\\alpha$',
                  cells: [
                    '$0$',
                    '$\\dfrac{1}{2}$',
                    '$\\dfrac{\\sqrt{2}}{2}$',
                    '$\\dfrac{\\sqrt{3}}{2}$',
                    '$1$',
                    '$\\dfrac{\\sqrt{3}}{2}$',
                    '$\\dfrac{\\sqrt{2}}{2}$',
                    '$\\dfrac{1}{2}$',
                    '$0$',
                  ],
                },
                {
                  rowHeader: '$\\cos\\alpha$',
                  cells: [
                    '$1$',
                    '$\\dfrac{\\sqrt{3}}{2}$',
                    '$\\dfrac{\\sqrt{2}}{2}$',
                    '$\\dfrac{1}{2}$',
                    '$0$',
                    '$-\\dfrac{1}{2}$',
                    '$-\\dfrac{\\sqrt{2}}{2}$',
                    '$-\\dfrac{\\sqrt{3}}{2}$',
                    '$-1$',
                  ],
                },
                {
                  rowHeader: '$\\tan\\alpha$',
                  cells: [
                    '$0$',
                    '$\\dfrac{\\sqrt{3}}{3}$',
                    '$1$',
                    '$\\sqrt{3}$',
                    '$\\parallel$',
                    '$-\\sqrt{3}$',
                    '$-1$',
                    '$-\\dfrac{\\sqrt{3}}{3}$',
                    '$0$',
                  ],
                },
                {
                  rowHeader: '$\\cot\\alpha$',
                  cells: [
                    '$\\parallel$',
                    '$\\sqrt{3}$',
                    '$1$',
                    '$\\dfrac{\\sqrt{3}}{3}$',
                    '$0$',
                    '$-\\dfrac{\\sqrt{3}}{3}$',
                    '$-1$',
                    '$-\\sqrt{3}$',
                    '$\\parallel$',
                  ],
                },
              ],
            },
            note: '**Chú ý:** Trong bảng, kí hiệu "$\\parallel$" để chỉ giá trị lượng giác không xác định.',
          },
        ],
        notes: [
          {
            type: 'chu_y',
            title: 'Chú ý về dấu và điều kiện xác định (SGK trang 34–35)',
            content:
              '• Với mọi góc $0^\\circ \\le \\alpha \\le 180^\\circ$: luôn có $0 \\le \\sin\\alpha \\le 1$ và $-1 \\le \\cos\\alpha \\le 1$.\n• Nếu $\\alpha$ là **góc nhọn** ($0^\\circ < \\alpha < 90^\\circ$) thì $\\sin\\alpha, \\cos\\alpha, \\tan\\alpha, \\cot\\alpha$ đều **dương**.\n• Nếu $\\alpha$ là **góc tù** ($90^\\circ < \\alpha < 180^\\circ$) thì $\\sin\\alpha > 0$ còn $\\cos\\alpha, \\tan\\alpha, \\cot\\alpha$ đều **âm**.\n• $\\tan 90^\\circ$, $\\cot 0^\\circ$, $\\cot 180^\\circ$ không xác định.',
          },
        ],
        tikzType: 'theory_bai5_unit_semicircle',
        tikzCaption: 'Hình 3.1 (SGK Tập 1, trang 33): Nửa đường tròn đơn vị xác định $\\sin\\alpha = y_0$ và $\\cos\\alpha = x_0$',
      },
      {
        id: 'bai-5-sec-2',
        title: '2. Mối quan hệ giữa các giá trị lượng giác của hai góc bù nhau và phụ nhau',
        theoryPoints: [
          '**Hai góc bù nhau ($\\alpha$ và $180^\\circ - \\alpha$):** Hai góc bù nhau có sin bằng nhau; có côsin, tang, côtang đối nhau.',
          '**Hai góc phụ nhau ($\\alpha$ và $90^\\circ - \\alpha$, với $0^\\circ \\le \\alpha \\le 90^\\circ$):** Hai góc phụ nhau có sin góc này bằng côsin góc kia, tang góc này bằng côtang góc kia.',
        ],
        formulas: [
          {
            label: 'Khung kiến thức: Hai góc bù nhau α và 180° − α (SGK trang 36)',
            formula:
              '$$\\sin(180^\\circ - \\alpha) = \\sin\\alpha;\\qquad \\cos(180^\\circ - \\alpha) = -\\cos\\alpha$$\n$$\\tan(180^\\circ - \\alpha) = -\\tan\\alpha\\; (\\alpha \\ne 90^\\circ);\\qquad \\cot(180^\\circ - \\alpha) = -\\cot\\alpha\\; (0^\\circ < \\alpha < 180^\\circ)$$',
            note: 'Đối với hai góc phụ nhau ($0^\\circ \\le \\alpha \\le 90^\\circ$): $\\sin(90^\\circ - \\alpha) = \\cos\\alpha$, $\\cos(90^\\circ - \\alpha) = \\sin\\alpha$, $\\tan(90^\\circ - \\alpha) = \\cot\\alpha$, $\\cot(90^\\circ - \\alpha) = \\tan\\alpha$.',
          },
        ],
        notes: [
          {
            type: 'nhan_xet',
            title: 'Nhận xét quan trọng khi dùng hệ thức $\\sin^2\\alpha + \\cos^2\\alpha = 1$',
            content:
              '• Khi biết $\\sin\\alpha = m$ ($0 < m < 1$), có **hai** góc $\\alpha$ bù nhau thoả mãn, do đó $\\cos\\alpha = \\pm\\sqrt{1 - m^2}$ (cần dựa vào giả thiết $\\alpha$ nhọn hay tù để chọn đúng dấu).\n• Trong tam giác $ABC$ bất kì: $A + B + C = 180^\\circ \\Rightarrow \\sin(A + B) = \\sin C$ và $\\cos(A + B) = -\\cos C$.',
          },
        ],
        tikzType: 'theory_bai5_supplementary_angles',
        tikzCaption: 'Hình 3.3 (SGK Tập 1, trang 36): Minh hoạ hai góc bù nhau α và 180° − α trên nửa đường tròn đơn vị',
      },
    ],
    quickFormulas: [
      {
        name: 'Định nghĩa trên nửa đường tròn đơn vị',
        expression: 'M(x_0; y_0):\\; \\sin\\alpha = y_0,\\; \\cos\\alpha = x_0,\\; \\tan\\alpha = \\frac{y_0}{x_0},\\; \\cot\\alpha = \\frac{x_0}{y_0}',
        description: 'Với $0^\\circ \\le \\alpha \\le 180^\\circ$, tung độ $y_0 \\ge 0$ nên $\\sin\\alpha \\ge 0$.',
      },
      {
        name: 'Hai góc bù nhau (α và 180° − α)',
        expression: '\\sin(180^\\circ - \\alpha) = \\sin\\alpha,\\quad \\cos(180^\\circ - \\alpha) = -\\cos\\alpha',
        description: 'Ghi nhớ: "Sin bù, phụ chéo" (tan và cot của hai góc bù nhau cũng đối nhau).',
      },
      {
        name: 'Hệ thức lượng giác cơ bản',
        expression: '\\sin^2\\alpha + \\cos^2\\alpha = 1,\\quad 1 + \\tan^2\\alpha = \\frac{1}{\\cos^2\\alpha},\\quad 1 + \\cot^2\\alpha = \\frac{1}{\\sin^2\\alpha}',
        description: 'Áp dụng để tính các giá trị lượng giác còn lại khi biết một giá trị lượng giác.',
      },
    ],
  },

  // =========================================================================
  // BÀI 6: HỆ THỨC LƯỢNG TRONG TAM GIÁC (SGK Toán 10 Tập 1 - Trang 38 đến 43)
  // =========================================================================
  {
    lessonId: 'bai-6',
    lessonNumber: 6,
    name: 'Bài 6',
    topicTitle: 'Hệ thức lượng trong tam giác',
    chapter: 'Chương III. Hệ thức lượng trong tam giác',
    volume: 'Tập 1',
    pageRange: 'SGK Tập 1 · Trang 38 – 43',
    terms: [
      'Định lí côsin',
      'Định lí sin',
      'Công thức tính diện tích',
      'Giải tam giác',
    ],
    objectives: [
      'Hiểu định lí côsin, định lí sin, công thức tính diện tích tam giác.',
      'Giải tam giác và giải quyết một số bài toán trong đo đạc.',
    ],
    sections: [
      {
        id: 'bai-6-sec-1',
        title: '1. Định lí côsin',
        theoryPoints: [
          'Đối với tam giác $ABC$, ta thường kí hiệu $A, B, C$ là các góc của tam giác tại đỉnh tương ứng; $a = BC, b = CA, c = AB$ tương ứng là độ dài của các cạnh đối diện với đỉnh $A, B, C$; $p = \\dfrac{a + b + c}{2}$ là nửa chu vi; $S$ là diện tích; $R, r$ tương ứng là bán kính đường tròn ngoại tiếp, nội tiếp tam giác.',
          'Định lí Pythagore là trường hợp đặc biệt của định lí côsin khi góc của tam giác bằng $90^\\circ$ ($\\cos 90^\\circ = 0$).',
        ],
        formulas: [
          {
            label: 'Khung kiến thức: Định lí côsin trong tam giác ABC (SGK trang 39)',
            formula:
              '$$a^2 = b^2 + c^2 - 2bc\\cos A$$\n$$b^2 = c^2 + a^2 - 2ca\\cos B$$\n$$c^2 = a^2 + b^2 - 2ab\\cos C$$',
            note: 'Hệ quả tính côsin góc theo ba cạnh: $\\cos A = \\dfrac{b^2 + c^2 - a^2}{2bc}$; $\\cos B = \\dfrac{c^2 + a^2 - b^2}{2ca}$; $\\cos C = \\dfrac{a^2 + b^2 - c^2}{2ab}$.',
          },
        ],
        notes: [
          {
            type: 'nhan_xet',
            title: 'Nhận xét về dấu của cos A và hình dạng tam giác',
            content:
              '• Góc $A$ nhọn $\\iff b^2 + c^2 > a^2$; góc $A$ vuông $\\iff b^2 + c^2 = a^2$ (Định lí Pythagore); góc $A$ tù $\\iff b^2 + c^2 < a^2$.\n• Trong một tam giác, góc đối diện với cạnh lớn nhất là góc lớn nhất.',
          },
        ],
        tikzType: 'theory_bai6_cosine_triangle',
        tikzCaption: 'Kí hiệu các cạnh a = BC, b = CA, c = AB và các góc A, B, C trong Định lí côsin',
      },
      {
        id: 'bai-6-sec-2',
        title: '2. Định lí sin',
        theoryPoints: [
          'Mối liên hệ giữa độ dài ba cạnh, sin của ba góc và bán kính $R$ của đường tròn ngoại tiếp tam giác $ABC$ được thể hiện qua **Định lí sin**.',
        ],
        formulas: [
          {
            label: 'Khung kiến thức: Định lí sin trong tam giác ABC (SGK trang 39)',
            formula: '$$\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C} = 2R$$',
            note: 'Từ định lí sin suy ra: $a = 2R\\sin A,\\; b = 2R\\sin B,\\; c = 2R\\sin C$ và $R = \\dfrac{a}{2\\sin A} = \\dfrac{b}{2\\sin B} = \\dfrac{c}{2\\sin C}$.',
          },
        ],
        notes: [
          {
            type: 'chu_y',
            title: 'Chú ý khi vận dụng Định lí sin',
            content:
              '• Định lí sin đặc biệt hiệu quả khi biết **một cạnh và hai góc** (suy ra ngay góc thứ ba nhờ $A + B + C = 180^\\circ$) hoặc khi cần tính **bán kính đường tròn ngoại tiếp $R$**.\n• Nếu tính góc từ $\\sin B$, cần kiểm tra xem góc $B$ có thể là góc tù hay không (nên ưu tiên tính góc đối diện với cạnh nhỏ hơn vì góc đó chắc chắn là góc nhọn).',
          },
        ],
        tikzType: 'theory_bai6_sine_circumcircle',
        tikzCaption: 'Hình 3.7 (SGK Tập 1, trang 39): Tam giác ABC nội tiếp đường tròn (O; R) trong Định lí sin',
      },
      {
        id: 'bai-6-sec-3',
        title: '3. Giải tam giác và ứng dụng thực tế',
        theoryPoints: [
          'Việc tính độ dài các cạnh và số đo các góc của một tam giác khi biết một số yếu tố của tam giác đó được gọi là **giải tam giác**.',
          'Trong đo đạc thực tế (tính chiều cao toà nhà/cây, tính khoảng cách giữa hai điểm không thể đo trực tiếp qua sông hay qua vật cản), ta thường mô hình hoá bằng một hoặc hai tam giác rồi áp dụng định lí côsin và định lí sin.',
        ],
        formulas: [
          {
            label: 'Khung kiến thức: Ba trường hợp cơ bản của bài toán giải tam giác (SGK trang 40)',
            formula:
              '• **Trường hợp 1 (Biết hai cạnh và góc xen giữa — c.g.c):** Dùng **định lí côsin** tính cạnh thứ ba, sau đó dùng hệ quả định lí côsin (hoặc định lí sin) tính các góc còn lại.\n• **Trường hợp 2 (Biết ba cạnh — c.c.c):** Dùng **hệ quả định lí côsin** tính hai góc, rồi suy ra góc thứ ba từ tổng ba góc bằng $180^\\circ$.\n• **Trường hợp 3 (Biết một cạnh và hai góc — g.c.g):** Tìm góc thứ ba nhờ $A + B + C = 180^\\circ$, sau đó dùng **định lí sin** tính hai cạnh còn lại.',
          },
        ],
        notes: [
          {
            type: 'chu_y',
            title: 'Chú ý khi tính toán kết quả gần đúng (SGK trang 40)',
            content:
              'Khi giải tam giác bằng máy tính cầm tay, nên giữ nguyên giá trị trung gian (hoặc lưu vào bộ nhớ máy tính) và chỉ làm tròn ở kết quả cuối cùng để tránh tích luỹ sai số. Nhớ kiểm tra máy tính đang ở chế độ đơn vị **độ (Deg)**.',
          },
        ],
        tikzType: 'theory_bai6_solve_triangle_app',
        tikzCaption: 'Mô hình giải tam giác ứng dụng đo khoảng cách qua sông (SGK Tập 1, trang 40)',
      },
      {
        id: 'bai-6-sec-4',
        title: '4. Công thức tính diện tích tam giác',
        theoryPoints: [
          'Từ công thức diện tích tam giác theo cạnh đáy và chiều cao tương ứng, kết hợp với định lí sin, định lí côsin và bán kính đường tròn nội tiếp, ngoại tiếp, ta có các công thức tính diện tích tam giác $ABC$.',
        ],
        formulas: [
          {
            label: 'Khung kiến thức: Các công thức tính diện tích tam giác ABC & Công thức Heron (SGK trang 41)',
            formula:
              '$$S = pr = \\frac{(a + b + c)r}{2}$$\n$$S = \\frac{1}{2}bc\\sin A = \\frac{1}{2}ca\\sin B = \\frac{1}{2}ab\\sin C$$\n$$S = \\frac{abc}{4R}$$\n$$\\text{Công thức Heron: } S = \\sqrt{p(p - a)(p - b)(p - c)} \\quad \\text{với } p = \\frac{a + b + c}{2}$$',
            note: 'Công thức đường trung tuyến mở rộng (Bài 3.16 SGK trang 44): $m_a^2 = \\dfrac{2(b^2 + c^2) - a^2}{4}$.',
          },
        ],
        notes: [
          {
            type: 'nhan_xet',
            title: 'Nhận xét chọn nhanh công thức diện tích & suy ra r, R, chiều cao',
            content:
              '• Từ diện tích $S$, ta tính nhanh các yếu tố quan trọng khác của tam giác:\n  – Bán kính đường tròn nội tiếp: $r = \\dfrac{S}{p}$;\n  – Bán kính đường tròn ngoại tiếp: $R = \\dfrac{abc}{4S}$;\n  – Chiều cao tương ứng cạnh $a$: $h_a = \\dfrac{2S}{a}$.',
          },
        ],
        tikzType: 'theory_bai6_area_incircle',
        tikzCaption: 'Đường cao h_a và đường tròn nội tiếp (I; r) trong công thức tính diện tích tam giác ABC',
      },
    ],
    quickFormulas: [
      {
        name: 'Định lí côsin',
        expression: 'a^2 = b^2 + c^2 - 2bc\\cos A \\implies \\cos A = \\frac{b^2 + c^2 - a^2}{2bc}',
        description: 'Tính cạnh thứ ba khi biết 2 cạnh và góc xen giữa, hoặc tính góc khi biết 3 cạnh.',
      },
      {
        name: 'Định lí sin',
        expression: '\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C} = 2R',
        description: 'Liên hệ giữa cạnh, góc đối diện và bán kính đường tròn ngoại tiếp R.',
      },
      {
        name: 'Các công thức diện tích tam giác',
        expression: 'S = \\frac{1}{2}bc\\sin A = \\frac{abc}{4R} = pr = \\sqrt{p(p-a)(p-b)(p-c)}',
        description: 'Trong đó p = (a + b + c)/2 là nửa chu vi, R là bán kính ngoại tiếp, r là bán kính nội tiếp.',
      },
    ],
  },
];
