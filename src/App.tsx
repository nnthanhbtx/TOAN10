/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useRef, useEffect, useCallback } from 'react';
import { examSets } from './data/examSets';
import { INITIAL_LESSON_CATALOG } from './data/lessonCatalog';
import {
  ExamSet,
  StudentAnswers,
  ExamPart,
  PartScoreDetail,
  LeaderboardEntry,
  ExamViolation,
  LessonCatalogItem,
} from './types/exam';
import { calculateScore } from './utils/scoring';
import { Header } from './components/Header';
import { Timer } from './components/Timer';
import { QuestionNav } from './components/QuestionNav';
import { Part1MultipleChoice } from './components/Part1MultipleChoice';
import { Part2TrueFalse } from './components/Part2TrueFalse';
import { Part3ShortAnswer } from './components/Part3ShortAnswer';
import { Part4StepOrdering } from './components/Part4StepOrdering';
import { ResultReport } from './components/ResultReport';
import { ImportWordModal } from './components/ImportWordModal';
import { LessonCatalogModal } from './components/LessonCatalogModal';
import {
  LeaderboardModal,
  INITIAL_LEADERBOARD_ENTRIES,
  sortLeaderboardEntries,
} from './components/LeaderboardModal';
import { PWAInstallModal } from './components/PWAInstallModal';
import { GoogleSheetSyncModal } from './components/GoogleSheetSyncModal';
import { TeacherLoginModal } from './components/TeacherLoginModal';
import { logoutTeacher } from './utils/teacherAuth';
import {
  DEFAULT_GOOGLE_SHEET_WEBAPP_URL,
  getSavedGoogleSheetUrl,
  saveGoogleSheetUrl,
  getSavedAutoSyncSheet,
  saveAutoSyncSheet,
  fetchServerSheetConfig,
  sendEntryToGoogleSheet,
  fetchExamResultsFromGoogleDrive,
  flushPendingSheetSubmissions,
  pushResultToServer,
  fetchResultsFromServer,
  deleteResultOnServer,
  clearAllResultsOnServer,
  pushCustomExamToServer,
  fetchCustomExamsFromServer,
} from './utils/googleSheetWebhook';
import { usePWAInstall } from './hooks/usePWAInstall';
import {
  playSubmitFanfare,
  playCorrectSound,
  playWrongSound,
  playViolationAlertSound,
  stopSpeech,
} from './utils/audio';
import {
  safeStorageGet,
  safeStorageSet,
  safeStorageRemove,
} from './utils/safeBrowser';
import {
  Send,
  AlertTriangle,
  Play,
  RotateCcw,
  Trash2,
  Trophy,
  ChevronRight,
  User,
  UserCheck,
  BookOpen,
  BookMarked,
  PenTool,
  CheckCircle2,
  Sparkles,
  X,
  LayoutGrid,
  WifiOff,
  Smartphone,
  Clock,
  ShieldAlert,
  ShieldCheck,
  EyeOff,
  FolderOpen,
  ArrowUp,
  ChevronUp,
  ChevronDown,
  BellRing,
  BarChart3,
} from 'lucide-react';

const LEADERBOARD_STORAGE_KEY = 'math10_leaderboard_v3_empty';
const STUDENT_INFO_STORAGE_KEY = 'math10_student_info_v1';
const CUSTOM_EXAMS_STORAGE_KEY = 'math10_custom_exams_v1';
const ACTIVE_PROGRESS_STORAGE_KEY = 'math10_active_progress_v2';

const EMPTY_EXAM: ExamSet = {
  id: 'empty-exam',
  title: 'Chưa có đề thi',
  subtitle: '',
  grade: 10,
  durationMinutes: 90,
  totalPoints: 10,
  description:
    'Hiện chưa có đề thi nào được chọn. Hãy nhấn "Tạo Đề Word / PDF" hoặc "Khôi phục đề mặc định" để bắt đầu.',
  part1: [],
  part2: [],
  part3: [],
  part4: [],
};

