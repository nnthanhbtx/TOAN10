import React, { useState, useMemo, useRef, useEffect } from 'react';
import { LessonCatalogItem, ExamSet } from '../types/exam';
import { LESSON_THEORY_CATALOG } from '../data/lessonTheoryCatalog';
import { MathRenderer } from './MathRenderer';
import { TikzFigure } from './TikzFigure';
import {
  BookOpen,
  X,
  FileText,
  Play,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Sparkles,
  BookMarked,
  Bookmark,
  GraduationCap,
  Calculator,
  Search,
  List,
  PlusCircle,
  AlertTriangle,
  Lightbulb,
  ArrowUp,
} from 'lucide-react';

interface LessonCatalogModalProps {
  isOpen: boolean;
  onClose: () => void;
  lessons: LessonCatalogItem[];
  currentExamId: string;
  selectedLessonId: string;
  onSelectLesson: (lessonId: string) => void;
  onSelectPracticeExam: (exam: ExamSet, lessonId: string) => void;
  onOpenImportForLesson?: (lesson: LessonCatalogItem) => void;
}

export const LessonCatalogModal: React.FC<LessonCatalogModalProps> = ({
  isOpen,
  onClose,
  lessons,
  currentExamId,
  selectedLessonId,
  onSelectLesson,
  onSelectPracticeExam,
  onOpenImportForLesson,
}) => {
  // Mặc định mở thẳng vào nội dung Lý Thuyết lớn, rõ ràng ngay khi mở
  const [activeSubSection, setActiveSubSection] = useState<'theory' | 'exams'>('theory');
  // Mặc định ẩn danh sách ở mobile để mở thẳng khung đọc Lý thuyết rộng 100%; có thể bật/tắt bằng 1 chạm
  const [showSidebarDesktop, setShowSidebarDesktop] = useState<boolean>(true);
  const [showMobileDrawer, setShowMobileDrawer] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [volumeFilter, setVolumeFilter] = useState<'all' | 'Tập 1' | 'Tập 2'>('all');
  // Cỡ chữ Lý thuyết mặc định LỚN (large) để đọc cực rõ trên điện thoại và máy tính
  const [theoryFontSize, setTheoryFontSize] = useState<'normal' | 'large' | 'xlarge'>('large');

  const contentScrollRef = useRef<HTMLDivElement | null>(null);
  const quickStripRef = useRef<HTMLDivElement | null>(null);

  const filteredLessons = useMemo(() => {
    return lessons.filter((lesson) => {
      const lessonNum = parseInt(lesson.id.replace('bai-', ''), 10);
      const vol = lessonNum <= 14 ? 'Tập 1' : 'Tập 2';
      if (volumeFilter !== 'all' && vol !== volumeFilter) return false;
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase().trim();
      return (
        lesson.name.toLowerCase().includes(q) ||
        lesson.topicTitle.toLowerCase().includes(q) ||
        lesson.chapter.toLowerCase().includes(q)
      );
    });
  }, [lessons, volumeFilter, searchQuery]);

  const activeLessonIndex = useMemo(() => {
    const idx = lessons.findIndex((l) => l.id === selectedLessonId);
    return idx >= 0 ? idx : 0;
  }, [lessons, selectedLessonId]);

  const activeLesson = lessons[activeLessonIndex] || lessons[0];

  const activeTheory = useMemo(
    () =>
      LESSON_THEORY_CATALOG.find((t) => t.lessonId === activeLesson.id) ||
      LESSON_THEORY_CATALOG[0],
    [activeLesson.id]
  );

  // Tự động cuộn lên đầu bài và đưa chip bài đang xem vào giữa thanh chọn nhanh 1 chạm
  useEffect(() => {
    if (!isOpen) return;
    if (contentScrollRef.current) {
      contentScrollRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
    const strip = quickStripRef.current;
    const activeChip = strip?.querySelector<HTMLElement>(
      `[data-lesson-chip="${activeLesson.id}"]`
    );
    if (strip && activeChip) {
      const targetLeft = activeChip.offsetLeft - strip.clientWidth / 2 + activeChip.clientWidth / 2;
      strip.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
    }
  }, [activeLesson.id, activeSubSection, isOpen]);

  // Hỗ trợ phím Esc để đóng nhanh
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const practiceExamsList = activeLesson.practiceExams;
  const prevLesson = activeLessonIndex > 0 ? lessons[activeLessonIndex - 1] : null;
  const nextLesson = activeLessonIndex < lessons.length - 1 ? lessons[activeLessonIndex + 1] : null;

  const handlePickLesson = (lessonId: string, subSection: 'theory' | 'exams' = activeSubSection) => {
    onSelectLesson(lessonId);
    setActiveSubSection(subSection);
    setShowMobileDrawer(false);
  };

  const scrollToTheoryBlock = (blockId: string) => {
    const container = contentScrollRef.current;
    const target = document.getElementById(blockId);
    if (!container || !target) return;
    const containerTop = container.getBoundingClientRect().top;
    const targetTop = target.getBoundingClientRect().top;
    const nextTop = container.scrollTop + (targetTop - containerTop) - 16;
    container.scrollTo({ top: Math.max(0, nextTop), behavior: 'smooth' });
  };

  // Thang cỡ chữ to rõ, tối ưu khả năng đọc Toán học dài trên cả điện thoại và màn hình lớn
  const bodySizeClass =
    theoryFontSize === 'xlarge'
      ? 'text-[20px] sm:text-[22px] leading-[1.8] [&_.katex]:text-[1.24em]'
      : theoryFontSize === 'large'
      ? 'text-[18px] sm:text-[20px] leading-[1.78] [&_.katex]:text-[1.18em]'
      : 'text-[16px] sm:text-[18px] leading-[1.72] [&_.katex]:text-[1.12em]';

  const formulaSizeClass =
    theoryFontSize === 'xlarge'
      ? 'text-[20px] sm:text-[23px] leading-[1.8] [&_.katex]:text-[1.28em]'
      : theoryFontSize === 'large'
      ? 'text-[18px] sm:text-[21px] leading-[1.75] [&_.katex]:text-[1.22em]'
      : 'text-[16px] sm:text-[19px] leading-[1.7] [&_.katex]:text-[1.15em]';

  const headingSizeClass =
    theoryFontSize === 'xlarge'
      ? 'text-xl sm:text-3xl'
      : theoryFontSize === 'large'
      ? 'text-lg sm:text-2xl'
      : 'text-base sm:text-xl';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#040817] sm:bg-black/85 sm:backdrop-blur-sm sm:p-2 md:p-3 overflow-hidden animate-fadeIn">
      <div className="bg-[#060f23] sm:border sm:border-sky-800/80 sm:rounded-2xl max-w-[1600px] w-full h-full flex flex-col shadow-2xl overflow-hidden text-white">
        {/* Top Bar gọn, rõ: Nút Mục lục (1 chạm) + Tên bài + Đổi cỡ chữ A/A+/A++ + Đóng */}
        <div className="flex items-center justify-between gap-2 px-3 sm:px-5 py-2.5 sm:py-3 bg-[#08132d] border-b border-sky-800/70 shrink-0 pt-safe">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            {/* 1 chạm bật/tắt Mục lục trên điện thoại */}
            <button
              type="button"
              onClick={() => setShowMobileDrawer((v) => !v)}
              className="lg:hidden min-h-[42px] px-3 py-1.5 rounded-xl bg-[#0d1d42] hover:bg-sky-900 border border-cyan-500/50 text-cyan-200 font-bold text-xs flex items-center gap-1.5 shrink-0 touch-manipulation active:scale-95"
              title="Mở danh sách 27 bài học"
            >
              <List className="w-4 h-4 text-cyan-400" />
              <span>Mục lục</span>
            </button>

            {/* 1 chạm ẩn/hiện Mục lục trên máy tính để phóng rộng Lý thuyết 100% */}
            <button
              type="button"
              onClick={() => setShowSidebarDesktop((v) => !v)}
              className="hidden lg:inline-flex min-h-[40px] px-3 py-1.5 rounded-xl bg-[#0d1d42] hover:bg-sky-900 border border-sky-700/80 text-sky-200 hover:text-white font-bold text-xs items-center gap-1.5 shrink-0 transition-colors"
              title={showSidebarDesktop ? 'Ẩn mục lục để xem Lý thuyết rộng toàn màn hình' : 'Hiện mục lục 27 bài'}
            >
              <List className="w-4 h-4 text-cyan-400" />
              <span>{showSidebarDesktop ? 'Mở rộng màn hình' : 'Hiện mục lục (27 bài)'}</span>
            </button>

            <div className="hidden sm:flex w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 items-center justify-center text-[#040817] shadow-md shrink-0">
              <BookOpen className="w-5 h-5 stroke-[2.2]" />
            </div>

            <div className="min-w-0">
              <h2 className="text-sm sm:text-lg font-extrabold text-white tracking-tight truncate">
                {activeLesson.name}: {activeLesson.topicTitle}
              </h2>
              <p className="hidden sm:block text-xs text-sky-300/90 truncate">
                {activeLesson.chapter} · Lý thuyết chuẩn SGK & {practiceExamsList.length} Đề ôn tập
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Chỉnh cỡ chữ Lý thuyết trực tiếp bằng 1 chạm */}
            <div className="flex items-center bg-[#040a1a] border border-sky-800/80 rounded-xl p-0.5 text-xs">
              {(
                [
                  { id: 'normal', label: 'A' },
                  { id: 'large', label: 'A+' },
                  { id: 'xlarge', label: 'A++' },
                ] as const
              ).map((sz) => (
                <button
                  key={sz.id}
                  type="button"
                  onClick={() => setTheoryFontSize(sz.id)}
                  className={`min-w-[36px] min-h-[36px] px-2 py-1 rounded-lg font-bold touch-manipulation select-none active:scale-95 transition-colors ${
                    theoryFontSize === sz.id
                      ? 'bg-cyan-400 text-[#040817]'
                      : 'text-sky-300 hover:text-white'
                  }`}
                  title="Chỉnh cỡ chữ lý thuyết to rõ hơn"
                >
                  {sz.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="min-w-[42px] min-h-[42px] p-2 rounded-xl bg-[#0b1739] hover:bg-rose-900/60 text-sky-200 hover:text-white border border-sky-800 transition-colors flex items-center justify-center shrink-0 touch-manipulation active:scale-95"
              title="Đóng màn hình Lý thuyết"
              aria-label="Đóng"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Thanh trượt ngang 1 chạm chọn nhanh Bài 1 -> Bài 27 (cực tiện trượt 1 ngón tay & chạm là xem ngay) */}
        <div className="bg-[#050c1e] border-b border-sky-900/70 px-2.5 sm:px-5 py-2 shrink-0">
          <div
            ref={quickStripRef}
            className="flex items-center gap-1.5 overflow-x-auto no-scrollbar touch-pan-x"
          >
            {lessons.map((lesson) => {
              const isSelected = lesson.id === activeLesson.id;
              return (
                <button
                  key={lesson.id}
                  type="button"
                  data-lesson-chip={lesson.id}
                  onClick={() => handlePickLesson(lesson.id)}
                  className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 touch-manipulation select-none active:scale-95 transition-colors border ${
                    isSelected
                      ? 'bg-cyan-400 text-[#040817] border-cyan-300 font-black shadow-md'
                      : 'bg-[#0b1739] text-sky-200 border-sky-900/80 hover:border-cyan-500/60 hover:text-white'
                  }`}
                >
                  {lesson.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Khung nội dung chính: Sidebar (tuỳ chọn ẩn/hiện) + Khung đọc Lý thuyết lớn, thoáng */}
        <div className="flex-1 min-h-0 flex relative overflow-hidden">
          {/* Sidebar Mục lục trên Desktop (lg+) - có thể ẩn bằng 1 chạm */}
          {showSidebarDesktop && (
            <aside className="hidden lg:flex lg:flex-col w-80 xl:w-[340px] shrink-0 bg-[#050c1d] border-r border-sky-900/70 min-h-0">
              <div className="p-3 border-b border-sky-900/60 space-y-2 shrink-0">
                <div className="relative">
                  <Search className="w-4 h-4 text-sky-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Tìm nhanh Bài 1 – Bài 27..."
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-[#0b1739] border border-sky-800/80 text-sm text-white placeholder-sky-400/60 focus:outline-none focus:border-cyan-400"
                  />
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  {(['all', 'Tập 1', 'Tập 2'] as const).map((vol) => (
                    <button
                      key={vol}
                      type="button"
                      onClick={() => setVolumeFilter(vol)}
                      className={`min-h-[36px] py-1.5 px-2 rounded-lg text-xs font-bold border transition-colors ${
                        volumeFilter === vol
                          ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                          : 'bg-[#0b1739] border-sky-900 text-sky-300 hover:text-white'
                      }`}
                    >
                      {vol === 'all' ? 'Tất cả' : vol}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex-1 overflow-y-auto ios-scroll p-2.5 space-y-1.5">
                {filteredLessons.map((lesson) => {
                  const isSelected = activeLesson.id === lesson.id;
                  return (
                    <button
                      key={lesson.id}
                      type="button"
                      onClick={() => handlePickLesson(lesson.id)}
                      className={`w-full min-h-[54px] flex items-center gap-3 p-2.5 rounded-xl border text-left transition-colors ${
                        isSelected
                          ? 'bg-[#0e204b] border-cyan-400 text-white shadow-md'
                          : 'bg-[#081229] border-sky-900/50 text-slate-200 hover:border-sky-700 hover:bg-[#0b1838]'
                      }`}
                    >
                      <span
                        className={`px-2.5 py-1 rounded-lg font-mono text-xs font-black shrink-0 ${
                          isSelected
                            ? 'bg-cyan-400 text-[#040817]'
                            : 'bg-[#0d1d42] text-cyan-300 border border-sky-800'
                        }`}
                      >
                        {lesson.name}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="text-sm font-bold text-white leading-snug line-clamp-2">
                          {lesson.topicTitle}
                        </div>
                        <div className="text-xs text-sky-300/80 mt-0.5 truncate">
                          Lý thuyết · {lesson.practiceExams.length} Đề ôn
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </aside>
          )}

          {/* Drawer Mục lục 1 chạm trên Điện thoại / Tablet (< lg) */}
          {showMobileDrawer && (
            <div
              className="lg:hidden fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex"
              onClick={() => setShowMobileDrawer(false)}
            >
              <div
                className="w-[88%] max-w-sm bg-[#060f23] border-r border-cyan-500/40 h-full flex flex-col shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center justify-between p-3.5 border-b border-sky-900 bg-[#081430] pt-safe">
                  <span className="text-base font-extrabold text-white">
                    Chọn Bài Học (1 chạm)
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowMobileDrawer(false)}
                    className="min-w-[40px] min-h-[40px] rounded-xl bg-[#0b1739] border border-sky-800 text-sky-200 flex items-center justify-center"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="p-3 border-b border-sky-900/70 space-y-2 shrink-0">
                  <div className="relative">
                    <Search className="w-4 h-4 text-sky-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Tìm Bài 1 – Bài 27..."
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-[#0b1739] border border-sky-800 text-sm text-white placeholder-sky-400/60 focus:outline-none focus:border-cyan-400"
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(['all', 'Tập 1', 'Tập 2'] as const).map((vol) => (
                      <button
                        key={vol}
                        type="button"
                        onClick={() => setVolumeFilter(vol)}
                        className={`min-h-[38px] py-1.5 px-2 rounded-lg text-xs font-bold border ${
                          volumeFilter === vol
                            ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                            : 'bg-[#0b1739] border-sky-900 text-sky-300'
                        }`}
                      >
                        {vol === 'all' ? 'Tất cả (27)' : vol}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto ios-scroll p-3 space-y-2">
                  {filteredLessons.map((lesson) => {
                    const isSelected = activeLesson.id === lesson.id;
                    return (
                      <button
                        key={lesson.id}
                        type="button"
                        onClick={() => handlePickLesson(lesson.id, 'theory')}
                        className={`w-full min-h-[58px] flex items-center gap-3 p-3 rounded-xl border text-left touch-manipulation active:scale-[0.98] ${
                          isSelected
                            ? 'bg-[#0e204b] border-cyan-400 text-white shadow-md'
                            : 'bg-[#081229] border-sky-900/60 text-slate-100'
                        }`}
                      >
                        <span
                          className={`px-2.5 py-1.5 rounded-lg font-mono text-xs font-black shrink-0 ${
                            isSelected
                              ? 'bg-cyan-400 text-[#040817]'
                              : 'bg-[#0d1d42] text-cyan-300 border border-sky-800'
                          }`}
                        >
                          {lesson.name}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="text-sm font-bold text-white leading-snug">
                            {lesson.topicTitle}
                          </div>
                          <div className="text-xs text-sky-300/85 mt-0.5">
                            {lesson.chapter} · {lesson.practiceExams.length} Đề ôn
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* KHUNG ĐỌC LÝ THUYẾT & ĐỀ ÔN LỚN, RÕ RÀNG, TRƯỢT MƯỢT 1 NGÓN TAY */}
          <div
            ref={contentScrollRef}
            className="flex-1 min-w-0 overflow-y-auto ios-scroll scroll-smooth px-3.5 sm:px-7 lg:px-10 py-4 sm:py-6"
          >
            <div className="max-w-5xl mx-auto space-y-6 pb-8">
              {/* Tiêu đề bài học lớn + 2 tab chuyển nhanh 1 chạm: Lý Thuyết | Đề Ôn */}
              <div className="p-4 sm:p-6 rounded-2xl bg-[#0a1634] border border-sky-800/80 space-y-4">
                <div className="space-y-1.5">
                  <div className="text-xs sm:text-sm font-semibold text-cyan-300">
                    {activeLesson.name} · {activeLesson.chapter}
                  </div>
                  <h3 className="text-xl sm:text-3xl font-extrabold text-white leading-snug text-balance">
                    {activeLesson.topicTitle}
                  </h3>
                </div>

                {/* 2 nút chuyển nhanh 1 chạm */}
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setActiveSubSection('theory')}
                    className={`min-h-[46px] py-2.5 px-4 rounded-xl text-sm sm:text-base font-extrabold border transition-colors flex items-center justify-center gap-2 touch-manipulation active:scale-[0.98] ${
                      activeSubSection === 'theory'
                        ? 'bg-amber-400 text-[#040817] border-amber-300 shadow-md'
                        : 'bg-[#071126] text-amber-300 border-sky-800 hover:border-amber-400/60'
                    }`}
                  >
                    <BookMarked className="w-5 h-5 shrink-0" />
                    <span>Lý Thuyết Trọng Tâm</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveSubSection('exams')}
                    className={`min-h-[46px] py-2.5 px-4 rounded-xl text-sm sm:text-base font-extrabold border transition-colors flex items-center justify-center gap-2 touch-manipulation active:scale-[0.98] ${
                      activeSubSection === 'exams'
                        ? 'bg-cyan-400 text-[#040817] border-cyan-300 shadow-md'
                        : 'bg-[#071126] text-cyan-300 border-sky-800 hover:border-cyan-400/60'
                    }`}
                  >
                    <FileText className="w-5 h-5 shrink-0" />
                    <span>{practiceExamsList.length} Đề Ôn ({activeLesson.name})</span>
                  </button>
                </div>

                {/* Thanh nhảy nhanh 1 chạm tới từng mục bên trong bài Lý thuyết */}
                {activeSubSection === 'theory' && activeTheory && (
                  <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pt-1 border-t border-sky-900/70 touch-pan-x">
                    <button
                      type="button"
                      onClick={() => scrollToTheoryBlock('theory-overview')}
                      className="min-h-[36px] px-3 py-1 rounded-lg bg-[#071126] hover:bg-sky-900/70 border border-sky-800 text-xs sm:text-sm font-semibold text-sky-200 whitespace-nowrap shrink-0 touch-manipulation active:scale-95"
                    >
                      Thuật ngữ & Mục tiêu
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollToTheoryBlock('theory-formulas')}
                      className="min-h-[36px] px-3 py-1 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 border border-amber-400/40 text-xs sm:text-sm font-bold text-amber-200 whitespace-nowrap shrink-0 touch-manipulation active:scale-95"
                    >
                      Công thức nhớ nhanh
                    </button>
                    {activeTheory.sections.map((sec, sIdx) => (
                      <button
                        key={sec.id}
                        type="button"
                        onClick={() => scrollToTheoryBlock(`theory-sec-${sec.id}`)}
                        className="min-h-[36px] px-3 py-1 rounded-lg bg-[#071126] hover:bg-sky-900/70 border border-sky-800 text-xs sm:text-sm font-semibold text-cyan-200 whitespace-nowrap shrink-0 touch-manipulation active:scale-95"
                      >
                        Mục {sIdx + 1}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* NỘI DUNG 1: LÝ THUYẾT CỦA BÀI HỌC (TO, RÕ, DỄ ĐỌC) */}
              {activeSubSection === 'theory' && activeTheory && (
                <div className="space-y-6 animate-fadeIn">
                  {/* Thuật ngữ & Yêu cầu cần đạt */}
                  <section
                    id="theory-overview"
                    className="grid grid-cols-1 md:grid-cols-12 gap-5 p-5 sm:p-6 rounded-2xl bg-[#0a1634] border border-sky-800/80"
                  >
                    <div className="md:col-span-5 space-y-3 md:border-r md:border-sky-800/70 md:pr-5">
                      <div className="flex items-center gap-2 text-sm sm:text-base font-extrabold text-rose-300">
                        <Bookmark className="w-4 h-4 text-rose-400 shrink-0" />
                        <span>Thuật ngữ cần nắm</span>
                      </div>
                      <ul className={`space-y-2 font-times text-slate-100 ${bodySizeClass}`}>
                        {activeTheory.terms.map((term, i) => (
                          <li key={i} className="flex items-start gap-2.5">
                            <span className="text-rose-400 font-bold shrink-0">•</span>
                            <span className="flex-1 min-w-0"><MathRenderer content={term} /></span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="md:col-span-7 space-y-3">
                      <div className="flex items-center gap-2 text-sm sm:text-base font-extrabold text-cyan-300">
                        <GraduationCap className="w-5 h-5 text-cyan-400 shrink-0" />
                        <span>Yêu cầu cần đạt (SGK)</span>
                      </div>
                      <ul className={`space-y-2.5 font-times text-slate-100 ${bodySizeClass}`}>
                        {activeTheory.objectives.map((obj, i) => (
                          <li key={i} className="flex items-start gap-2.5">
                            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-1" />
                            <div className="flex-1 min-w-0">
                              <MathRenderer content={obj} />
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </section>

                  {/* Công thức trọng tâm cần nhớ */}
                  <section id="theory-formulas" className="space-y-4">
                    <div className="flex items-center gap-2.5 pb-2 border-b border-amber-400/35">
                      <Calculator className="w-5 h-5 text-amber-300 shrink-0" />
                      <h4 className={`${headingSizeClass} font-extrabold text-amber-300`}>
                        Công thức trọng tâm — {activeTheory.name}
                      </h4>
                    </div>

                    <div className="grid grid-cols-1 gap-4">
                      {activeTheory.quickFormulas.map((qf, idx) => (
                        <div
                          key={idx}
                          className="p-4 sm:p-6 rounded-2xl bg-[#0d1a3a] border border-amber-400/50 space-y-3"
                        >
                          <div className="text-base sm:text-xl font-extrabold text-amber-300">
                            {idx + 1}. <MathRenderer content={qf.name} />
                          </div>
                          <div
                            className={`p-4 sm:p-5 rounded-xl bg-[#050c1e] border border-sky-800/80 text-white overflow-x-auto ios-scroll touch-pan-x ${formulaSizeClass}`}
                          >
                            <MathRenderer content={`$$${qf.expression}$$`} />
                          </div>
                          <div className={`font-times text-slate-100 ${bodySizeClass}`}>
                            <MathRenderer content={qf.description} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* Chi tiết lý thuyết theo từng mục SGK */}
                  <section className="space-y-5">
                    <div className="flex items-center gap-2.5 pb-2 border-b border-cyan-400/35">
                      <BookMarked className="w-5 h-5 text-cyan-300 shrink-0" />
                      <h4 className={`${headingSizeClass} font-extrabold text-cyan-300`}>
                        Nội dung lý thuyết chi tiết theo SGK
                      </h4>
                    </div>

                    {activeTheory.sections.map((sec) => (
                      <article
                        key={sec.id}
                        id={`theory-sec-${sec.id}`}
                        className="p-5 sm:p-7 rounded-2xl bg-[#0a1634] border border-sky-800/80 space-y-5"
                      >
                        <h5
                          className={`${headingSizeClass} font-extrabold text-white pb-3 border-b border-sky-800/80`}
                        >
                          <MathRenderer content={sec.title} />
                        </h5>

                        {sec.theoryPoints.length > 0 && (
                          <div className={`space-y-3.5 font-times text-slate-50 ${bodySizeClass}`}>
                            {sec.theoryPoints.map((pt, i) => (
                              <div key={i} className="leading-relaxed">
                                <MathRenderer content={pt} />
                              </div>
                            ))}
                          </div>
                        )}

                        {sec.formulas.length > 0 && (
                          <div className="space-y-4 pt-1">
                            {sec.formulas.map((fBox, fIdx) => (
                              <div
                                key={fIdx}
                                className="p-4 sm:p-6 rounded-2xl bg-[#0e1d42] border border-amber-400/70 space-y-3.5"
                              >
                                <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-amber-400/30">
                                  <div className="flex items-center gap-2 text-sm sm:text-lg font-extrabold text-amber-300">
                                    <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400 shrink-0" />
                                    <MathRenderer content={fBox.label} />
                                  </div>
                                  <span className="text-xs font-bold text-amber-200/90">
                                    Kiến thức trọng tâm
                                  </span>
                                </div>

                                {fBox.formula && (
                                  <div
                                    className={`font-times text-white whitespace-pre-line overflow-x-auto ios-scroll ${formulaSizeClass}`}
                                  >
                                    <MathRenderer content={fBox.formula} />
                                  </div>
                                )}

                                {fBox.table && (
                                  <div className="overflow-x-auto ios-scroll touch-pan-x rounded-xl border border-amber-400/60 bg-[#050c1e]">
                                    <table
                                      className={`w-full min-w-[640px] border-collapse text-white ${
                                        theoryFontSize === 'xlarge'
                                          ? 'text-base sm:text-lg'
                                          : 'text-sm sm:text-base'
                                      }`}
                                    >
                                      <thead>
                                        <tr className="bg-amber-500/20 text-amber-200">
                                          <th className="relative min-w-[88px] sm:min-w-[104px] h-14 p-0 border-b-2 border-r-2 border-amber-400/60 bg-amber-500/25 select-none">
                                            <svg
                                              className="absolute inset-0 w-full h-full pointer-events-none"
                                              viewBox="0 0 100 100"
                                              preserveAspectRatio="none"
                                            >
                                              <line
                                                x1="0"
                                                y1="0"
                                                x2="100"
                                                y2="100"
                                                stroke="rgba(251, 191, 36, 0.65)"
                                                strokeWidth="2"
                                              />
                                            </svg>
                                            <span className="absolute top-1.5 right-2.5 text-xs sm:text-sm font-extrabold text-amber-200">
                                              <MathRenderer
                                                content={fBox.table.cornerTopRight || '$\\alpha$'}
                                              />
                                            </span>
                                            <span className="absolute bottom-1.5 left-2.5 text-xs font-extrabold text-cyan-200 tracking-tight">
                                              <MathRenderer
                                                content={fBox.table.cornerBottomLeft || 'GTLG'}
                                              />
                                            </span>
                                          </th>
                                          {fBox.table.headers.map((hCell, hIdx) => (
                                            <th
                                              key={hIdx}
                                              className="px-3 py-3 text-center font-extrabold text-amber-200 border-b-2 border-r border-amber-400/50 last:border-r-0 whitespace-nowrap"
                                            >
                                              <MathRenderer content={hCell} />
                                            </th>
                                          ))}
                                        </tr>
                                      </thead>
                                      <tbody>
                                        {fBox.table.rows.map((row, rIdx) => (
                                          <tr
                                            key={rIdx}
                                            className={
                                              rIdx % 2 === 0
                                                ? 'bg-[#081533]/90 hover:bg-sky-900/40'
                                                : 'bg-[#0b1b3f]/90 hover:bg-sky-900/40'
                                            }
                                          >
                                            <th
                                              scope="row"
                                              className="px-3.5 py-3 text-center font-extrabold text-cyan-200 bg-[#0d214d] border-r-2 border-b border-amber-400/50 whitespace-nowrap"
                                            >
                                              <MathRenderer content={row.rowHeader} />
                                            </th>
                                            {row.cells.map((cell, cIdx) => (
                                              <td
                                                key={cIdx}
                                                className="px-3 py-3 text-center align-middle text-white font-semibold border-b border-r border-sky-800/80 last:border-r-0 whitespace-nowrap"
                                              >
                                                <MathRenderer content={cell} />
                                              </td>
                                            ))}
                                          </tr>
                                        ))}
                                      </tbody>
                                    </table>
                                  </div>
                                )}

                                {fBox.note && (
                                  <div
                                    className={`pt-3 border-t border-amber-500/30 font-times text-amber-100 ${bodySizeClass}`}
                                  >
                                    <MathRenderer content={fBox.note} />
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        )}

                        {sec.notes && sec.notes.length > 0 && (
                          <div className="space-y-3 pt-1">
                            {sec.notes.map((noteItem, nIdx) => {
                              const isChuY = noteItem.type === 'chu_y';
                              return (
                                <div
                                  key={nIdx}
                                  className={`p-4 sm:p-5 rounded-xl border space-y-2 ${
                                    isChuY
                                      ? 'bg-rose-950/35 border-rose-400/50'
                                      : 'bg-emerald-950/30 border-emerald-400/50'
                                  }`}
                                >
                                  <div
                                    className={`flex items-center gap-2 text-sm sm:text-base font-extrabold ${
                                      isChuY ? 'text-rose-300' : 'text-emerald-300'
                                    }`}
                                  >
                                    {isChuY ? (
                                      <AlertTriangle className="w-4 h-4 sm:w-5 sm:h-5 text-rose-400 shrink-0" />
                                    ) : (
                                      <Lightbulb className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-400 shrink-0" />
                                    )}
                                    <span>
                                      <MathRenderer
                                        content={
                                          noteItem.title ||
                                          (isChuY ? 'Chú ý quan trọng' : 'Nhận xét quan trọng')
                                        }
                                      />
                                    </span>
                                  </div>
                                  <div
                                    className={`font-times text-slate-100 whitespace-pre-line ${bodySizeClass}`}
                                  >
                                    <MathRenderer content={noteItem.content} />
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        )}

                        {(sec.tikzType || sec.tikzCode) && (
                          <div className="pt-2 max-w-3xl mx-auto">
                            <TikzFigure
                              type={sec.tikzType}
                              tikzCode={sec.tikzCode}
                              caption={sec.tikzCaption}
                              className="w-full !my-0"
                            />
                          </div>
                        )}
                      </article>
                    ))}
                  </section>
                </div>
              )}

              {/* NỘI DUNG 2: ĐỀ ÔN CỦA BÀI HỌC */}
              {activeSubSection === 'exams' && (
                <div className="space-y-4 animate-fadeIn">
                  <div className="grid grid-cols-1 gap-4">
                    {practiceExamsList.map((exam, idx) => {
                      const totalQ =
                        exam.part1.length +
                        exam.part2.length +
                        exam.part3.length +
                        (exam.part4?.length || 0);
                      const isCurrent = exam.id === currentExamId;

                      return (
                        <div
                          key={exam.id}
                          className={`p-5 sm:p-6 rounded-2xl border transition-colors flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${
                            isCurrent
                              ? 'bg-[#0c223c] border-emerald-400/70 shadow-lg'
                              : 'bg-[#0a1634] border-sky-800/80 hover:border-cyan-400/60'
                          }`}
                        >
                          <div className="space-y-2 min-w-0 flex-1">
                            <div className="text-xs sm:text-sm font-bold text-amber-300">
                              Đề ôn số {idx + 1}
                              {isCurrent ? ' · Đang mở' : ''}
                            </div>
                            <h4 className="text-base sm:text-xl font-extrabold text-white">
                              {exam.title}
                            </h4>
                            <div className="text-xs sm:text-sm text-sky-200/90 tabular-nums">
                              Tổng {totalQ} câu · Phần I: {exam.part1.length} · Phần II:{' '}
                              {exam.part2.length} · Phần III: {exam.part3.length}
                              {exam.part4 && exam.part4.length > 0
                                ? ` · Phần IV: ${exam.part4.length}`
                                : ''}{' '}
                              · {exam.durationMinutes} phút
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => {
                              onSelectPracticeExam(exam, activeLesson.id);
                              onClose();
                            }}
                            className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-teal-300 hover:from-cyan-300 hover:to-teal-200 text-[#040817] font-black text-sm sm:text-base shadow-md transition-transform active:scale-95 shrink-0 touch-manipulation"
                          >
                            <Play className="w-4 h-4 fill-current" />
                            <span>Làm Đề Ôn Số {idx + 1}</span>
                          </button>
                        </div>
                      );
                    })}
                  </div>

                  {onOpenImportForLesson && (
                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() => {
                          onOpenImportForLesson(activeLesson);
                          onClose();
                        }}
                        className="w-full min-h-[48px] px-4 py-3 rounded-2xl bg-[#0a1634] hover:bg-sky-950 border border-dashed border-cyan-500/60 text-cyan-300 hover:text-white text-sm sm:text-base font-bold flex items-center justify-center gap-2 transition-colors touch-manipulation"
                      >
                        <PlusCircle className="w-5 h-5 text-cyan-400 shrink-0" />
                        <span>Thêm Đề Từ File Word / PDF Riêng Cho {activeLesson.name}</span>
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Thanh điều hướng 1 chạm cố định đáy màn hình Lý thuyết: Bài trước | Lên đầu | Bài tiếp */}
        <div className="bg-[#08132d] border-t border-sky-800/80 px-3 sm:px-6 py-2 pb-safe shrink-0">
          <div className="max-w-5xl mx-auto flex items-center justify-between gap-2">
            <button
              type="button"
              disabled={!prevLesson}
              onClick={() => prevLesson && handlePickLesson(prevLesson.id)}
              className={`min-h-[44px] px-3 sm:px-4 py-2 rounded-xl border text-xs sm:text-sm font-bold flex items-center gap-1.5 touch-manipulation active:scale-95 transition-colors ${
                prevLesson
                  ? 'bg-[#0c1b3e] hover:bg-sky-900 border-sky-700 text-white'
                  : 'bg-[#060f23] border-sky-950 text-slate-600 cursor-not-allowed'
              }`}
            >
              <ChevronLeft className="w-4 h-4 shrink-0" />
              <span className="truncate max-w-[110px] sm:max-w-none">
                {prevLesson ? prevLesson.name : 'Đầu chương'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => contentScrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' })}
              className="min-h-[44px] px-3.5 sm:px-4 py-2 rounded-xl bg-[#0c1b3e] hover:bg-sky-900 border border-cyan-500/40 text-cyan-200 text-xs sm:text-sm font-bold flex items-center gap-1.5 touch-manipulation active:scale-95"
              title="Cuộn nhanh lên đầu bài"
            >
              <ArrowUp className="w-4 h-4 shrink-0" />
              <span>Đầu bài</span>
            </button>

            <button
              type="button"
              disabled={!nextLesson}
              onClick={() => nextLesson && handlePickLesson(nextLesson.id)}
              className={`min-h-[44px] px-3 sm:px-4 py-2 rounded-xl border text-xs sm:text-sm font-bold flex items-center gap-1.5 touch-manipulation active:scale-95 transition-colors ${
                nextLesson
                  ? 'bg-cyan-400 hover:bg-cyan-300 border-cyan-300 text-[#040817] font-black'
                  : 'bg-[#060f23] border-sky-950 text-slate-600 cursor-not-allowed'
              }`}
            >
              <span className="truncate max-w-[110px] sm:max-w-none">
                {nextLesson ? nextLesson.name : 'Cuối chương'}
              </span>
              <ChevronRight className="w-4 h-4 shrink-0" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