export default function App() {
  const {
    isOnline,
    swReady,
    isInstalled,
    isIOS,
    hasNativePrompt,
    promptInstall,
  } = usePWAInstall();

  const [allExams, setAllExams] = useState<ExamSet[]>(() => {
    try {
      const savedCustom = localStorage.getItem(CUSTOM_EXAMS_STORAGE_KEY);
      if (savedCustom) {
        const parsed = JSON.parse(savedCustom);
        if (Array.isArray(parsed) && parsed.length > 0) {
          const defaultIds = new Set(examSets.map((e) => e.id));
          const legacyDefaultTitles = new Set([
            ...examSets.map((e) => e.title.trim().toLowerCase()),
            '00',
            '01',
            '02',
            '03',
            '04',
            '05',
            '06',
            'đề 00',
            'đề 01',
            'đề 02',
            'đề 03',
            'đề 04',
            'đề 05',
            'đề 06',
          ]);
          const customOnly = parsed.filter(
            (e: ExamSet) =>
              e &&
              e.id &&
              !defaultIds.has(e.id) &&
              !legacyDefaultTitles.has((e.title || '').trim().toLowerCase())
          );
          return [...customOnly, ...examSets];
        }
      }
    } catch {
      // ignore
    }
    return examSets;
  });

  const [selectedExamId, setSelectedExamId] = useState<string>(() => {
    try {
      const savedProgress = localStorage.getItem(ACTIVE_PROGRESS_STORAGE_KEY);
      if (savedProgress) {
        const parsed = JSON.parse(savedProgress);
        if (parsed && parsed.selectedExamId) {
          return parsed.selectedExamId;
        }
      }
    } catch {
      // ignore
    }
    return 'de-so-06';
  });

  // Danh mục Bài học (Bài 1 -> Bài 14) kết hợp cùng các Đề ôn tự tạo theo từng bài
  const lessonCatalog = useMemo<LessonCatalogItem[]>(() => {
    return INITIAL_LESSON_CATALOG.map((lesson) => {
      const customLessonExams = allExams.filter(
        (ex) => ex.lessonId === lesson.id && !ex.id.startsWith('de-on-bai-')
      );
      return {
        ...lesson,
        practiceExams: [...customLessonExams, ...lesson.practiceExams],
      };
    });
  }, [allExams]);

  const allLessonPracticeExams = useMemo<ExamSet[]>(() => {
    return lessonCatalog.flatMap((l) => l.practiceExams);
  }, [lessonCatalog]);

  const [selectedLessonId, setSelectedLessonId] = useState<string>('bai-1');

  const activeLessonExams = useMemo<ExamSet[]>(() => {
    const activeLesson = lessonCatalog.find((l) => l.id === selectedLessonId);
    return activeLesson ? activeLesson.practiceExams : [];
  }, [lessonCatalog, selectedLessonId]);

  const currentExam = useMemo(
    () =>
      allExams.find((ex) => ex.id === selectedExamId) ||
      allLessonPracticeExams.find((ex) => ex.id === selectedExamId) ||
      allExams[0] ||
      EMPTY_EXAM,
    [allExams, allLessonPracticeExams, selectedExamId]
  );

  // Đo chiều cao thực của Header và thanh lọc sticky (bao gồm Safe Area Notch) để nhảy 1 chạm tới câu hỏi không bao giờ bị che
  const rootContainerRef = useRef<HTMLDivElement | null>(null);
  const headerElRef = useRef<HTMLElement | null>(null);
  const stickyBarElRef = useRef<HTMLDivElement | null>(null);
  const questionStripRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const updateStickyOffsets = () => {
      if (!rootContainerRef.current) return;
      const h = headerElRef.current?.offsetHeight;
      if (h) {
        rootContainerRef.current.style.setProperty('--app-header-h', `${h}px`);
      }
      const sh = stickyBarElRef.current?.offsetHeight;
      if (sh) {
        rootContainerRef.current.style.setProperty('--exam-sticky-h', `${sh}px`);
      }
    };
    updateStickyOffsets();
    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(updateStickyOffsets);
      if (headerElRef.current) ro.observe(headerElRef.current);
      if (stickyBarElRef.current) ro.observe(stickyBarElRef.current);
    }
    window.addEventListener('resize', updateStickyOffsets);
    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', updateStickyOffsets);
    };
  }, []);

  const [examMode, setExamMode] = useState<'exam' | 'practice'>('exam');
  const [isExamStarted, setIsExamStarted] = useState<boolean>(() => {
    try {
      const savedProgress = localStorage.getItem(ACTIVE_PROGRESS_STORAGE_KEY);
      if (savedProgress) {
        const parsed = JSON.parse(savedProgress);
        if (parsed && parsed.selectedExamId === currentExam.id) {
          return !!parsed.isExamStarted;
        }
      }
    } catch {
      // ignore
    }
    return false;
  });
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [examSessionKey, setExamSessionKey] = useState<number>(1);
  const [fontSize, setFontSize] = useState<'normal' | 'large' | 'xlarge'>('normal');
  const [activeFilterPart, setActiveFilterPart] = useState<'all' | ExamPart>('all');
  const [bookmarkedQuestions, setBookmarkedQuestions] = useState<Set<string>>(() => {
    try {
      const savedProgress = localStorage.getItem(ACTIVE_PROGRESS_STORAGE_KEY);
      if (savedProgress) {
        const parsed = JSON.parse(savedProgress);
        if (parsed && parsed.selectedExamId === currentExam.id && Array.isArray(parsed.bookmarked)) {
          return new Set(parsed.bookmarked);
        }
      }
    } catch {
      // ignore
    }
    return new Set();
  });
  const [interactedPart4, setInteractedPart4] = useState<Set<string>>(() => {
    try {
      const savedProgress = localStorage.getItem(ACTIVE_PROGRESS_STORAGE_KEY);
      if (savedProgress) {
        const parsed = JSON.parse(savedProgress);
        if (
          parsed &&
          parsed.selectedExamId === currentExam.id &&
          Array.isArray(parsed.interactedPart4)
        ) {
          return new Set(parsed.interactedPart4);
        }
      }
    } catch {
      // ignore
    }
    return new Set();
  });
  const [lockedPart3, setLockedPart3] = useState<Set<string>>(() => {
    try {
      const savedProgress = localStorage.getItem(ACTIVE_PROGRESS_STORAGE_KEY);
      if (savedProgress) {
        const parsed = JSON.parse(savedProgress);
        if (
          parsed &&
          parsed.selectedExamId === currentExam.id &&
          Array.isArray(parsed.lockedPart3)
        ) {
          return new Set(parsed.lockedPart3);
        }
      }
    } catch {
      // ignore
    }
    return new Set();
  });
  const [lockedPart4, setLockedPart4] = useState<Set<string>>(() => {
    try {
      const savedProgress = localStorage.getItem(ACTIVE_PROGRESS_STORAGE_KEY);
      if (savedProgress) {
        const parsed = JSON.parse(savedProgress);
        if (
          parsed &&
          parsed.selectedExamId === currentExam.id &&
          Array.isArray(parsed.lockedPart4)
        ) {
          return new Set(parsed.lockedPart4);
        }
      }
    } catch {
      // ignore
    }
    return new Set();
  });

  const [isTeacher, setIsTeacher] = useState<boolean>(false);
  const [isTeacherLoginOpen, setIsTeacherLoginOpen] = useState<boolean>(false);
  const [isImportWordOpen, setIsImportWordOpen] = useState(false);
  const [isLessonCatalogOpen, setIsLessonCatalogOpen] = useState(false);
  const [targetLessonForImport, setTargetLessonForImport] = useState<LessonCatalogItem | null>(
    null
  );
  const [isLeaderboardOpen, setIsLeaderboardOpen] = useState(false);
  const [isGoogleSheetModalOpen, setIsGoogleSheetModalOpen] = useState(false);
  const [googleSheetUrl, setGoogleSheetUrl] = useState<string>(() => getSavedGoogleSheetUrl());
  const [autoSyncSheet, setAutoSyncSheet] = useState<boolean>(() => getSavedAutoSyncSheet());
  const [submitSyncStatus, setSubmitSyncStatus] = useState<
    'idle' | 'syncing' | 'synced' | 'queued'
  >('idle');
  const [lastSyncedAt, setLastSyncedAt] = useState<string>('');
  const [incomingToast, setIncomingToast] = useState<{
    entry: LeaderboardEntry;
    extraCount: number;
  } | null>(null);
  const lastSubmittedEntryRef = useRef<LeaderboardEntry | null>(null);
  const hasCompletedInitialSyncRef = useRef<boolean>(false);
  const isLiveSyncRunningRef = useRef<boolean>(false);
  const toastTimeoutRef = useRef<number | null>(null);
  const [isStudentModalOpen, setIsStudentModalOpen] = useState(false);
  const [isPWAInfoOpen, setIsPWAInfoOpen] = useState(false);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [showSubmitConfirm, setShowSubmitConfirm] = useState(false);
  const [studentInfoError, setStudentInfoError] = useState<string>('');

  const handleLogoutTeacher = useCallback(() => {
    void logoutTeacher();
    setIsTeacher(false);
    setIsImportWordOpen(false);
    setIsGoogleSheetModalOpen(false);
    setIsLeaderboardOpen(false);
    setIncomingToast(null);
    setTargetLessonForImport(null);
  }, []);

  // Student info & Leaderboard state
  const [studentName, setStudentName] = useState<string>(() => {
    try {
      const saved = localStorage.getItem(STUDENT_INFO_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return parsed.studentName || '';
      }
    } catch {
      // ignore
    }
    return '';
  });

  const [studentClass, setStudentClass] = useState<string>(() => {
    try {
      const saved = localStorage.getItem(STUDENT_INFO_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return parsed.studentClass || '';
      }
    } catch {
      // ignore
    }
    return '';
  });

  const [leaderboardEntries, setLeaderboardEntries] = useState<LeaderboardEntry[]>(() => {
    try {
      // Xoá toàn bộ dữ liệu bảng xếp hạng cũ theo yêu cầu để danh sách trống hoàn toàn
      localStorage.removeItem('math10_leaderboard_v1');
      localStorage.removeItem('math10_leaderboard_v2_clean');
      localStorage.removeItem('math10_active_progress_v1');
      const saved = localStorage.getItem(LEADERBOARD_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          return parsed.filter((item: LeaderboardEntry) => !item.id.startsWith('seed-'));
        }
      }
    } catch {
      // ignore
    }
    return INITIAL_LEADERBOARD_ENTRIES;
  });

  // Quản lý danh sách vi phạm quy chế thi (mở tab khác, khóa màn hình, che góc màn hình dùng AI...)
  const [violations, setViolations] = useState<ExamViolation[]>(() => {
    try {
      const savedProgress = localStorage.getItem(ACTIVE_PROGRESS_STORAGE_KEY);
      if (savedProgress) {
        const parsed = JSON.parse(savedProgress);
        if (
          parsed &&
          parsed.selectedExamId === currentExam.id &&
          Array.isArray(parsed.violations)
        ) {
          return parsed.violations;
        }
      }
    } catch {
      // ignore
    }
    return [];
  });
  const [activeViolationAlert, setActiveViolationAlert] = useState<ExamViolation | null>(null);
  const [isViolationModalOpen, setIsViolationModalOpen] = useState<boolean>(false);
  const lastViolationTimestampRef = useRef<number>(0);
  const lastZoomActivityRef = useRef<number>(0);
  const lastDprRef = useRef<number>(typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1);

  useEffect(() => {
    safeStorageSet(LEADERBOARD_STORAGE_KEY, JSON.stringify(leaderboardEntries));
  }, [leaderboardEntries]);

  useEffect(() => {
    safeStorageSet(
      STUDENT_INFO_STORAGE_KEY,
      JSON.stringify({ studentName, studentClass })
    );
  }, [studentName, studentClass]);

  const examStartTimeRef = useRef<number | null>(null);
  const timerElapsedSecondsRef = useRef<number>(0);
  const [submittedDurationSeconds, setSubmittedDurationSeconds] = useState<number>(0);
  const studentNameInputRef = useRef<HTMLInputElement | null>(null);
  const handleTimerElapsedChange = useCallback((elapsed: number) => {
    timerElapsedSecondsRef.current = elapsed;
  }, []);

  const shuffleStepIds = (steps: { id: string; originalIndex: number }[]): string[] => {
    const sortedIds = steps
      .slice()
      .sort((a, b) => a.originalIndex - b.originalIndex)
      .map((s) => s.id);
    if (sortedIds.length <= 1) return sortedIds;
    const shuffled = [...sortedIds];
    for (let attempt = 0; attempt < 6; attempt++) {
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }
      if (shuffled.some((id, idx) => id !== sortedIds[idx])) {
        return shuffled;
      }
    }
    return [...sortedIds.slice(1), sortedIds[0]];
  };

  // Initialize student answers
  const initializeAnswers = (exam: ExamSet): StudentAnswers => {
    const p4Answers: Record<string, string[]> = {};
    if (exam.part4) {
      exam.part4.forEach((q) => {
        p4Answers[q.id] = shuffleStepIds(q.steps);
      });
    }

    const p2Answers: Record<string, Record<'a' | 'b' | 'c' | 'd', boolean | null>> = {};
    exam.part2.forEach((q) => {
      p2Answers[q.id] = { a: null, b: null, c: null, d: null };
    });

    return {
      part1: {},
      part2: p2Answers,
      part3: {},
      part4: p4Answers,
    };
  };

  const [answers, setAnswers] = useState<StudentAnswers>(() => {
    try {
      const savedProgress = localStorage.getItem(ACTIVE_PROGRESS_STORAGE_KEY);
      if (savedProgress) {
        const parsed = JSON.parse(savedProgress);
        if (parsed && parsed.selectedExamId === currentExam.id && parsed.answers) {
          return parsed.answers;
        }
      }
    } catch {
      // ignore
    }
    return initializeAnswers(currentExam);
  });
  const [scoreDetail, setScoreDetail] = useState<PartScoreDetail | null>(null);

  // Đảm bảo mỗi khi currentExam thay đổi (ví dụ mở link ?exam=... hoặc tải đề tự tạo từ server),
  // mọi câu Phần II và Phần IV của đề đều có trạng thái khởi tạo & xáo trộn đầy đủ.
  useEffect(() => {
    setAnswers((prev) => {
      let changed = false;
      const nextPart2 = { ...prev.part2 };
      currentExam.part2.forEach((q) => {
        if (!nextPart2[q.id]) {
          nextPart2[q.id] = { a: null, b: null, c: null, d: null };
          changed = true;
        }
      });
      const nextPart4 = { ...prev.part4 };
      (currentExam.part4 || []).forEach((q) => {
        if (!Array.isArray(nextPart4[q.id]) || nextPart4[q.id].length !== q.steps.length) {
          nextPart4[q.id] = shuffleStepIds(q.steps);
          changed = true;
        }
      });
      if (!changed) return prev;
      return {
        ...prev,
        part2: nextPart2,
        part4: nextPart4,
      };
    });
  }, [currentExam]);

  // Save custom exams to localStorage for full offline persistence
  useEffect(() => {
    const defaultIds = new Set(examSets.map((e) => e.id));
    const customOnly = allExams.filter((e) => !defaultIds.has(e.id) && e.id !== 'empty-exam');
    safeStorageSet(CUSTOM_EXAMS_STORAGE_KEY, JSON.stringify(customOnly));
  }, [allExams]);

  // Auto-save active exam progress to localStorage (debounced 250ms so touch interactions never block)
  useEffect(() => {
    if (isSubmitted) return;
    const timeoutId = window.setTimeout(() => {
      safeStorageSet(
        ACTIVE_PROGRESS_STORAGE_KEY,
        JSON.stringify({
          selectedExamId: currentExam.id,
          isExamStarted,
          answers,
          interactedPart4: Array.from(interactedPart4),
          lockedPart3: Array.from(lockedPart3),
          lockedPart4: Array.from(lockedPart4),
          bookmarked: Array.from(bookmarkedQuestions),
          violations,
        })
      );
    }, 250);
    return () => window.clearTimeout(timeoutId);
  }, [
    currentExam.id,
    isExamStarted,
    isSubmitted,
    answers,
    interactedPart4,
    lockedPart3,
    lockedPart4,
    bookmarkedQuestions,
    violations,
  ]);

  // Hệ thống giám sát vi phạm: CHỈ ghi nhận khi chuyển tab rời màn hình làm bài
  // hoặc sử dụng tính năng AI / chụp màn hình giải bài.
  // Phóng to / thu nhỏ câu hỏi, hình vẽ, bảng số liệu để xem rõ hơn KHÔNG tính là vi phạm.
  useEffect(() => {
    if (!isExamStarted || isSubmitted) {
      return;
    }

    lastDprRef.current = window.devicePixelRatio || 1;
    let lastVisualScale = window.visualViewport?.scale ?? 1;
    let blurTimer: number | null = null;

    const markZoomActivity = () => {
      lastZoomActivityRef.current = Date.now();
      if (blurTimer !== null) {
        window.clearTimeout(blurTimer);
        blurTimer = null;
      }
    };

    const recordViolation = (
      type: ExamViolation['type'],
      label: string,
      detail: string
    ) => {
      const now = Date.now();
      // Tránh ghi nhận trùng lặp cùng 1 sự kiện trong vòng 1.8 giây
      if (now - lastViolationTimestampRef.current < 1800) {
        return;
      }
      lastViolationTimestampRef.current = now;

      const timeStr = new Date(now).toLocaleTimeString('vi-VN', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      });

      const newViolation: ExamViolation = {
        id: `viol-${now}`,
        type,
        label,
        detail,
        timestamp: timeStr,
      };

      setViolations((prev) => [...prev, newViolation]);
      setActiveViolationAlert(newViolation);
      playViolationAlertSound();
    };

    // Ghi nhận thao tác phóng to / thu nhỏ hợp lệ (pinch-to-zoom, Ctrl +/-, xoay màn hình, đổi cỡ xem hình/bảng)
    const handleResizeOrZoom = () => {
      const currentDpr = window.devicePixelRatio || 1;
      if (Math.abs(currentDpr - lastDprRef.current) > 0.01) {
        lastDprRef.current = currentDpr;
      }
      markZoomActivity();
    };

    const handleVisualViewportChange = () => {
      const vv = window.visualViewport;
      if (!vv) return;
      if (Math.abs(vv.scale - lastVisualScale) > 0.01 || vv.scale !== 1) {
        lastVisualScale = vv.scale;
        markZoomActivity();
      }
    };

    const handleWheelZoom = (e: WheelEvent) => {
      if (e.ctrlKey || e.metaKey) {
        markZoomActivity();
      }
    };

    const handleTouchPinch = (e: TouchEvent) => {
      if (e.touches && e.touches.length >= 2) {
        markZoomActivity();
      }
    };

    const handleWindowFocus = () => {
      if (blurTimer !== null) {
        window.clearTimeout(blurTimer);
        blurTimer = null;
      }
    };

    // 1. Phát hiện chuyển tab khác hoặc rời khỏi màn hình làm bài
    const handleVisibilityChange = () => {
      if (document.hidden || document.visibilityState === 'hidden') {
        if (blurTimer !== null) {
          window.clearTimeout(blurTimer);
          blurTimer = null;
        }
        recordViolation(
          'tab_switch',
          'Chuyển tab / Rời khỏi màn hình làm bài',
          'Học sinh đã chuyển sang tab khác hoặc rời khỏi màn hình bài thi trong lúc đang làm bài.'
        );
      }
    };

    // 2a. Phát hiện kích hoạt công cụ AI nổi / tính năng chụp màn hình giải bài đè lên bài thi (Circle to Search, Google Lens, Snipping Tool, AI Overlay...)
    const handleWindowBlur = () => {
      // Tuyệt đối không tính vi phạm khi vừa phóng to / thu nhỏ hoặc đổi kích thước hiển thị
      if (Date.now() - lastZoomActivityRef.current < 1800) {
        return;
      }

      const activeTag = document.activeElement?.tagName;
      // Bỏ qua khi đang mở ô nhập liệu hoặc danh sách chọn trên điện thoại
      if (activeTag === 'SELECT' || activeTag === 'INPUT' || activeTag === 'TEXTAREA') {
        return;
      }

      if (blurTimer !== null) {
        window.clearTimeout(blurTimer);
      }

      blurTimer = window.setTimeout(() => {
        blurTimer = null;

        if (document.hidden || document.visibilityState === 'hidden') {
          return; // Đã xử lý bởi visibilitychange (chuyển tab)
        }

        // Kiểm tra lại xem người dùng có vừa phóng to / thu nhỏ trình duyệt không
        const currentDpr = window.devicePixelRatio || 1;
        if (Math.abs(currentDpr - lastDprRef.current) > 0.01) {
          lastDprRef.current = currentDpr;
          markZoomActivity();
          return;
        }
        if (Date.now() - lastZoomActivityRef.current < 1800) {
          return;
        }

        const curActiveTag = document.activeElement?.tagName;
        if (curActiveTag === 'SELECT' || curActiveTag === 'INPUT' || curActiveTag === 'TEXTAREA') {
          return;
        }

        if (!document.hasFocus()) {
          recordViolation(
            'screen_covered',
            'Dùng tính năng AI chụp màn hình giải bài',
            'Phát hiện màn hình bài thi bị mất quyền điều khiển do kích hoạt tính năng chụp màn hình / công cụ AI giải bài đè lên màn hình.'
          );
        }
      }, 350);
    };

    // 2b. Phát hiện phím tắt chụp ảnh màn hình / cắt ảnh câu hỏi gửi AI (bỏ qua mọi phím phóng to/thu nhỏ)
    const handleKeyDown = (e: KeyboardEvent) => {
      // Cho phép phóng to / thu nhỏ bằng phím tắt (Ctrl/Cmd + '+', '-', '=', '0')
      if (
        (e.ctrlKey || e.metaKey) &&
        !e.shiftKey &&
        ['+', '-', '=', '_', '0'].includes(e.key)
      ) {
        markZoomActivity();
        return;
      }

      const isPrintScreen = e.key === 'PrintScreen';
      const isWinOrBrowserSnip =
        (e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'S' || e.key === 's');
      const isMacScreenshot =
        e.metaKey && e.shiftKey && ['3', '4', '5'].includes(e.key);

      if (isPrintScreen || isWinOrBrowserSnip || isMacScreenshot) {
        recordViolation(
          'copy_attempt',
          'Chụp màn hình gửi AI giải bài',
          'Phát hiện thao tác dùng phím tắt chụp ảnh / cắt vùng màn hình câu hỏi để gửi AI giải bài.'
        );
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('blur', handleWindowBlur);
    window.addEventListener('focus', handleWindowFocus);
    window.addEventListener('resize', handleResizeOrZoom);
    window.addEventListener('wheel', handleWheelZoom, { passive: true });
    window.addEventListener('touchstart', handleTouchPinch, { passive: true });
    window.addEventListener('touchmove', handleTouchPinch, { passive: true });
    window.addEventListener('keydown', handleKeyDown);
    window.visualViewport?.addEventListener('resize', handleVisualViewportChange);
    window.visualViewport?.addEventListener('scroll', handleVisualViewportChange);

    return () => {
      if (blurTimer !== null) {
        window.clearTimeout(blurTimer);
      }
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('blur', handleWindowBlur);
      window.removeEventListener('focus', handleWindowFocus);
      window.removeEventListener('resize', handleResizeOrZoom);
      window.removeEventListener('wheel', handleWheelZoom);
      window.removeEventListener('touchstart', handleTouchPinch);
      window.removeEventListener('touchmove', handleTouchPinch);
      window.removeEventListener('keydown', handleKeyDown);
      window.visualViewport?.removeEventListener('resize', handleVisualViewportChange);
      window.visualViewport?.removeEventListener('scroll', handleVisualViewportChange);
    };
  }, [isExamStarted, isSubmitted]);

  const resultReportRef = useRef<HTMLDivElement | null>(null);
  const questionsContainerRef = useRef<HTMLDivElement | null>(null);
  const studentRegistrationRef = useRef<HTMLDivElement | null>(null);

  const totalExamQuestions = useMemo(() => {
    return (
      currentExam.part1.length +
      currentExam.part2.length +
      currentExam.part3.length +
      (currentExam.part4?.length || 0)
    );
  }, [currentExam]);

  const resetSessionState = (targetExam: ExamSet) => {
    const freshAnswers = initializeAnswers(targetExam);
    setAnswers(freshAnswers);
    setIsExamStarted(false);
    setIsSubmitted(false);
    setScoreDetail(null);
    setBookmarkedQuestions(new Set());
    setInteractedPart4(new Set());
    setLockedPart3(new Set());
    setLockedPart4(new Set());
    setViolations([]);
    setActiveViolationAlert(null);
    setIsViolationModalOpen(false);
    setActiveFilterPart('all');
    examStartTimeRef.current = null;
    timerElapsedSecondsRef.current = 0;
    setSubmittedDurationSeconds(0);
    setSubmitSyncStatus('idle');
    setExamSessionKey((prev) => prev + 1);
    safeStorageRemove(ACTIVE_PROGRESS_STORAGE_KEY);
  };

  // Khi học sinh chọn "Bắt Đầu Làm Bài" -> Hiện bảng 2 dòng điền Họ và tên & Lớp
  const handleStartExam = useCallback(() => {
    setStudentInfoError('');
    setIsStudentModalOpen(true);
    setTimeout(() => {
      studentNameInputRef.current?.focus();
    }, 60);
  }, []);

  const isExamStartedRef = useRef(isExamStarted);
  useEffect(() => {
    isExamStartedRef.current = isExamStarted;
  }, [isExamStarted]);

  // Khi học sinh bấm trực tiếp vào câu hỏi khi chưa bắt đầu làm bài
  const ensureExamStarted = useCallback((): boolean => {
    if (isExamStartedRef.current) return true;
    setStudentInfoError('Vui lòng điền Họ và tên và Lớp để bắt đầu làm bài.');
    setIsStudentModalOpen(true);
    setTimeout(() => {
      studentNameInputRef.current?.focus();
    }, 60);
    return false;
  }, []);

  // Reset answers when changing exam
  const handleSelectExam = (examId: string) => {
    stopSpeech();
    setSelectedExamId(examId);
    const newExam =
      allExams.find((e) => e.id === examId) ||
      allLessonPracticeExams.find((e) => e.id === examId) ||
      allExams[0] ||
      EMPTY_EXAM;
    if (newExam.lessonId) {
      setSelectedLessonId(newExam.lessonId);
    }
    resetSessionState(newExam);
  };

  // Chọn Đề ôn bên trong Bài 1 -> Bài 14
  const handleSelectLessonPracticeExam = (exam: ExamSet, lessonId: string) => {
    stopSpeech();
    setSelectedLessonId(lessonId);
    setSelectedExamId(exam.id);
    resetSessionState(exam);
  };

  // Xoá đề thi khỏi danh sách (chỉ dành cho Giáo viên)
  const handleDeleteExam = (examId: string) => {
    if (!isTeacher) return;
    stopSpeech();
    const remaining = allExams.filter((e) => e.id !== examId);
    setAllExams(remaining);
    const nextExam = remaining[0] || EMPTY_EXAM;
    setSelectedExamId(nextExam.id);
    resetSessionState(nextExam);
  };

  // Khôi phục Đề mặc định (chỉ dành cho Giáo viên)
  const handleRestoreDefaultExam = () => {
    if (!isTeacher) return;
    stopSpeech();
    setAllExams(examSets);
    setSelectedExamId(examSets[0].id);
    resetSessionState(examSets[0]);
  };

  // Áp dụng đề thi mới tạo từ file Word / PDF (chỉ dành cho Giáo viên)
  const handleApplyWordExam = (newExam: ExamSet) => {
    if (!isTeacher) return;
    stopSpeech();
    const enrichedExam: ExamSet = targetLessonForImport
      ? {
          ...newExam,
          lessonId: targetLessonForImport.id,
          subtitle: `Đề ôn tập chuyên đề — ${targetLessonForImport.name}: ${targetLessonForImport.topicTitle}`,
        }
      : newExam;
    setAllExams((prev) => [enrichedExam, ...prev]);
    setSelectedExamId(enrichedExam.id);
    if (targetLessonForImport) {
      setSelectedLessonId(targetLessonForImport.id);
    }
    setTargetLessonForImport(null);
    resetSessionState(enrichedExam);
    void pushCustomExamToServer(enrichedExam);
  };

  // Toggle bookmark
  const toggleBookmark = useCallback((qId: string) => {
    setBookmarkedQuestions((prev) => {
      const next = new Set(prev);
      if (next.has(qId)) next.delete(qId);
      else next.add(qId);
      return next;
    });
  }, []);

  const handleSelectPart1Answer = useCallback(
    (qId: string, optKey: 'A' | 'B' | 'C' | 'D'): boolean => {
      if (!ensureExamStarted()) return false;
      setAnswers((prev) => {
        // Chỉ được chọn đáp án 1 lần là chốt đáp án, không cho đổi lại
        if (prev.part1[qId]) return prev;
        return {
          ...prev,
          part1: { ...prev.part1, [qId]: optKey },
        };
      });
      return true;
    },
    [ensureExamStarted]
  );

  const handleSelectPart2Statement = useCallback(
    (qId: string, label: 'a' | 'b' | 'c' | 'd', val: boolean): boolean => {
      if (!ensureExamStarted()) return false;
      setAnswers((prev) => {
        const cur = prev.part2[qId]?.[label];
        // Mỗi ý a, b, c, d chỉ được chọn Đúng/Sai 1 lần là chốt đáp án
        if (cur !== null && cur !== undefined) return prev;
        return {
          ...prev,
          part2: {
            ...prev.part2,
            [qId]: {
              ...prev.part2[qId],
              [label]: val,
            },
          },
        };
      });
      return true;
    },
    [ensureExamStarted]
  );

  const handleChangePart3Answer = useCallback(
    (qId: string, val: string): boolean => {
      if (!ensureExamStarted()) return false;
      if (lockedPart3.has(qId)) return false;
      setAnswers((prev) => ({
        ...prev,
        part3: { ...prev.part3, [qId]: val },
      }));
      return true;
    },
    [ensureExamStarted, lockedPart3]
  );

  const handleLockPart3Question = useCallback(
    (qId: string): boolean => {
      if (!ensureExamStarted()) return false;
      setLockedPart3((prev) => {
        if (prev.has(qId)) return prev;
        const next = new Set(prev);
        next.add(qId);
        return next;
      });
      return true;
    },
    [ensureExamStarted]
  );

  const handleChangePart4Order = useCallback(
    (qId: string, orderedIds: string[]): boolean => {
      if (!ensureExamStarted()) return false;
      if (lockedPart4.has(qId)) return false;
      setInteractedPart4((prev) => {
        if (prev.has(qId)) return prev;
        const next = new Set(prev);
        next.add(qId);
        return next;
      });
      setAnswers((prev) => ({
        ...prev,
        part4: { ...prev.part4, [qId]: orderedIds },
      }));
      return true;
    },
    [ensureExamStarted, lockedPart4]
  );

  const handleLockPart4Question = useCallback(
    (qId: string): boolean => {
      if (!ensureExamStarted()) return false;
      setInteractedPart4((prev) => {
        if (prev.has(qId)) return prev;
        const next = new Set(prev);
        next.add(qId);
        return next;
      });
      setLockedPart4((prev) => {
        if (prev.has(qId)) return prev;
        const next = new Set(prev);
        next.add(qId);
        return next;
      });
      return true;
    },
    [ensureExamStarted]
  );

  // Submit test
  const handleFinalSubmit = () => {
    stopSpeech();
    setShowSubmitConfirm(false);
    const result = calculateScore(currentExam, answers);
    setScoreDetail(result);
    setIsSubmitted(true);

    // Compute elapsed seconds accurately from Timer or wall clock
    const wallElapsed = examStartTimeRef.current
      ? Math.max(5, Math.round((Date.now() - examStartTimeRef.current) / 1000))
      : 0;
    const elapsedSeconds =
      timerElapsedSecondsRef.current > 0
        ? timerElapsedSecondsRef.current
        : wallElapsed > 0
        ? wallElapsed
        : 1200;

    setSubmittedDurationSeconds(elapsedSeconds);

    const finalName = studentName.trim() || 'Học sinh Lớp 10';
    const finalClass = studentClass.trim() || '10A1';
    const violationSummary =
      violations.length > 0
        ? violations.map((v, i) => `Lần ${i + 1} (${v.timestamp}): ${v.label}`).join('; ')
        : 'Không vi phạm';

    const newEntry: LeaderboardEntry = {
      id: `entry-${Date.now()}`,
      studentName: finalName,
      className: finalClass,
      examId: currentExam.id,
      examTitle: currentExam.title,
      totalScore: result.totalScore,
      part1Score: result.part1Score,
      part2Score: result.part2Score,
      part3Score: result.part3Score,
      part4Score: result.part4Score,
      durationSeconds: elapsedSeconds,
      rank: result.rank,
      submittedAt: new Date().toISOString(),
      isCurrentUser: true,
      violationCount: violations.length,
      violationDetails: violationSummary,
    };

    setLeaderboardEntries((prev) => [
      newEntry,
      ...prev.map((item) => ({ ...item, isCurrentUser: false })),
    ]);

    lastSubmittedEntryRef.current = newEntry;
    setSubmitSyncStatus('syncing');

    const targetSheetUrl = (googleSheetUrl || DEFAULT_GOOGLE_SHEET_WEBAPP_URL).trim();

    // 1. Gửi tức thì về máy chủ (nếu chạy có server.ts) VÀ trực tiếp lên Google Sheet trên Vercel để máy giáo viên nhận ngay lập tức
    pushResultToServer(newEntry, targetSheetUrl)
      .then(async (serverRes) => {
        if (serverRes.sheetSynced) {
          setSubmitSyncStatus('synced');
          return;
        }
        if (targetSheetUrl && autoSyncSheet) {
          const sheetRes = await sendEntryToGoogleSheet(targetSheetUrl, newEntry);
          setSubmitSyncStatus(sheetRes.ok ? 'synced' : 'queued');
        } else {
          setSubmitSyncStatus(serverRes.ok ? 'synced' : 'idle');
        }
      })
      .catch(async () => {
        if (targetSheetUrl && autoSyncSheet) {
          const sheetRes = await sendEntryToGoogleSheet(targetSheetUrl, newEntry);
          setSubmitSyncStatus(sheetRes.ok ? 'synced' : 'queued');
        } else {
          setSubmitSyncStatus('queued');
        }
      });

    if (result.totalScore >= 5.0) {
      playCorrectSound();
    } else {
      playWrongSound();
    }
    playSubmitFanfare();

    // Scroll to results
    setTimeout(() => {
      resultReportRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleRetrySubmitSync = useCallback(async () => {
    const targetSheetUrl = (googleSheetUrl || DEFAULT_GOOGLE_SHEET_WEBAPP_URL).trim();
    const entry = lastSubmittedEntryRef.current;
    if (!entry || !targetSheetUrl) return;
    setSubmitSyncStatus('syncing');
    const res = await sendEntryToGoogleSheet(targetSheetUrl, entry);
    setSubmitSyncStatus(res.ok ? 'synced' : 'queued');
  }, [googleSheetUrl]);

  // Reset exam
  const handleResetExam = () => {
    stopSpeech();
    resetSessionState(currentExam);
  };

  // Leaderboard helpers (chỉ dành cho Giáo viên)
  const handleAddManualLeaderboardEntry = (
    entry: Omit<LeaderboardEntry, 'id' | 'submittedAt'>
  ) => {
    if (!isTeacher) return;
    const created: LeaderboardEntry = {
      ...entry,
      id: `manual-${Date.now()}`,
      submittedAt: new Date().toISOString(),
    };
    setLeaderboardEntries((prev) => [
      created,
      ...prev.map((item) => ({ ...item, isCurrentUser: false })),
    ]);
    pushResultToServer(created, googleSheetUrl)
      .then((serverRes) => {
        if (!serverRes.sheetSynced && googleSheetUrl.trim() && autoSyncSheet) {
          return sendEntryToGoogleSheet(googleSheetUrl, created);
        }
      })
      .catch(() => {
        if (googleSheetUrl.trim() && autoSyncSheet) {
          sendEntryToGoogleSheet(googleSheetUrl, created).catch(() => {});
        }
      });
  };

  const handleDeleteLeaderboardEntry = (id: string) => {
    if (!isTeacher) return;
    setLeaderboardEntries((prev) => prev.filter((item) => item.id !== id));
    void deleteResultOnServer(id);
  };

  const handleResetLeaderboardDefault = () => {
    if (!isTeacher) return;
    setLeaderboardEntries(INITIAL_LEADERBOARD_ENTRIES);
    void clearAllResultsOnServer();
  };

  const handleChangeGoogleSheetUrl = (url: string) => {
    if (!isTeacher) return;
    setGoogleSheetUrl(url);
    saveGoogleSheetUrl(url);
  };

  const handleChangeAutoSyncSheet = (enabled: boolean) => {
    if (!isTeacher) return;
    setAutoSyncSheet(enabled);
    saveAutoSyncSheet(enabled);
  };

  const handleMergeEntriesFromSheet = useCallback(
    (sheetEntries: LeaderboardEntry[], notifyOnNew = false) => {
      let newlyArrived: LeaderboardEntry[] = [];
      setLeaderboardEntries((prev) => {
        const existingMap = new Map<string, LeaderboardEntry>();
        prev.forEach((item) => existingMap.set(item.id, item));

        const newOnes: LeaderboardEntry[] = [];
        let updatedAny = false;

        sheetEntries.forEach((item) => {
          if (!item || !item.id) return;
          const prevItem = existingMap.get(item.id);
          if (!prevItem) {
            newOnes.push(item);
            existingMap.set(item.id, item);
          } else if (
            prevItem.examTitle !== item.examTitle ||
            prevItem.examId !== item.examId ||
            (item.violationCount || 0) > (prevItem.violationCount || 0)
          ) {
            existingMap.set(item.id, {
              ...prevItem,
              examId: item.examId,
              examTitle: item.examTitle,
              violationCount: Math.max(prevItem.violationCount || 0, item.violationCount || 0),
              violationDetails:
                (item.violationCount || 0) >= (prevItem.violationCount || 0) && item.violationDetails
                  ? item.violationDetails
                  : prevItem.violationDetails,
            });
            updatedAny = true;
          }
        });

        newlyArrived = newOnes;
        if (newOnes.length === 0 && !updatedAny) return prev;

        const mergedPrev = prev.map((p) => existingMap.get(p.id) || p);
        return [...newOnes, ...mergedPrev];
      });

      if (notifyOnNew && hasCompletedInitialSyncRef.current && newlyArrived.length > 0) {
        const externalEntries = newlyArrived.filter(
          (e) => e.id !== lastSubmittedEntryRef.current?.id
        );
        if (externalEntries.length > 0) {
          setIncomingToast({
            entry: externalEntries[0],
            extraCount: externalEntries.length - 1,
          });
          if (toastTimeoutRef.current !== null) {
            window.clearTimeout(toastTimeoutRef.current);
          }
          toastTimeoutRef.current = window.setTimeout(() => {
            setIncomingToast(null);
            toastTimeoutRef.current = null;
          }, 9000);
        }
      }
    },
    []
  );

  // Tự động nhận Link giao đề cho học sinh (?exam=...&sheet=...) hoặc ?mode=teacher để mở đăng nhập GV
  useEffect(() => {
    let urlSheetParam = '';
    try {
      const params = new URLSearchParams(window.location.search);
      const sheetParam = params.get('sheet');
      const examParam = params.get('exam');
      const modeParam = params.get('mode');

      if (sheetParam && sheetParam.startsWith('https://script.google.com/')) {
        urlSheetParam = sheetParam.trim();
        setGoogleSheetUrl(urlSheetParam);
        setAutoSyncSheet(true);
      }

      if (examParam) {
        setSelectedExamId(examParam);
      }

      if (modeParam === 'teacher') {
        setIsTeacherLoginOpen(true);
      }
    } catch {
      // ignore URL parse error
    }

    const localSavedUrl = urlSheetParam || getSavedGoogleSheetUrl();
    if (!localSavedUrl || !localSavedUrl.startsWith('https://script.google.com/')) {
      fetchServerSheetConfig()
        .then((cfg) => {
          if (cfg && cfg.webAppUrl && cfg.webAppUrl.startsWith('https://script.google.com/')) {
            setGoogleSheetUrl(cfg.webAppUrl);
            setAutoSyncSheet(cfg.autoSync);
          }
        })
        .catch(() => {});
    }

    fetchCustomExamsFromServer()
      .then((serverExams) => {
        if (serverExams.length > 0) {
          setAllExams((prev) => {
            const existingIds = new Set(prev.map((e) => e.id));
            const added = serverExams.filter((e: ExamSet) => e && e.id && !existingIds.has(e.id));
            return added.length > 0 ? [...added, ...prev] : prev;
          });
        }
      })
      .catch(() => {});
  }, []);

  // Đồng bộ kết quả học sinh THỜI GIAN THỰC từ Google Sheet & máy chủ về máy giáo viên (mỗi 5 giây + ngay khi quay lại tab)
  const syncLiveResultsNow = useCallback(
    async (notifyOnNew = true) => {
      if (typeof navigator !== 'undefined' && !navigator.onLine) return;
      if (isLiveSyncRunningRef.current) return;
      isLiveSyncRunningRef.current = true;
      try {
        const effectiveUrl = (googleSheetUrl || DEFAULT_GOOGLE_SHEET_WEBAPP_URL).trim();

        // Gửi bù các bài làm lưu tạm khi mất mạng (nếu có)
        await flushPendingSheetSubmissions(effectiveUrl);

        const [serverEntries, driveRes] = await Promise.all([
          fetchResultsFromServer(),
          effectiveUrl ? fetchExamResultsFromGoogleDrive(effectiveUrl) : Promise.resolve(null),
        ]);

        const combined: LeaderboardEntry[] = [];
        if (driveRes && driveRes.ok && Array.isArray(driveRes.entries)) {
          combined.push(...driveRes.entries);
        }
        if (serverEntries.length > 0) {
          combined.push(...serverEntries);
        }

        if (combined.length > 0) {
          handleMergeEntriesFromSheet(combined, notifyOnNew);
        }

        hasCompletedInitialSyncRef.current = true;
        setLastSyncedAt(
          new Date().toLocaleTimeString('vi-VN', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: false,
          })
        );
      } catch {
        // ignore transient network error
      } finally {
        isLiveSyncRunningRef.current = false;
      }
    },
    [googleSheetUrl, handleMergeEntriesFromSheet]
  );

  useEffect(() => {
    const effectiveUrl = (googleSheetUrl || DEFAULT_GOOGLE_SHEET_WEBAPP_URL).trim();

    if (!isTeacher) {
      // Ở Giao diện Học sinh: chỉ gửi bù bài làm ngoại tuyến khi có mạng, không chạy polling thống kê của Giáo viên
      const flushOnly = () => {
        if (navigator.onLine) {
          void flushPendingSheetSubmissions(effectiveUrl);
        }
      };
      flushOnly();
      window.addEventListener('online', flushOnly);
      return () => {
        window.removeEventListener('online', flushOnly);
      };
    }

    // Ở Giao diện Giáo viên: đồng bộ trực tiếp mỗi 5 giây & hiển thị thông báo nổi tức thì khi học sinh nộp bài
    void syncLiveResultsNow(false);

    const intervalId = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        void syncLiveResultsNow(true);
      }
    }, 5000);

    const handleVisibilityOrOnline = () => {
      if (document.visibilityState === 'visible' && navigator.onLine) {
        void syncLiveResultsNow(true);
      }
    };

    window.addEventListener('online', handleVisibilityOrOnline);
    window.addEventListener('focus', handleVisibilityOrOnline);
    document.addEventListener('visibilitychange', handleVisibilityOrOnline);

    return () => {
      window.clearInterval(intervalId);
      window.removeEventListener('online', handleVisibilityOrOnline);
      window.removeEventListener('focus', handleVisibilityOrOnline);
      document.removeEventListener('visibilitychange', handleVisibilityOrOnline);
    };
  }, [isTeacher, googleSheetUrl, syncLiveResultsNow]);

  const sortedAllEntries = useMemo(() => {
    return sortLeaderboardEntries(leaderboardEntries);
  }, [leaderboardEntries]);

  const currentUserRankPosition = useMemo(() => {
    const idx = sortedAllEntries.findIndex((e) => e.isCurrentUser);
    return idx >= 0 ? idx + 1 : undefined;
  }, [sortedAllEntries]);

  // Danh sách phẳng tất cả các câu hỏi trong đề để điều hướng 1 chạm (thanh trượt câu + nút Câu trước / Câu tiếp)
  const orderedQuestions = useMemo(() => {
    const items: Array<{
      id: string;
      domId: string;
      part: ExamPart;
      index: number;
      shortLabel: string;
      status: 'unanswered' | 'partial' | 'answered';
      isBookmarked: boolean;
    }> = [];

    currentExam.part1.forEach((q, idx) => {
      const answered = answers.part1[q.id] !== undefined;
      items.push({
        id: q.id,
        domId: `q-part1-${idx}`,
        part: 'part1',
        index: idx,
        shortLabel: `${idx + 1}`,
        status: answered ? 'answered' : 'unanswered',
        isBookmarked: bookmarkedQuestions.has(q.id),
      });
    });

    currentExam.part2.forEach((q, idx) => {
      const a = answers.part2[q.id];
      const count = a
        ? (['a', 'b', 'c', 'd'] as const).filter((k) => a[k] !== null && a[k] !== undefined).length
        : 0;
      items.push({
        id: q.id,
        domId: `q-part2-${idx}`,
        part: 'part2',
        index: idx,
        shortLabel: `II.${idx + 1}`,
        status: count === 4 ? 'answered' : count > 0 ? 'partial' : 'unanswered',
        isBookmarked: bookmarkedQuestions.has(q.id),
      });
    });

    currentExam.part3.forEach((q, idx) => {
      const val = answers.part3[q.id];
      items.push({
        id: q.id,
        domId: `q-part3-${idx}`,
        part: 'part3',
        index: idx,
        shortLabel: `III.${idx + 1}`,
        status: val && val.trim().length > 0 ? 'answered' : 'unanswered',
        isBookmarked: bookmarkedQuestions.has(q.id),
      });
    });

    (currentExam.part4 || []).forEach((q, idx) => {
      const answered = interactedPart4.has(q.id) || isSubmitted;
      items.push({
        id: q.id,
        domId: `q-part4-${idx}`,
        part: 'part4',
        index: idx,
        shortLabel: `IV.${idx + 1}`,
        status: answered ? 'answered' : 'unanswered',
        isBookmarked: bookmarkedQuestions.has(q.id),
      });
    });

    return items;
  }, [currentExam, answers, interactedPart4, isSubmitted, bookmarkedQuestions]);

  const visibleQuestions = useMemo(() => {
    if (activeFilterPart === 'all') return orderedQuestions;
    return orderedQuestions.filter((item) => item.part === activeFilterPart);
  }, [orderedQuestions, activeFilterPart]);

  const [activeQuestionDomId, setActiveQuestionDomId] = useState<string>('');
  const [showScrollTop, setShowScrollTop] = useState<boolean>(false);

  // Theo dõi câu hỏi đang xem trên màn hình khi cuộn 1 ngón tay để tự động đánh dấu trên thanh trượt câu
  useEffect(() => {
    if (visibleQuestions.length === 0) {
      setActiveQuestionDomId('');
      return;
    }
    setActiveQuestionDomId((prev) =>
      visibleQuestions.some((q) => q.domId === prev) ? prev : visibleQuestions[0].domId
    );

    if (typeof IntersectionObserver === 'undefined') return;
    const elements = visibleQuestions
      .map((q) => document.getElementById(q.domId))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveQuestionDomId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-18% 0px -55% 0px',
        threshold: [0.05, 0.25],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [visibleQuestions]);

  // Tự động trượt ngang thanh câu hỏi về đúng câu đang đọc (chỉ cuộn ngang, không gây giật màn hình dọc)
  useEffect(() => {
    const strip = questionStripRef.current;
    if (!strip || !activeQuestionDomId) return;
    const btn = strip.querySelector<HTMLElement>(`[data-q-chip="${activeQuestionDomId}"]`);
    if (!btn) return;
    const targetLeft = btn.offsetLeft - strip.clientWidth / 2 + btn.clientWidth / 2;
    strip.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
  }, [activeQuestionDomId]);

  // Hiển thị nút cuộn nhanh lên đầu trang khi học sinh đã lướt xuống
  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 360);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Điều hướng 1 chạm tới đúng câu hỏi (đặt gọn ngay dưới thanh sticky)
  const handleNavigateQuestion = useCallback(
    (part: ExamPart, index: number) => {
      const domId = `q-${part}-${index}`;
      setActiveQuestionDomId(domId);

      const scrollToTarget = () => {
        const el = document.getElementById(domId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      };

      if (activeFilterPart !== 'all' && activeFilterPart !== part) {
        setActiveFilterPart('all');
        window.setTimeout(scrollToTarget, 60);
      } else {
        scrollToTarget();
      }
    },
    [activeFilterPart]
  );

  // Chuyển Phần (Tất cả / Phần I..IV) 1 chạm và đưa mượt về đầu danh sách câu hỏi
  const handleSelectFilterPart = useCallback((nextPart: 'all' | ExamPart) => {
    setActiveFilterPart(nextPart);
    window.setTimeout(() => {
      const container = questionsContainerRef.current;
      if (container) {
        const headerH = headerElRef.current?.offsetHeight || 84;
        const top = container.getBoundingClientRect().top + window.scrollY - headerH - 8;
        window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
      }
    }, 30);
  }, []);

  // Bước 1 chạm sang Câu trước / Câu tiếp theo
  const activeVisibleIndex = useMemo(() => {
    const idx = visibleQuestions.findIndex((q) => q.domId === activeQuestionDomId);
    return idx >= 0 ? idx : 0;
  }, [visibleQuestions, activeQuestionDomId]);

  const handleStepQuestion = useCallback(
    (delta: -1 | 1) => {
      if (visibleQuestions.length === 0) return;
      const nextIdx = Math.min(
        visibleQuestions.length - 1,
        Math.max(0, activeVisibleIndex + delta)
      );
      const target = visibleQuestions[nextIdx];
      if (target) {
        handleNavigateQuestion(target.part, target.index);
      }
    },
    [visibleQuestions, activeVisibleIndex, handleNavigateQuestion]
  );

  const isAnyOverlayOpen =
    isLessonCatalogOpen ||
    isMobileNavOpen ||
    isLeaderboardOpen ||
    isImportWordOpen ||
    isStudentModalOpen ||
    isViolationModalOpen ||
    isPWAInfoOpen ||
    isGoogleSheetModalOpen ||
    isTeacherLoginOpen ||
    showSubmitConfirm;

  // Count answered questions accurately
  const totalAnswered = useMemo(() => {
    const p1Count = Object.keys(answers.part1).length;
    let p2Count = 0;
    currentExam.part2.forEach((q) => {
      const a = answers.part2[q.id];
      if (a && a.a !== null && a.b !== null && a.c !== null && a.d !== null) {
        p2Count++;
      }
    });
    const p3Count = Object.values(answers.part3).filter((v) => v.trim().length > 0).length;
    const p4Count = (currentExam.part4 || []).filter(
      (q) => interactedPart4.has(q.id) || isSubmitted
    ).length;
    return p1Count + p2Count + p3Count + p4Count;
  }, [answers, currentExam, interactedPart4, isSubmitted]);

  return (
    <div
      ref={rootContainerRef}
      className="min-h-screen bg-[#040817] text-slate-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-slate-950"
    >
      {/* Header */}
      <Header
        currentExam={currentExam}
        allExams={allExams}
        activeLessonExams={activeLessonExams}
        onSelectExam={handleSelectExam}
        onDeleteExam={isTeacher ? handleDeleteExam : undefined}
        examMode={examMode}
        onToggleExamMode={() => setExamMode((m) => (m === 'exam' ? 'practice' : 'exam'))}
        isStarted={isExamStarted}
        onStartExam={handleStartExam}
        isSubmitted={isSubmitted}
        onSubmitExam={() => setShowSubmitConfirm(true)}
        onResetExam={handleResetExam}
        onOpenImportWord={() => {
          if (!isTeacher) return;
          setTargetLessonForImport(null);
          setIsImportWordOpen(true);
        }}
        onOpenLeaderboard={() => setIsLeaderboardOpen(true)}
        leaderboardCount={leaderboardEntries.length}
        onOpenLessonCatalog={() => setIsLessonCatalogOpen(true)}
        activeLessonLabel={
          currentExam.lessonId
            ? `Bài ${currentExam.lessonId.replace('bai-', '')}`
            : 'Bài 1–27'
        }
        fontSize={fontSize}
        onChangeFontSize={setFontSize}
        isOnline={isOnline}
        onOpenPWAInfo={() => setIsPWAInfoOpen(true)}
        isTeacher={isTeacher}
        onOpenTeacherLogin={() => setIsTeacherLoginOpen(true)}
        onLogoutTeacher={handleLogoutTeacher}
        headerRef={headerElRef}
      />

      {/* Thanh trạng thái phân biệt rõ Giao diện Giáo viên đang hoạt động */}
      {isTeacher && (
        <div className="bg-amber-500/15 border-b border-amber-400/40 px-3 py-1.5 text-xs text-amber-200 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 no-print">
          <span className="inline-flex items-center gap-1.5 font-bold">
            <ShieldCheck className="w-3.5 h-3.5 text-amber-300 shrink-0" />
            <span>
              Đang ở <strong>Giao diện Giáo Viên</strong> (Toàn quyền tạo đề, thống kê tức thì & cấu hình)
            </span>
          </span>
          <button
            type="button"
            onClick={handleLogoutTeacher}
            className="underline decoration-amber-300/70 hover:text-white font-semibold"
          >
            Chuyển về Giao diện Học sinh
          </button>
        </div>
      )}

      {/* Offline Banner Notification (hiển thị gọn gàng khi thiết bị tắt Wi-Fi / 4G) */}
      {!isOnline && (
        <div className="bg-amber-500/20 border-b border-amber-400/40 px-3 py-1.5 text-center text-xs text-amber-200 flex items-center justify-center gap-2 no-print">
          <WifiOff className="w-3.5 h-3.5 text-amber-300 shrink-0" />
          <span>
            <strong>Chế độ Không Wi-Fi (Offline):</strong> Toàn bộ câu hỏi, công thức Toán và đáp án
            đang được lưu an toàn trực tiếp trên điện thoại.
          </span>
        </div>
      )}

      {/* Main Content Layout: tối ưu khoảng cách lề trên điện thoại (px-2.5) để khung câu hỏi to rõ vừa màn hình */}
      <main className="max-w-7xl mx-auto px-2.5 sm:px-6 py-3 sm:py-5 pb-24 lg:pb-10 flex-1 w-full">
        {/* Results Report on Top if Submitted */}
        {isSubmitted && scoreDetail && (
          <div ref={resultReportRef} className="mb-8">
            <ResultReport
              scoreDetail={scoreDetail}
              examTitle={currentExam.title}
              studentName={studentName}
              studentClass={studentClass}
              durationSeconds={submittedDurationSeconds}
              rankPosition={currentUserRankPosition}
              totalRanked={leaderboardEntries.length}
              violations={violations}
              submitSyncStatus={submitSyncStatus}
              onRetrySubmitSync={handleRetrySubmitSync}
              onResetExam={handleResetExam}
              onScrollToQuestions={() => {
                questionsContainerRef.current?.scrollIntoView({ behavior: 'smooth' });
              }}
              onOpenLeaderboard={() => setIsLeaderboardOpen(true)}
            />
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Column: Questions Container (8-9 Cols) */}
          <div ref={questionsContainerRef} className="lg:col-span-8 xl:col-span-9 space-y-4 sm:space-y-6">
            {/* Sticky Part Filter Tabs, 1-Tap Question Strip, Timer & Font Size Bar */}
            <div
              ref={stickyBarElRef}
              className="sticky sticky-below-header z-30 bg-[#040817]/95 backdrop-blur-md py-1.5 -mx-2.5 px-2.5 sm:mx-0 sm:px-0 flex flex-col gap-1.5 no-print border-b border-sky-950/70"
            >
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-1.5 sm:gap-3">
                <div className="flex items-center gap-1.5 sm:gap-2 p-1 bg-[#071126] border border-sky-900/60 rounded-2xl overflow-x-auto no-scrollbar touch-pan-x text-xs font-bold shadow-lg">
                  <button
                    type="button"
                    onClick={() => handleSelectFilterPart('all')}
                    className={`min-h-[38px] px-3 sm:px-3.5 py-1.5 rounded-xl touch-manipulation select-none transition-transform duration-75 whitespace-nowrap active:scale-95 ${
                      activeFilterPart === 'all'
                        ? 'bg-cyan-500 text-[#071126] font-black shadow-md'
                        : 'text-sky-300 hover:text-white hover:bg-sky-950/60'
                    }`}
                  >
                    Tất cả ({totalExamQuestions})
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSelectFilterPart('part1')}
                    className={`min-h-[38px] px-3 py-1.5 rounded-xl touch-manipulation select-none transition-transform duration-75 whitespace-nowrap active:scale-95 ${
                      activeFilterPart === 'part1'
                        ? 'bg-cyan-500 text-[#071126] font-black shadow-md'
                        : 'text-sky-300 hover:text-white hover:bg-sky-950/60'
                    }`}
                  >
                    Phần I ({currentExam.part1.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSelectFilterPart('part2')}
                    className={`min-h-[38px] px-3 py-1.5 rounded-xl touch-manipulation select-none transition-transform duration-75 whitespace-nowrap active:scale-95 ${
                      activeFilterPart === 'part2'
                        ? 'bg-cyan-500 text-[#071126] font-black shadow-md'
                        : 'text-sky-300 hover:text-white hover:bg-sky-950/60'
                    }`}
                  >
                    Phần II ({currentExam.part2.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSelectFilterPart('part3')}
                    className={`min-h-[38px] px-3 py-1.5 rounded-xl touch-manipulation select-none transition-transform duration-75 whitespace-nowrap active:scale-95 ${
                      activeFilterPart === 'part3'
                        ? 'bg-cyan-500 text-[#071126] font-black shadow-md'
                        : 'text-sky-300 hover:text-white hover:bg-sky-950/60'
                    }`}
                  >
                    Phần III ({currentExam.part3.length})
                  </button>
                  {currentExam.part4 && currentExam.part4.length > 0 && (
                    <button
                      type="button"
                      onClick={() => handleSelectFilterPart('part4')}
                      className={`min-h-[38px] px-3 py-1.5 rounded-xl touch-manipulation select-none transition-transform duration-75 whitespace-nowrap active:scale-95 ${
                        activeFilterPart === 'part4'
                          ? 'bg-cyan-500 text-[#071126] font-black shadow-md'
                          : 'text-sky-300 hover:text-white hover:bg-sky-950/60'
                      }`}
                    >
                      Phần IV ({currentExam.part4.length})
                    </button>
                  )}
                </div>

                {/* Đồng hồ làm bài (CHỈ xuất hiện khi học sinh đã nhấn Bắt Đầu Làm Bài), Nút Báo Vi Phạm & Tuỳ chỉnh cỡ chữ */}
                <div className="flex items-center justify-between sm:justify-end gap-2 flex-wrap">
                  {isTeacher && allExams.length === 0 && (
                    <button
                      type="button"
                      onClick={handleRestoreDefaultExam}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/40 text-xs font-bold touch-manipulation select-none active:scale-95"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Khôi phục đề mặc định</span>
                    </button>
                  )}

                  {/* Mục Thời Gian: Ẩn hoàn toàn trước khi thi, chỉ hiển thị khi học sinh chọn Bắt Đầu Làm Bài */}
                  {examMode === 'exam' && isExamStarted && !isSubmitted && (
                    <Timer
                      initialMinutes={currentExam.durationMinutes}
                      isRunning={isExamStarted && !isSubmitted}
                      onTimeUp={handleFinalSubmit}
                      resetKey={`${currentExam.id}-${examSessionKey}`}
                      onElapsedChange={handleTimerElapsedChange}
                    />
                  )}

                  {/* Báo Vi Phạm: Ẩn trước khi thi, CHỈ xuất hiện khi học sinh đã nhấn Bắt Đầu Làm Bài */}
                  {isExamStarted && (
                    <button
                      type="button"
                      onClick={() => setIsViolationModalOpen(true)}
                      className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-bold touch-manipulation select-none active:scale-95 shadow-md ${
                        violations.length > 0
                          ? 'bg-rose-950/90 border-rose-500 text-rose-200 animate-pulse'
                          : !isSubmitted
                          ? 'bg-[#0b1739] border-emerald-500/40 text-emerald-300 hover:bg-sky-950'
                          : 'bg-[#071126] border-sky-900/70 text-sky-300 hover:text-white'
                      }`}
                      title="Báo vi phạm khi học sinh mở tab khác, khóa màn hình hoặc che góc màn hình dùng AI giải bài"
                    >
                      {violations.length > 0 ? (
                        <ShieldAlert className="w-4 h-4 text-rose-400 shrink-0" />
                      ) : (
                        <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                      )}
                      <span>
                        Báo Vi Phạm:{' '}
                        <strong className="font-mono">{violations.length}</strong>
                      </span>
                    </button>
                  )}

                  <div className="flex items-center bg-[#071126] border border-sky-900/70 rounded-xl p-1 text-xs ml-auto sm:ml-0">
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
                        onClick={() => setFontSize(sz.id)}
                        className={`min-w-[36px] min-h-[32px] px-2 py-1 rounded-lg font-bold touch-manipulation select-none active:scale-95 ${
                          fontSize === sz.id
                            ? 'bg-cyan-500 text-[#040817]'
                            : 'text-sky-300 hover:text-white'
                        }`}
                        title="Thay đổi cỡ chữ đề thi"
                      >
                        {sz.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Thanh trượt ngang nhảy 1 chạm tới bất kỳ câu hỏi nào trong đề */}
              {visibleQuestions.length > 0 && (
                <div className="flex items-center gap-1.5">
                  <span className="shrink-0 text-[11px] font-bold text-sky-300/90 px-2 py-1 rounded-lg bg-[#071126] border border-sky-900/60 font-mono">
                    {totalAnswered}/{totalExamQuestions}
                  </span>
                  <div
                    ref={questionStripRef}
                    className="flex-1 flex items-center gap-1.5 overflow-x-auto no-scrollbar touch-pan-x py-0.5"
                    aria-label="Thanh chuyển nhanh câu hỏi 1 chạm"
                  >
                    {visibleQuestions.map((item) => {
                      const isActive = activeQuestionDomId === item.domId;
                      let chipClass =
                        'bg-[#071126] border-sky-900/80 text-sky-200 hover:border-cyan-500/60 hover:text-white';
                      if (isActive) {
                        chipClass =
                          'bg-cyan-400 border-cyan-300 text-[#040817] font-black shadow-md shadow-cyan-950/60';
                      } else if (item.status === 'answered') {
                        chipClass =
                          'bg-emerald-500/20 border-emerald-400/50 text-emerald-200 hover:bg-emerald-500/30';
                      } else if (item.status === 'partial') {
                        chipClass =
                          'bg-amber-500/20 border-amber-400/50 text-amber-200 hover:bg-amber-500/30';
                      }

                      return (
                        <button
                          key={item.domId}
                          type="button"
                          data-q-chip={item.domId}
                          onClick={() => handleNavigateQuestion(item.part, item.index)}
                          className={`relative shrink-0 min-w-[38px] min-h-[34px] px-2.5 rounded-xl border text-xs font-bold font-mono transition-colors touch-manipulation select-none active:scale-95 ${chipClass}`}
                          title={`Nhảy nhanh đến câu ${item.shortLabel}`}
                        >
                          {item.shortLabel}
                          {item.isBookmarked && (
                            <span
                              className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-amber-400 ring-1 ring-[#040817]"
                              aria-hidden="true"
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Phần I: Trắc nghiệm */}
            {(activeFilterPart === 'all' || activeFilterPart === 'part1') && (
              <section id="section-part1">
                <Part1MultipleChoice
                  key={`p1-${currentExam.id}-${examSessionKey}`}
                  questions={currentExam.part1}
                  selectedAnswers={answers.part1}
                  onSelectAnswer={handleSelectPart1Answer}
                  isSubmitted={isSubmitted}
                  examMode={examMode}
                  bookmarkedQuestions={bookmarkedQuestions}
                  onToggleBookmark={toggleBookmark}
                  fontSize={fontSize}
                  totalQuestions={totalExamQuestions}
                />
              </section>
            )}

            {/* Phần II: Đúng / Sai */}
            {(activeFilterPart === 'all' || activeFilterPart === 'part2') && (
              <section id="section-part2">
                <Part2TrueFalse
                  key={`p2-${currentExam.id}-${examSessionKey}`}
                  questions={currentExam.part2}
                  answers={answers.part2}
                  onSelectStatement={handleSelectPart2Statement}
                  isSubmitted={isSubmitted}
                  examMode={examMode}
                  bookmarkedQuestions={bookmarkedQuestions}
                  onToggleBookmark={toggleBookmark}
                  fontSize={fontSize}
                  totalQuestions={totalExamQuestions}
                />
              </section>
            )}

            {/* Phần III: Trả lời ngắn */}
            {(activeFilterPart === 'all' || activeFilterPart === 'part3') && (
              <section id="section-part3">
                <Part3ShortAnswer
                  key={`p3-${currentExam.id}-${examSessionKey}`}
                  questions={currentExam.part3}
                  answers={answers.part3}
                  onAnswerChange={handleChangePart3Answer}
                  lockedQuestions={lockedPart3}
                  onLockQuestion={handleLockPart3Question}
                  isSubmitted={isSubmitted}
                  examMode={examMode}
                  bookmarkedQuestions={bookmarkedQuestions}
                  onToggleBookmark={toggleBookmark}
                  fontSize={fontSize}
                  totalQuestions={totalExamQuestions}
                />
              </section>
            )}

            {/* Phần IV: Tự luận ghép bước */}
            {currentExam.part4 &&
              currentExam.part4.length > 0 &&
              (activeFilterPart === 'all' || activeFilterPart === 'part4') && (
                <section id="section-part4">
                  <Part4StepOrdering
                    key={`p4-${currentExam.id}-${examSessionKey}`}
                    questions={currentExam.part4}
                    answers={answers.part4}
                    onOrderChange={handleChangePart4Order}
                    lockedQuestions={lockedPart4}
                    onLockQuestion={handleLockPart4Question}
                    isSubmitted={isSubmitted}
                    examMode={examMode}
                    bookmarkedQuestions={bookmarkedQuestions}
                    onToggleBookmark={toggleBookmark}
                    fontSize={fontSize}
                    totalQuestions={totalExamQuestions}
                  />
                </section>
              )}

            {/* Bottom Submit Banner */}
            {!isSubmitted && (
              <div className="p-6 rounded-2xl bg-gradient-to-r from-[#071126] via-[#0b1739] to-[#071126] border border-sky-900/60 text-white flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
                <div className="space-y-1 text-center sm:text-left">
                  <h3 className="text-base font-bold text-white">
                    {!isExamStarted
                      ? 'Bạn đã sẵn sàng làm bài thi chưa?'
                      : 'Bạn đã kiểm tra hết các câu hỏi chưa?'}
                  </h3>
                  <p className="text-xs text-sky-300">
                    {!isExamStarted ? (
                      `Thời gian làm bài: ${currentExam.durationMinutes} phút · Đề thi gồm ${totalExamQuestions} câu hỏi`
                    ) : (
                      <>
                        Thí sinh:{' '}
                        <strong className="text-white">{studentName.trim()}</strong> (Lớp{' '}
                        <strong className="text-amber-300">{studentClass.trim()}</strong>) · Đã hoàn
                        thành{' '}
                        <strong className="text-cyan-300 font-mono text-sm">
                          {totalAnswered}
                        </strong>{' '}
                        / {totalExamQuestions} câu hỏi.
                      </>
                    )}
                  </p>
                </div>
                {!isExamStarted ? (
                  <button
                    onClick={handleStartExam}
                    className="px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 hover:from-emerald-400 hover:to-teal-300 text-[#071126] font-black text-sm shadow-md transition-all whitespace-nowrap active:scale-95 flex items-center gap-2"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    <span>Bắt Đầu Làm Bài</span>
                  </button>
                ) : (
                  <button
                    onClick={() => setShowSubmitConfirm(true)}
                    className="px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-[#071126] font-black text-sm shadow-md transition-all whitespace-nowrap active:scale-95 flex items-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>Nộp Bài Ngay</span>
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Right Column: Sticky Question Bubble Navigator (Desktop lg+; mobile sử dụng Phiếu TL dạng bottom-sheet) */}
          <div className="hidden lg:block lg:col-span-4 xl:col-span-3 sticky top-20 space-y-4 no-print">
            <QuestionNav
              exam={currentExam}
              answers={answers}
              currentSection={activeFilterPart === 'all' ? 'part1' : activeFilterPart}
              onNavigate={handleNavigateQuestion}
              bookmarkedQuestions={bookmarkedQuestions}
              onToggleBookmark={toggleBookmark}
              isSubmitted={isSubmitted}
              interactedPart4={interactedPart4}
              studentName={studentName}
              studentClass={studentClass}
              onEditStudentInfo={() => setIsStudentModalOpen(true)}
            />
          </div>
        </div>
      </main>

      {/* Bảng 2 dòng điền Họ và tên & Lớp khi học sinh chọn Bắt Đầu Làm Bài */}
      {isStudentModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-[#071126] rounded-2xl max-w-md w-full p-6 shadow-2xl border border-cyan-500/40 space-y-5 text-white">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-[#040817] shadow-md">
                  <UserCheck className="w-5 h-5 stroke-[2.2]" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-white">
                    Thông Tin Học Sinh Làm Bài
                  </h3>
                  <p className="text-xs text-sky-300">
                    Điền đầy đủ họ và tên, lớp trước khi bắt đầu
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsStudentModalOpen(false)}
                className="p-1.5 rounded-xl bg-[#0b1739] text-sky-300 hover:text-white border border-sky-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {studentInfoError && (
              <div className="flex items-center gap-2 p-3 rounded-xl bg-rose-950/80 border border-rose-500/50 text-rose-200 text-xs font-semibold">
                <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
                <span>{studentInfoError}</span>
              </div>
            )}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!studentName.trim() || !studentClass.trim()) {
                  setStudentInfoError('Vui lòng điền đầy đủ cả 2 dòng: Họ và tên và Lớp.');
                  return;
                }
                setStudentInfoError('');
                setIsStudentModalOpen(false);
                if (!isExamStarted && !isSubmitted) {
                  examStartTimeRef.current = Date.now();
                  setIsExamStarted(true);
                }
              }}
              className="space-y-4"
            >
              {/* Dòng 1: Họ và tên */}
              <div>
                <label className="block text-xs font-bold text-sky-200 mb-1.5">
                  Họ và tên <span className="text-rose-400">*</span>
                </label>
                <input
                  ref={studentNameInputRef}
                  type="text"
                  autoFocus
                  value={studentName}
                  onChange={(e) => {
                    setStudentName(e.target.value);
                    if (studentInfoError) setStudentInfoError('');
                  }}
                  placeholder="Nhập họ và tên học sinh (ví dụ: Nguyễn Minh Quân)"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0b1739] border border-sky-700 text-sm font-semibold text-white placeholder-sky-400/50 focus:outline-none focus:border-cyan-400"
                />
              </div>

              {/* Dòng 2: Lớp */}
              <div>
                <label className="block text-xs font-bold text-sky-200 mb-1.5">
                  Lớp <span className="text-rose-400">*</span>
                </label>
                <input
                  type="text"
                  value={studentClass}
                  onChange={(e) => {
                    setStudentClass(e.target.value);
                    if (studentInfoError) setStudentInfoError('');
                  }}
                  placeholder="Nhập lớp (ví dụ: 10A1)"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0b1739] border border-sky-700 text-sm font-semibold text-amber-300 placeholder-sky-400/50 focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setIsStudentModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold text-sky-300 hover:bg-sky-950 transition-colors"
                >
                  Đóng
                </button>
                <button
                  type="submit"
                  className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-xs font-black text-[#040817] bg-gradient-to-r from-emerald-400 to-teal-300 hover:from-emerald-300 hover:to-teal-200 shadow-lg transition-all"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>
                    {!isExamStarted && !isSubmitted ? 'Vào Làm Bài' : 'Lưu Thông Tin'}
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Confirmation Modal Before Submit */}
      {showSubmitConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-[#071126] rounded-2xl max-w-md w-full p-6 shadow-2xl border border-sky-800 space-y-4 text-white">
            <div className="flex items-center gap-3 text-amber-400">
              <div className="w-10 h-10 rounded-full bg-amber-500/20 border border-amber-400/40 flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-amber-400" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">Xác Nhận Nộp Bài Thi?</h3>
                <p className="text-xs text-sky-300">
                  Kiểm tra tiến độ làm bài & thông tin ghi danh Bảng Xếp Hạng
                </p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#0b1739] border border-sky-900 text-xs space-y-2 text-slate-200">
              <div className="flex justify-between">
                <span>Số câu đã hoàn thành:</span>
                <span className="font-bold font-mono text-cyan-300">
                  {totalAnswered}/{totalExamQuestions} câu
                </span>
              </div>
              <div className="flex justify-between">
                <span>Số câu còn bỏ trống:</span>
                <span className="font-bold font-mono text-rose-400">
                  {totalExamQuestions - totalAnswered} câu
                </span>
              </div>
              <div className="flex justify-between">
                <span>Câu đánh dấu xem lại:</span>
                <span className="font-bold font-mono text-amber-300">
                  {bookmarkedQuestions.size} câu
                </span>
              </div>
              <div className="flex justify-between pt-1 border-t border-sky-900/80">
                <span>Số lần vi phạm quy chế thi:</span>
                <span
                  className={`font-bold font-mono ${
                    violations.length > 0 ? 'text-rose-400' : 'text-emerald-400'
                  }`}
                >
                  {violations.length} lần
                </span>
              </div>
            </div>

            {/* Thông tin học sinh ghi danh Bảng xếp hạng */}
            <div className="p-4 rounded-xl bg-[#0b1739] border border-amber-500/30 space-y-3">
              <div className="flex items-center gap-1.5 text-xs font-bold text-amber-300">
                <User className="w-3.5 h-3.5" />
                <span>Thông tin thí sinh ghi danh Bảng Xếp Hạng:</span>
              </div>
              <div className="grid grid-cols-3 gap-2.5">
                <div className="col-span-2">
                  <label className="block text-[11px] text-sky-300 mb-1">Họ và tên học sinh</label>
                  <input
                    type="text"
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="Nhập họ và tên..."
                    className="w-full px-3 py-1.5 rounded-lg bg-[#071126] border border-sky-800 text-xs text-white focus:outline-none focus:border-cyan-400"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-sky-300 mb-1">Lớp</label>
                  <input
                    type="text"
                    value={studentClass}
                    onChange={(e) => setStudentClass(e.target.value)}
                    placeholder="10A1"
                    className="w-full px-3 py-1.5 rounded-lg bg-[#071126] border border-sky-800 text-xs text-white focus:outline-none focus:border-cyan-400"
                  />
                </div>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              Sau khi nộp bài, hệ thống sẽ tự động chấm điểm, lưu kết quả vào Bảng xếp hạng và hiển thị toàn bộ lời giải chi tiết.
            </p>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setShowSubmitConfirm(false)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:bg-sky-950 transition-colors"
              >
                Tiếp tục làm bài
              </button>
              <button
                onClick={handleFinalSubmit}
                className="px-4 py-2 rounded-xl text-xs font-bold text-[#071126] bg-cyan-400 hover:bg-cyan-300 shadow-md transition-colors"
              >
                Đồng ý nộp bài
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Cảnh Báo Nóng Khi Phát Hiện Học Sinh Vi Phạm (mở tab khác / khóa màn hình / che góc màn hình dùng AI) */}
      {activeViolationAlert && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
          <div className="bg-[#071126] rounded-2xl max-w-md w-full p-6 shadow-2xl border-2 border-rose-500 space-y-4 text-white">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-rose-500/20 border border-rose-400 flex items-center justify-center shrink-0 animate-pulse">
                  <ShieldAlert className="w-7 h-7 text-rose-400" />
                </div>
                <div>
                  <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-rose-500 text-white mb-1">
                    Cảnh Báo Vi Phạm Lần #{violations.length}
                  </span>
                  <h3 className="text-base sm:text-lg font-extrabold text-rose-300">
                    Phát Hiện Vi Phạm Quy Chế Làm Bài!
                  </h3>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-rose-950/60 border border-rose-500/50 space-y-2 text-xs sm:text-sm">
              <div className="font-bold text-white flex items-center justify-between">
                <span>Lỗi vi phạm: {activeViolationAlert.label}</span>
                <span className="font-mono text-xs text-rose-300">
                  {activeViolationAlert.timestamp}
                </span>
              </div>
              <p className="text-rose-100/90 leading-relaxed">{activeViolationAlert.detail}</p>
            </div>

            <div className="p-3.5 rounded-xl bg-[#0b1739] border border-sky-800/80 text-xs text-sky-200 space-y-1">
              <div className="font-bold text-amber-300">Lưu ý quy chế phòng thi:</div>
              <p className="leading-relaxed">
                Hệ thống chỉ ghi nhận vi phạm khi học sinh chuyển tab khỏi màn hình làm bài hoặc sử dụng tính năng AI chụp màn hình giải bài (<strong>{violations.length} lần</strong> đã được lưu vào Phiếu Kết Quả và Bảng Xếp Hạng của giáo viên). Thao tác phóng to/thu nhỏ câu hỏi, hình vẽ hoặc bảng số liệu để xem rõ hơn không bị tính là vi phạm.
              </p>
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => {
                  setActiveViolationAlert(null);
                  setIsViolationModalOpen(true);
                }}
                className="px-3.5 py-2.5 rounded-xl bg-[#0b1739] hover:bg-sky-900 text-sky-300 text-xs font-bold border border-sky-800"
              >
                Xem nhật ký ({violations.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveViolationAlert(null)}
                className="px-5 py-2.5 rounded-xl bg-rose-500 hover:bg-rose-400 text-white text-xs font-black shadow-lg transition-colors"
              >
                Đã hiểu & Quay lại làm bài
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Mục Báo Vi Phạm & Giám Sát Chống Gian Lận AI */}
      {isViolationModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-[#071126] rounded-2xl max-w-lg w-full p-5 sm:p-6 shadow-2xl border border-sky-800 space-y-4 text-white max-h-[90vh] flex flex-col">
            <div className="flex items-start justify-between gap-3 border-b border-sky-900 pb-3">
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${
                    violations.length > 0
                      ? 'bg-rose-500/20 border-rose-400 text-rose-400'
                      : 'bg-emerald-500/20 border-emerald-400 text-emerald-400'
                  }`}
                >
                  {violations.length > 0 ? (
                    <ShieldAlert className="w-5 h-5" />
                  ) : (
                    <ShieldCheck className="w-5 h-5" />
                  )}
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-white">
                    Báo Vi Phạm & Giám Sát Phòng Thi
                  </h3>
                  <p className="text-xs text-sky-300">
                    Chỉ ghi nhận khi chuyển tab khỏi màn hình làm bài hoặc dùng AI chụp màn hình giải bài
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsViolationModalOpen(false)}
                className="p-1.5 rounded-xl bg-[#0b1739] text-sky-300 hover:text-white border border-sky-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-4 pr-1">
              {/* Trạng thái hiện tại */}
              <div
                className={`p-3.5 rounded-xl border flex items-center justify-between ${
                  violations.length > 0
                    ? 'bg-rose-950/50 border-rose-500/50 text-rose-200'
                    : 'bg-emerald-950/40 border-emerald-500/40 text-emerald-200'
                }`}
              >
                <div className="text-xs">
                  <div className="font-bold">
                    Trạng thái giám sát:{' '}
                    {!isExamStarted
                      ? 'Chờ học sinh bắt đầu làm bài'
                      : isSubmitted
                      ? 'Đã kết thúc bài thi'
                      : 'Đang giám sát thời gian thực'}
                  </div>
                  <div className="text-[11px] opacity-85 mt-0.5">
                    Thí sinh: {studentName.trim() || 'Chưa nhập tên'} · Lớp:{' '}
                    {studentClass.trim() || 'Chưa nhập lớp'}
                  </div>
                </div>
                <span className="px-3 py-1 rounded-xl font-mono text-xs font-black bg-[#071126] border border-current">
                  {violations.length} vi phạm
                </span>
              </div>

              {/* Các hành vi bị hệ thống phát hiện */}
              <div className="p-3.5 rounded-xl bg-[#0b1739] border border-sky-900 space-y-2 text-xs">
                <div className="font-bold text-cyan-300 flex items-center gap-1.5">
                  <EyeOff className="w-4 h-4" />
                  <span>Các hành vi bị hệ thống ghi nhận vi phạm:</span>
                </div>
                <ul className="space-y-1.5 text-slate-200 list-disc pl-4 leading-relaxed">
                  <li>
                    <strong>Chuyển tab / Rời khỏi màn hình làm bài:</strong> Mở tab trình duyệt khác hoặc chuyển sang ứng dụng khác trong lúc đang làm bài.
                  </li>
                  <li>
                    <strong>Dùng tính năng AI chụp màn hình giải bài:</strong> Dùng phím tắt chụp màn hình, cắt vùng ảnh đề thi hoặc kích hoạt công cụ AI nổi (Circle to Search, Google Lens, Snipping Tool...) đè lên màn hình để giải bài.
                  </li>
                </ul>
                <div className="pt-1.5 border-t border-sky-900/80 text-[11px] text-emerald-300 font-medium">
                  Lưu ý: Học sinh phóng to / thu nhỏ câu hỏi, hình vẽ, bảng số liệu (bằng hai ngón tay hoặc phím Ctrl +/-) để xem rõ hơn hoàn toàn hợp lệ và KHÔNG tính là vi phạm.
                </div>
              </div>

              {/* Danh sách chi tiết các lần vi phạm */}
              <div className="space-y-2">
                <div className="text-xs font-bold text-sky-300 uppercase tracking-wider">
                  Nhật ký vi phạm đã ghi nhận ({violations.length})
                </div>
                {violations.length === 0 ? (
                  <div className="p-5 rounded-xl bg-[#0b1739]/60 border border-sky-900/70 text-center text-xs text-emerald-300 font-semibold">
                    Chưa phát hiện hành vi vi phạm nào. Học sinh đang làm bài nghiêm túc!
                  </div>
                ) : (
                  <div className="space-y-2">
                    {violations.map((v, idx) => (
                      <div
                        key={v.id}
                        className="p-3 rounded-xl bg-rose-950/40 border border-rose-500/40 text-xs space-y-1"
                      >
                        <div className="flex items-center justify-between font-bold text-rose-300">
                          <span>
                            Vi phạm lần #{idx + 1}: {v.label}
                          </span>
                          <span className="font-mono text-[11px] text-rose-200">
                            {v.timestamp}
                          </span>
                        </div>
                        <p className="text-slate-200 leading-relaxed">{v.detail}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="flex justify-end pt-2 border-t border-sky-900">
              <button
                type="button"
                onClick={() => setIsViolationModalOpen(false)}
                className="px-5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-[#040817] font-bold text-xs transition-colors"
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Lesson Catalog Modal (Mục Bài Học: Bài 1 -> Bài 27, bên trong mỗi bài có Lý thuyết & 2 Đề ôn) */}
      <LessonCatalogModal
        isOpen={isLessonCatalogOpen}
        onClose={() => setIsLessonCatalogOpen(false)}
        lessons={lessonCatalog}
        currentExamId={currentExam.id}
        selectedLessonId={selectedLessonId}
        onSelectLesson={setSelectedLessonId}
        onSelectPracticeExam={handleSelectLessonPracticeExam}
        onOpenImportForLesson={
          isTeacher
            ? (lesson) => {
                setTargetLessonForImport(lesson);
                setIsImportWordOpen(true);
              }
            : undefined
        }
      />

      {/* Import Word Modal (Chỉ hiển thị khi Giáo viên đã đăng nhập) */}
      {isTeacher && (
        <ImportWordModal
          isOpen={isImportWordOpen}
          onClose={() => {
            setIsImportWordOpen(false);
            setTargetLessonForImport(null);
          }}
          onApplyExam={handleApplyWordExam}
          defaultTitle={
            targetLessonForImport
              ? `Đề ôn ${targetLessonForImport.name}`
              : 'Đề tự luyện'
          }
        />
      )}

      {/* Thông báo nổi tức thì khi có học sinh từ thiết bị khác vừa nộp bài (chỉ dành cho Giáo viên) */}
      {isTeacher && incomingToast && (
        <div className="fixed top-20 right-3 sm:right-5 z-50 max-w-sm w-[calc(100vw-24px)] bg-[#07152e]/95 backdrop-blur-md border-2 border-emerald-400/70 rounded-2xl p-3.5 shadow-2xl animate-fadeIn no-print">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-400 text-[#04120e] flex items-center justify-center shrink-0 shadow-md">
              <BellRing className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-black uppercase tracking-wider text-emerald-300">
                  Học sinh vừa nộp bài tức thì
                </span>
                <button
                  type="button"
                  onClick={() => setIncomingToast(null)}
                  className="text-sky-400 hover:text-white p-0.5"
                  aria-label="Đóng thông báo"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="text-sm font-extrabold text-white truncate mt-0.5">
                {incomingToast.entry.studentName}{' '}
                <span className="text-amber-300 font-bold">
                  (Lớp {incomingToast.entry.className})
                </span>
              </div>
              <div className="text-xs text-sky-200 mt-0.5">
                {incomingToast.entry.examTitle} · Điểm:{' '}
                <strong className="font-mono text-emerald-300">
                  {incomingToast.entry.totalScore.toFixed(2)}/10đ
                </strong>
                {incomingToast.extraCount > 0 && (
                  <span className="text-cyan-300">
                    {' '}
                    (+{incomingToast.extraCount} bài khác)
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={() => {
                  setIncomingToast(null);
                  setIsLeaderboardOpen(true);
                }}
                className="mt-2 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-[#04120e] text-xs font-extrabold transition-colors"
              >
                <BarChart3 className="w-3.5 h-3.5" />
                <span>Xem Thống Kê Chi Tiết</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Leaderboard & Google Drive Statistics Modal (Chế độ Học sinh chỉ được xem Bảng Xếp Hạng, không chỉnh sửa) */}
      <LeaderboardModal
        isOpen={isLeaderboardOpen}
        onClose={() => setIsLeaderboardOpen(false)}
        entries={leaderboardEntries}
        allExams={allExams}
        allLessonPracticeExams={allLessonPracticeExams}
        selectedExamId={selectedExamId}
        defaultStudentName={studentName}
        defaultStudentClass={studentClass}
        onAddManualEntry={handleAddManualLeaderboardEntry}
        onDeleteEntry={handleDeleteLeaderboardEntry}
        onResetDefault={handleResetLeaderboardDefault}
        webAppUrl={googleSheetUrl}
        onChangeWebAppUrl={isTeacher ? handleChangeGoogleSheetUrl : undefined}
        onMergeEntriesFromSheet={(sheetEntries) => handleMergeEntriesFromSheet(sheetEntries, false)}
        lastSyncedAt={lastSyncedAt}
        onSyncLiveNow={() => syncLiveResultsNow(false)}
        readOnly={!isTeacher}
        onOpenGoogleSheetSync={
          isTeacher
            ? () => {
                setIsLeaderboardOpen(false);
                setIsGoogleSheetModalOpen(true);
              }
            : undefined
        }
      />

      {/* Google Sheet Sync & Code Guide Modal (Chỉ hiển thị khi Giáo viên đã đăng nhập) */}
      {isTeacher && (
        <GoogleSheetSyncModal
          isOpen={isGoogleSheetModalOpen}
          onClose={() => setIsGoogleSheetModalOpen(false)}
          webAppUrl={googleSheetUrl}
          onChangeWebAppUrl={handleChangeGoogleSheetUrl}
          autoSync={autoSyncSheet}
          onChangeAutoSync={handleChangeAutoSyncSheet}
          entries={leaderboardEntries}
          onMergeEntriesFromSheet={handleMergeEntriesFromSheet}
        />
      )}

      {/* Teacher Login Modal */}
      <TeacherLoginModal
        isOpen={isTeacherLoginOpen}
        onClose={() => setIsTeacherLoginOpen(false)}
        onSuccess={() => setIsTeacher(true)}
      />

      {/* PWA & Offline Info Modal */}
      <PWAInstallModal
        isOpen={isPWAInfoOpen}
        onClose={() => setIsPWAInfoOpen(false)}
        isOnline={isOnline}
        swReady={swReady}
        isInstalled={isInstalled}
        isIOS={isIOS}
        hasNativePrompt={hasNativePrompt}
        onPromptInstall={promptInstall}
      />

      {/* Mobile Question Navigator Bottom Sheet (chỉ hiện khi bấm nút Phiếu Trả Lời trên điện thoại) */}
      {isMobileNavOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex flex-col justify-end bg-black/75 backdrop-blur-sm animate-fadeIn no-print">
          <div
            className="flex-1"
            onClick={() => setIsMobileNavOpen(false)}
          />
          <div className="bg-[#071126] border-t border-cyan-500/40 rounded-t-3xl p-4 pb-safe max-h-[82vh] overflow-y-auto space-y-3 shadow-2xl">
            <div className="w-10 h-1.5 bg-sky-800 rounded-full mx-auto mb-1" />
            <div className="flex items-center justify-between pb-2 border-b border-sky-900/80">
              <div className="flex items-center gap-2">
                <LayoutGrid className="w-4 h-4 text-cyan-400" />
                <span className="text-sm font-extrabold text-white">
                  Phiếu Trả Lời Câu Hỏi
                </span>
              </div>
              <button
                type="button"
                onClick={() => setIsMobileNavOpen(false)}
                className="min-w-[40px] min-h-[40px] rounded-xl bg-[#0b1739] text-sky-300 hover:text-white border border-sky-800 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <QuestionNav
              exam={currentExam}
              answers={answers}
              currentSection={activeFilterPart === 'all' ? 'part1' : activeFilterPart}
              onNavigate={(part, index) => {
                setIsMobileNavOpen(false);
                handleNavigateQuestion(part, index);
              }}
              bookmarkedQuestions={bookmarkedQuestions}
              onToggleBookmark={toggleBookmark}
              isSubmitted={isSubmitted}
              interactedPart4={interactedPart4}
              studentName={studentName}
              studentClass={studentClass}
              onEditStudentInfo={() => {
                setIsMobileNavOpen(false);
                setIsStudentModalOpen(true);
              }}
            />
          </div>
        </div>
      )}

      {/* Cụm nút nổi 1 chạm chuyển Câu trước / Câu tiếp / Đầu trang */}
      {!isAnyOverlayOpen && visibleQuestions.length > 1 && (
        <div
          className="fixed right-3 sm:right-5 bottom-[74px] lg:bottom-6 z-30 flex flex-col items-center gap-2 no-print"
          aria-label="Điều hướng nhanh câu hỏi"
        >
          {showScrollTop && (
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="w-11 h-11 rounded-2xl bg-[#0b1739]/95 hover:bg-cyan-500 text-cyan-300 hover:text-[#040817] border border-cyan-500/50 shadow-xl backdrop-blur-md flex items-center justify-center touch-manipulation active:scale-95 transition-all"
              title="Lên đầu trang"
              aria-label="Lên đầu trang"
            >
              <ArrowUp className="w-5 h-5" />
            </button>
          )}
          <div className="flex flex-col rounded-2xl bg-[#071126]/95 border border-sky-700/70 shadow-2xl backdrop-blur-md overflow-hidden">
            <button
              type="button"
              onClick={() => handleStepQuestion(-1)}
              disabled={activeVisibleIndex <= 0}
              className="w-11 h-11 flex items-center justify-center text-sky-200 hover:text-white hover:bg-sky-900/70 disabled:opacity-35 disabled:pointer-events-none border-b border-sky-900/70 touch-manipulation active:scale-95 transition-colors"
              title="Câu trước"
              aria-label="Câu trước"
            >
              <ChevronUp className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => handleStepQuestion(1)}
              disabled={activeVisibleIndex >= visibleQuestions.length - 1}
              className="w-11 h-11 flex items-center justify-center text-cyan-300 hover:text-white hover:bg-sky-900/70 disabled:opacity-35 disabled:pointer-events-none touch-manipulation active:scale-95 transition-colors"
              title="Câu tiếp theo"
              aria-label="Câu tiếp theo"
            >
              <ChevronDown className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* Thanh Điều Hướng Nhanh Cố Định Đáy Màn Hình Điện Thoại (lg:hidden) */}
      <div className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-[#070f24]/95 backdrop-blur-md border-t border-sky-900/80 px-3 py-2 pb-safe shadow-2xl no-print">
        <div className="max-w-lg mx-auto flex items-center justify-between gap-2">
          {/* Nút Mở Phiếu Trả Lời Nhanh */}
          <button
            type="button"
            onClick={() => setIsMobileNavOpen(true)}
            className="min-h-[44px] px-3.5 py-2 rounded-xl bg-[#0b1739] hover:bg-sky-900 border border-sky-700/80 text-white flex items-center gap-2 text-xs font-bold touch-manipulation select-none active:scale-95 transition-transform duration-75"
          >
            <LayoutGrid className="w-4 h-4 text-cyan-400 shrink-0" />
            <span>
              Phiếu TL:{' '}
              <strong className="text-amber-300 font-mono">
                {totalAnswered}/{totalExamQuestions}
              </strong>
            </span>
          </button>

          {/* Nút Mở Lý Thuyết & Bài Học 1 chạm trên ĐT */}
          <button
            type="button"
            onClick={() => setIsLessonCatalogOpen(true)}
            className="min-h-[44px] px-3 py-2 rounded-xl bg-[#0b1739] hover:bg-sky-900 border border-cyan-500/40 text-cyan-300 flex items-center gap-1.5 text-xs font-bold touch-manipulation select-none active:scale-95 transition-transform duration-75"
          >
            <BookOpen className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
            <span>Lý Thuyết</span>
          </button>

          {/* Nút Hành Động Chính (Bắt Đầu / Nộp Bài / Làm Lại) */}
          {isSubmitted ? (
            <button
              type="button"
              onClick={handleResetExam}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-cyan-500 text-[#040817] font-black text-xs flex items-center gap-1.5 shadow-md touch-manipulation select-none active:scale-95 transition-transform duration-75"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Làm Lại</span>
            </button>
          ) : !isExamStarted ? (
            <button
              type="button"
              onClick={handleStartExam}
              className="flex-1 min-h-[44px] px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-400 to-teal-300 text-[#040817] font-black text-xs sm:text-sm flex items-center justify-center gap-1.5 shadow-md touch-manipulation select-none active:scale-95 transition-transform duration-75"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Bắt Đầu</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setShowSubmitConfirm(true)}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-black text-xs sm:text-sm flex items-center gap-1.5 shadow-md touch-manipulation select-none active:scale-95 transition-transform duration-75"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Nộp Bài</span>
            </button>
          )}
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-8 bg-[#030612] border-t border-sky-950 text-slate-400 py-6 pb-24 lg:pb-6 text-xs no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-bold text-white">GV Thanhbtx-mn</span>
          </div>
          <div className="text-sky-300/80 text-center sm:text-right">
            Hệ thống luyện thi & Đánh giá năng lực Toán học trực tuyến (Hỗ trợ Offline Mọi Điện Thoại)
          </div>
        </div>
      </footer>
    </div>
  );
}
