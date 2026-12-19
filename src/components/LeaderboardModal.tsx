import React, { useState, useMemo, useRef, useEffect } from 'react';
import { ExamSet, LeaderboardEntry } from '../types/exam';
import {
  DEFAULT_VERCEL_APP_URL,
  DEFAULT_GOOGLE_SHEET_WEBAPP_URL,
  fetchExamResultsFromGoogleDrive,
  parseResultsFromCsvOrJsonText,
  formatDurationVi,
  formatSubmittedAtVi,
  parseSubmittedAtMs,
  fetchResultsFromServer,
  buildStudentShareLink,
} from '../utils/googleSheetWebhook';
import { copyTextSafe } from '../utils/safeBrowser';
import { InlineKatexText } from '../utils/inlineKatex';
import {
  Trophy,
  X,
  Medal,
  Clock,
  Search,
  Trash2,
  RotateCcw,
  Plus,
  Users,
  Award,
  Filter,
  UserCheck,
  FileSpreadsheet,
  ShieldAlert,
  ShieldCheck,
  BarChart3,
  DownloadCloud,
  Upload,
  Download,
  CheckCircle2,
  AlertCircle,
  Loader2,
  TrendingUp,
  Layers,
  FolderOpen,
  Share2,
  Copy,
  Check,
  RefreshCw,
  ArrowUpDown,
  ChevronDown,
  ChevronUp,
  Radio,
  BookOpen,
} from 'lucide-react';

export const INITIAL_LEADERBOARD_ENTRIES: LeaderboardEntry[] = [];

export const formatDuration = (seconds: number): string => {
  const safeSec = Math.max(1, Math.floor(seconds));
  const mins = Math.floor(safeSec / 60);
  const secs = safeSec % 60;
  return `${mins}p ${secs < 10 ? '0' : ''}${secs}s`;
};

export const sortLeaderboardEntries = (entries: LeaderboardEntry[]): LeaderboardEntry[] => {
  return [...entries].sort((a, b) => {
    if (b.totalScore !== a.totalScore) {
      return b.totalScore - a.totalScore;
    }
    return a.durationSeconds - b.durationSeconds;
  });
};

interface LeaderboardModalProps {
  isOpen: boolean;
  onClose: () => void;
  entries: LeaderboardEntry[];
  allExams: ExamSet[];
  allLessonPracticeExams?: ExamSet[];
  selectedExamId: string;
  defaultStudentName?: string;
  defaultStudentClass?: string;
  onAddManualEntry: (entry: Omit<LeaderboardEntry, 'id' | 'submittedAt'>) => void;
  onDeleteEntry: (id: string) => void;
  onResetDefault: () => void;
  onOpenGoogleSheetSync?: () => void;
  webAppUrl?: string;
  onChangeWebAppUrl?: (url: string) => void;
  onMergeEntriesFromSheet?: (sheetEntries: LeaderboardEntry[]) => void;
  lastSyncedAt?: string;
  onSyncLiveNow?: () => Promise<void> | void;
  readOnly?: boolean;
}

const computeQuartile = (sorted: number[], p: number): number => {
  if (sorted.length === 0) return 0;
  if (sorted.length === 1) return sorted[0];
  const pos = (sorted.length - 1) * p;
  const base = Math.floor(pos);
  const rest = pos - base;
  const val =
    sorted[base + 1] !== undefined
      ? sorted[base] + rest * (sorted[base + 1] - sorted[base])
      : sorted[base];
  return Math.round(val * 100) / 100;
};

export const LeaderboardModal: React.FC<LeaderboardModalProps> = ({
  isOpen,
  onClose,
  entries,
  allExams,
  allLessonPracticeExams = [],
  selectedExamId,
  defaultStudentName = '',
  defaultStudentClass = '10A1',
  onAddManualEntry,
  onDeleteEntry,
  onResetDefault,
  onOpenGoogleSheetSync,
  webAppUrl = '',
  onChangeWebAppUrl,
  onMergeEntriesFromSheet,
  lastSyncedAt = '',
  onSyncLiveNow,
  readOnly = false,
}) => {
  const [activeTab, setActiveTab] = useState<'stats' | 'leaderboard'>(
    readOnly ? 'leaderboard' : 'stats'
  );
  const [examFilter, setExamFilter] = useState<string>('all');
  const [classFilter, setClassFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortMode, setSortMode] = useState<
    'score_desc' | 'newest' | 'score_asc' | 'duration_asc' | 'violations_desc'
  >('score_desc');
  const [expandedEntryId, setExpandedEntryId] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState<boolean>(false);
  const [confirmReset, setConfirmReset] = useState<boolean>(false);

  // Google Drive / Sheet & Live Server sync states
  const [driveUrlInput, setDriveUrlInput] = useState<string>(
    webAppUrl || DEFAULT_GOOGLE_SHEET_WEBAPP_URL
  );
  const [isFetchingDrive, setIsFetchingDrive] = useState<boolean>(false);
  const [isSyncingServer, setIsSyncingServer] = useState<boolean>(false);
  const [copiedShareLink, setCopiedShareLink] = useState<boolean>(false);
  const [shareExamId, setShareExamId] = useState<string>(selectedExamId);
  const [shareBaseOrigin, setShareBaseOrigin] = useState<string>(() => {
    try {
      const origin = window.location.origin;
      if (origin.includes('vercel.app')) return origin;
    } catch {
      // ignore
    }
    return DEFAULT_VERCEL_APP_URL;
  });
  const [driveStatus, setDriveStatus] = useState<{
    type: 'success' | 'error' | 'info';
    text: string;
  } | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Form states for adding manual entry
  const [newName, setNewName] = useState<string>(defaultStudentName);
  const [newClass, setNewClass] = useState<string>(defaultStudentClass || '10A1');
  const [newExamId, setNewExamId] = useState<string>(selectedExamId);
  const [newPart1, setNewPart1] = useState<string>('3.0');
  const [newPart2, setNewPart2] = useState<string>('2.0');
  const [newPart3, setNewPart3] = useState<string>('1.5');
  const [newPart4, setNewPart4] = useState<string>('2.5');
  const [newMinutes, setNewMinutes] = useState<string>('65');

  useEffect(() => {
    setNewExamId(selectedExamId);
    setShareExamId(selectedExamId);
  }, [selectedExamId]);

  useEffect(() => {
    setDriveUrlInput(webAppUrl || DEFAULT_GOOGLE_SHEET_WEBAPP_URL);
  }, [webAppUrl, isOpen]);

  useEffect(() => {
    if (defaultStudentName && !newName) setNewName(defaultStudentName);
    if (defaultStudentClass) setNewClass(defaultStudentClass);
  }, [defaultStudentName, defaultStudentClass]);

  useEffect(() => {
    if (readOnly) {
      setActiveTab('leaderboard');
      setShowAddForm(false);
      setExpandedEntryId(null);
      setConfirmReset(false);
    }
  }, [readOnly, isOpen]);

  // Đồng bộ trực tiếp mỗi 5 giây khi giáo viên đang mở cửa sổ Thống Kê Kết Quả (học sinh chỉ tải 1 lần khi mở xem)
  useEffect(() => {
    if (!isOpen) return;

    const refreshLive = async () => {
      if (!navigator.onLine) return;
      if (onSyncLiveNow) {
        await onSyncLiveNow();
        return;
      }
      if (!onMergeEntriesFromSheet) return;
      const clean = (webAppUrl || DEFAULT_GOOGLE_SHEET_WEBAPP_URL).trim();
      const [serverEntries, driveRes] = await Promise.all([
        fetchResultsFromServer(),
        clean ? fetchExamResultsFromGoogleDrive(clean) : Promise.resolve(null),
      ]);
      const combined: LeaderboardEntry[] = [];
      if (driveRes && driveRes.ok && driveRes.entries) combined.push(...driveRes.entries);
      if (serverEntries.length > 0) combined.push(...serverEntries);
      if (combined.length > 0) {
        onMergeEntriesFromSheet(combined);
      }
    };

    void refreshLive();
    if (readOnly) return;
    const intervalId = window.setInterval(refreshLive, 5000);
    return () => window.clearInterval(intervalId);
  }, [isOpen, readOnly, webAppUrl, onMergeEntriesFromSheet, onSyncLiveNow]);

  const distinctClasses = useMemo(() => {
    const set = new Set<string>();
    entries.forEach((e) => {
      if (e.className && e.className.trim()) {
        set.add(e.className.trim());
      }
    });
    return Array.from(set).sort();
  }, [entries]);

  const distinctExamsInEntries = useMemo(() => {
    const map = new Map<string, string>();
    allExams.forEach((ex) => map.set(ex.id, ex.title));
    allLessonPracticeExams.forEach((ex) => {
      if (!map.has(ex.id)) map.set(ex.id, ex.title);
    });
    entries.forEach((e) => {
      if (!map.has(e.examId)) {
        map.set(e.examId, e.examTitle || e.examId);
      }
    });
    return Array.from(map.entries()).map(([id, title]) => ({ id, title }));
  }, [allExams, allLessonPracticeExams, entries]);

  const filteredEntries = useMemo(() => {
    const filtered = entries.filter((item) => {
      const matchesExam =
        examFilter === 'all' ||
        item.examId === examFilter ||
        item.examTitle.toLowerCase() === examFilter.toLowerCase();
      const matchesClass =
        classFilter === 'all' ||
        item.className.trim().toLowerCase() === classFilter.trim().toLowerCase();
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        item.studentName.toLowerCase().includes(q) ||
        item.className.toLowerCase().includes(q) ||
        item.examTitle.toLowerCase().includes(q);
      return matchesExam && matchesClass && matchesQuery;
    });
    return sortLeaderboardEntries(filtered);
  }, [entries, examFilter, classFilter, searchQuery]);

  const displayedEntries = useMemo(() => {
    const list = [...filteredEntries];
    switch (sortMode) {
      case 'newest':
        return list.sort(
          (a, b) => parseSubmittedAtMs(b.submittedAt) - parseSubmittedAtMs(a.submittedAt)
        );
      case 'score_asc':
        return list.sort((a, b) =>
          a.totalScore !== b.totalScore
            ? a.totalScore - b.totalScore
            : a.durationSeconds - b.durationSeconds
        );
      case 'duration_asc':
        return list.sort((a, b) => a.durationSeconds - b.durationSeconds);
      case 'violations_desc':
        return list.sort((a, b) => {
          const va = a.violationCount || 0;
          const vb = b.violationCount || 0;
          if (vb !== va) return vb - va;
          return b.totalScore - a.totalScore;
        });
      case 'score_desc':
      default:
        return list;
    }
  }, [filteredEntries, sortMode]);

  // Tính toán bộ chỉ số thống kê chi tiết đầy đủ cho danh sách kết quả hiện tại
  const statsSummary = useMemo(() => {
    const n = filteredEntries.length;
    const emptyBins = Array.from({ length: 10 }, (_, idx) => ({
      label: idx === 9 ? '9–10' : `${idx}–${idx + 1}`,
      count: 0,
      pct: 0,
    }));

    if (n === 0) {
      return {
        count: 0,
        avgScore: 0,
        medianScore: 0,
        stdDev: 0,
        q1: 0,
        q3: 0,
        iqr: 0,
        maxScore: 0,
        minScore: 0,
        avgDurationSec: 0,
        passCount: 0,
        passRate: 0,
        goodCount: 0,
        goodRate: 0,
        violationStudentCount: 0,
        totalViolations: 0,
        partAvg: { p1: 0, p2: 0, p3: 0, p4: 0 },
        scoreBins: emptyBins,
        distribution: [
          { label: 'Xuất sắc (9.0 – 10đ)', short: '9.0 – 10', count: 0, pct: 0, color: 'bg-amber-400' },
          { label: 'Giỏi (8.0 – 8.99đ)', short: '8.0 – 8.99', count: 0, pct: 0, color: 'bg-cyan-400' },
          { label: 'Khá (6.5 – 7.99đ)', short: '6.5 – 7.99', count: 0, pct: 0, color: 'bg-emerald-400' },
          { label: 'Trung bình (5.0 – 6.49đ)', short: '5.0 – 6.49', count: 0, pct: 0, color: 'bg-sky-400' },
          { label: 'Chưa đạt (< 5.0đ)', short: '< 5.0', count: 0, pct: 0, color: 'bg-rose-400' },
        ],
        byClass: [] as {
          className: string;
          count: number;
          avg: number;
          max: number;
          min: number;
          passRate: number;
          goodRate: number;
          violations: number;
        }[],
        byExam: [] as {
          examId: string;
          examTitle: string;
          count: number;
          avg: number;
          max: number;
          min: number;
          passRate: number;
          goodRate: number;
          p1Avg: number;
          p2Avg: number;
          p3Avg: number;
          p4Avg: number;
          violations: number;
        }[],
      };
    }

    const scores = filteredEntries.map((e) => e.totalScore).sort((a, b) => a - b);
    const sum = scores.reduce((acc, s) => acc + s, 0);
    const avgScore = Math.round((sum / n) * 100) / 100;
    const medianScore = computeQuartile(scores, 0.5);
    const q1 = computeQuartile(scores, 0.25);
    const q3 = computeQuartile(scores, 0.75);
    const iqr = Math.round((q3 - q1) * 100) / 100;
    const variance = scores.reduce((acc, s) => acc + (s - avgScore) ** 2, 0) / n;
    const stdDev = Math.round(Math.sqrt(variance) * 100) / 100;
    const maxScore = scores[n - 1];
    const minScore = scores[0];

    const avgDurationSec = Math.round(
      filteredEntries.reduce((acc, e) => acc + (e.durationSeconds || 0), 0) / n
    );

    const passCount = filteredEntries.filter((e) => e.totalScore >= 5.0).length;
    const goodCount = filteredEntries.filter((e) => e.totalScore >= 8.0).length;
    const violationStudentCount = filteredEntries.filter(
      (e) => (e.violationCount || 0) > 0
    ).length;
    const totalViolations = filteredEntries.reduce(
      (acc, e) => acc + (e.violationCount || 0),
      0
    );

    const p1Avg =
      Math.round(
        (filteredEntries.reduce((acc, e) => acc + (e.part1Score || 0), 0) / n) * 100
      ) / 100;
    const p2Avg =
      Math.round(
        (filteredEntries.reduce((acc, e) => acc + (e.part2Score || 0), 0) / n) * 100
      ) / 100;
    const p3Avg =
      Math.round(
        (filteredEntries.reduce((acc, e) => acc + (e.part3Score || 0), 0) / n) * 100
      ) / 100;
    const p4Avg =
      Math.round(
        (filteredEntries.reduce((acc, e) => acc + (e.part4Score || 0), 0) / n) * 100
      ) / 100;

    // 10-band score histogram (0-1, 1-2, ..., 9-10)
    const binCounts = new Array<number>(10).fill(0);
    scores.forEach((sc) => {
      const clamped = Math.max(0, Math.min(10, sc));
      const idx = clamped >= 10 ? 9 : Math.floor(clamped);
      binCounts[idx]++;
    });
    const scoreBins = binCounts.map((count, idx) => ({
      label: idx === 9 ? '9–10' : `${idx}–${idx + 1}`,
      count,
      pct: Math.round((count / n) * 1000) / 10,
    }));

    const cXuatSac = filteredEntries.filter((e) => e.totalScore >= 9.0).length;
    const cGioi = filteredEntries.filter(
      (e) => e.totalScore >= 8.0 && e.totalScore < 9.0
    ).length;
    const cKha = filteredEntries.filter(
      (e) => e.totalScore >= 6.5 && e.totalScore < 8.0
    ).length;
    const cTB = filteredEntries.filter(
      (e) => e.totalScore >= 5.0 && e.totalScore < 6.5
    ).length;
    const cYeu = filteredEntries.filter((e) => e.totalScore < 5.0).length;

    const distribution = [
      {
        label: 'Xuất sắc (9.0 – 10đ)',
        short: '9.0 – 10',
        count: cXuatSac,
        pct: Math.round((cXuatSac / n) * 1000) / 10,
        color: 'bg-amber-400',
      },
      {
        label: 'Giỏi (8.0 – 8.99đ)',
        short: '8.0 – 8.99',
        count: cGioi,
        pct: Math.round((cGioi / n) * 1000) / 10,
        color: 'bg-cyan-400',
      },
      {
        label: 'Khá (6.5 – 7.99đ)',
        short: '6.5 – 7.99',
        count: cKha,
        pct: Math.round((cKha / n) * 1000) / 10,
        color: 'bg-emerald-400',
      },
      {
        label: 'Trung bình (5.0 – 6.49đ)',
        short: '5.0 – 6.49',
        count: cTB,
        pct: Math.round((cTB / n) * 1000) / 10,
        color: 'bg-sky-400',
      },
      {
        label: 'Chưa đạt (< 5.0đ)',
        short: '< 5.0',
        count: cYeu,
        pct: Math.round((cYeu / n) * 1000) / 10,
        color: 'bg-rose-400',
      },
    ];

    const classGroups = new Map<string, LeaderboardEntry[]>();
    filteredEntries.forEach((e) => {
      const cls = (e.className || 'Khác').trim();
      if (!classGroups.has(cls)) classGroups.set(cls, []);
      classGroups.get(cls)!.push(e);
    });

    const byClass = Array.from(classGroups.entries())
      .map(([cls, list]) => {
        const cn = list.length;
        const cSum = list.reduce((acc, item) => acc + item.totalScore, 0);
        const cMax = Math.max(...list.map((i) => i.totalScore));
        const cMin = Math.min(...list.map((i) => i.totalScore));
        const cPass = list.filter((i) => i.totalScore >= 5.0).length;
        const cGood = list.filter((i) => i.totalScore >= 8.0).length;
        const cViol = list.reduce((acc, i) => acc + (i.violationCount || 0), 0);
        return {
          className: cls,
          count: cn,
          avg: Math.round((cSum / cn) * 100) / 100,
          max: cMax,
          min: cMin,
          passRate: Math.round((cPass / cn) * 1000) / 10,
          goodRate: Math.round((cGood / cn) * 1000) / 10,
          violations: cViol,
        };
      })
      .sort((a, b) => b.avg - a.avg);

    const examGroups = new Map<string, { title: string; list: LeaderboardEntry[] }>();
    filteredEntries.forEach((e) => {
      const key = e.examId || e.examTitle;
      const existing = examGroups.get(key);
      if (existing) {
        existing.list.push(e);
      } else {
        examGroups.set(key, { title: e.examTitle || e.examId, list: [e] });
      }
    });

    const byExam = Array.from(examGroups.entries())
      .map(([exId, group]) => {
        const list = group.list;
        const en = list.length;
        const eSum = list.reduce((acc, item) => acc + item.totalScore, 0);
        const eMax = Math.max(...list.map((i) => i.totalScore));
        const eMin = Math.min(...list.map((i) => i.totalScore));
        const ePass = list.filter((i) => i.totalScore >= 5.0).length;
        const eGood = list.filter((i) => i.totalScore >= 8.0).length;
        const eViol = list.reduce((acc, i) => acc + (i.violationCount || 0), 0);
        return {
          examId: exId,
          examTitle: group.title,
          count: en,
          avg: Math.round((eSum / en) * 100) / 100,
          max: eMax,
          min: eMin,
          passRate: Math.round((ePass / en) * 1000) / 10,
          goodRate: Math.round((eGood / en) * 1000) / 10,
          p1Avg: Math.round((list.reduce((a, i) => a + (i.part1Score || 0), 0) / en) * 100) / 100,
          p2Avg: Math.round((list.reduce((a, i) => a + (i.part2Score || 0), 0) / en) * 100) / 100,
          p3Avg: Math.round((list.reduce((a, i) => a + (i.part3Score || 0), 0) / en) * 100) / 100,
          p4Avg: Math.round((list.reduce((a, i) => a + (i.part4Score || 0), 0) / en) * 100) / 100,
          violations: eViol,
        };
      })
      .sort((a, b) => b.count - a.count);

    return {
      count: n,
      avgScore,
      medianScore,
      stdDev,
      q1,
      q3,
      iqr,
      maxScore,
      minScore,
      avgDurationSec,
      passCount,
      passRate: Math.round((passCount / n) * 1000) / 10,
      goodCount,
      goodRate: Math.round((goodCount / n) * 1000) / 10,
      violationStudentCount,
      totalViolations,
      partAvg: { p1: p1Avg, p2: p2Avg, p3: p3Avg, p4: p4Avg },
      scoreBins,
      distribution,
      byClass,
      byExam,
    };
  }, [filteredEntries]);

  if (!isOpen) return null;

  const top3 = filteredEntries.slice(0, 3);

  const handleFetchFromGoogleDrive = async () => {
    const clean = driveUrlInput.trim();
    if (onChangeWebAppUrl) {
      onChangeWebAppUrl(clean);
    }
    setIsFetchingDrive(true);
    setDriveStatus(null);
    const result = await fetchExamResultsFromGoogleDrive(clean);
    setIsFetchingDrive(false);

    if (result.ok && result.entries) {
      if (onMergeEntriesFromSheet) {
        onMergeEntriesFromSheet(result.entries);
      }
      setDriveStatus({
        type: 'success',
        text: result.message,
      });
    } else {
      setDriveStatus({
        type: 'error',
        text: result.message,
      });
    }
  };

  const handleImportDriveFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = parseResultsFromCsvOrJsonText(text);
      if (parsed.length === 0) {
        setDriveStatus({
          type: 'error',
          text: `Không tìm thấy dữ liệu điểm hợp lệ trong tệp "${file.name}". Hãy chọn tệp .CSV hoặc .JSON tải từ Google Drive.`,
        });
      } else {
        if (onMergeEntriesFromSheet) {
          onMergeEntriesFromSheet(parsed);
        }
        setDriveStatus({
          type: 'success',
          text: `Đã đọc thành công ${parsed.length} kết quả học sinh từ tệp Google Drive "${file.name}"!`,
        });
      }
    } catch {
      setDriveStatus({
        type: 'error',
        text: 'Không thể đọc tệp đã chọn. Vui lòng kiểm tra lại định dạng .CSV hoặc .JSON.',
      });
    } finally {
      e.target.value = '';
    }
  };

  const handleExportStatsCsv = () => {
    const headers = [
      'STT',
      'Thời gian nộp bài',
      'Họ và tên học sinh',
      'Lớp',
      'Đề thi',
      'Điểm Phần I',
      'Điểm Phần II',
      'Điểm Phần III',
      'Điểm Phần IV',
      'Tổng điểm',
      'Thời gian làm bài',
      'Xếp loại',
      'Số giây',
      'Mã bài làm',
      'Số lần vi phạm',
      'Chi tiết vi phạm',
    ];
    const rows = displayedEntries.map((item, idx) => [
      idx + 1,
      `"${formatSubmittedAtVi(item.submittedAt).replace(/"/g, '""')}"`,
      `"${(item.studentName || '').replace(/"/g, '""')}"`,
      `"${(item.className || '').replace(/"/g, '""')}"`,
      `"${(item.examTitle || '').replace(/"/g, '""')}"`,
      item.part1Score,
      item.part2Score,
      item.part3Score,
      item.part4Score,
      item.totalScore,
      `"${formatDurationVi(item.durationSeconds)}"`,
      `"${item.rank}"`,
      item.durationSeconds,
      `"${item.id}"`,
      item.violationCount || 0,
      `"${(item.violationDetails || 'Không vi phạm').replace(/"/g, '""')}"`,
    ]);

    const csvContent =
      '\uFEFF' + [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Thong_Ke_Ket_Qua_Toan_10_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCreateEntry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;

    const p1 = Math.min(3, Math.max(0, parseFloat(newPart1) || 0));
    const p2 = Math.min(4, Math.max(0, parseFloat(newPart2) || 0));
    const p3 = Math.min(3, Math.max(0, parseFloat(newPart3) || 0));
    const p4 = Math.min(4, Math.max(0, parseFloat(newPart4) || 0));
    const total = Math.min(10, Math.round((p1 + p2 + p3 + p4) * 100) / 100);
    const mins = Math.max(1, Math.min(180, parseInt(newMinutes, 10) || 60));

    let rank: LeaderboardEntry['rank'] = 'Cần cố gắng';
    if (total >= 9.0) rank = 'Xuất sắc';
    else if (total >= 8.0) rank = 'Giỏi';
    else if (total >= 6.5) rank = 'Khá';
    else if (total >= 5.0) rank = 'Trung bình';

    const examObj = allExams.find((ex) => ex.id === newExamId);

    onAddManualEntry({
      studentName: newName.trim(),
      className: newClass.trim() || '10A1',
      examId: newExamId,
      examTitle: examObj ? examObj.title : 'đề ôn gk1 06',
      totalScore: total,
      part1Score: p1,
      part2Score: p2,
      part3Score: p3,
      part4Score: p4,
      durationSeconds: mins * 60,
      rank,
      isCurrentUser: true,
    });

    setNewName('');
    setShowAddForm(false);
  };

  const getRankBadgeStyle = (rank: LeaderboardEntry['rank']) => {
    switch (rank) {
      case 'Xuất sắc':
        return 'bg-amber-500/20 text-amber-300 border-amber-400/40';
      case 'Giỏi':
        return 'bg-cyan-500/20 text-cyan-300 border-cyan-400/40';
      case 'Khá':
        return 'bg-emerald-500/20 text-emerald-300 border-emerald-400/40';
      case 'Trung bình':
        return 'bg-sky-500/20 text-sky-300 border-sky-400/40';
      default:
        return 'bg-rose-500/20 text-rose-300 border-rose-400/40';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-2 sm:p-5 overflow-y-auto">
      <div className="bg-[#071126] border border-sky-800/80 rounded-2xl max-w-6xl w-full max-h-[92vh] max-h-[92dvh] flex flex-col shadow-2xl overflow-hidden animate-fadeIn">
        {/* Top Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 sm:py-4 bg-gradient-to-r from-[#091534] via-[#0c1d47] to-[#091534] border-b border-sky-800/70 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-emerald-400 via-cyan-400 to-blue-500 flex items-center justify-center text-[#040817] shadow-lg shrink-0">
              <BarChart3 className="w-6 h-6 stroke-[2.2]" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-base sm:text-xl font-extrabold text-white tracking-tight truncate">
                  {readOnly
                    ? 'Bảng Xếp Hạng Vinh Danh (Chỉ Xem)'
                    : 'Thống Kê Kết Quả Làm Bài & Bảng Xếp Hạng'}
                </h2>
                {!readOnly && (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-400/40">
                    <Radio className="w-3 h-3 animate-pulse text-emerald-400" />
                    <span>
                      Trực tiếp mỗi 5s{lastSyncedAt ? ` · ${lastSyncedAt}` : ''}
                    </span>
                  </span>
                )}
              </div>
              <p className="text-xs text-sky-300 mt-0.5 truncate">
                {readOnly
                  ? 'Giao diện Học sinh chỉ xem bảng xếp hạng — không thể chỉnh sửa hoặc xoá dữ liệu'
                  : 'Tự động thu bài học sinh tức thì từ link Vercel & Google Sheet — Thống kê phổ điểm, tứ phân vị, theo lớp và từng đề'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {!readOnly && onOpenGoogleSheetSync && (
              <button
                type="button"
                onClick={onOpenGoogleSheetSync}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 border border-emerald-500/40 text-xs font-bold transition-colors"
                title="Cấu hình Mã.gs tự động lưu bài làm của học sinh lên Google Drive / Google Sheet"
              >
                <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
                <span>Cấu hình Google Drive / Sheet</span>
              </button>
            )}

            {!readOnly && (
              <button
                type="button"
                onClick={() => setShowAddForm((prev) => !prev)}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-300 border border-cyan-500/30 text-xs font-bold transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span>Nhập điểm thủ công</span>
              </button>
            )}

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl bg-[#0b1739] hover:bg-sky-900 text-sky-300 hover:text-white border border-sky-800 transition-colors"
              title="Đóng cửa sổ"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* 2 Tab Chuyển Nhanh (Chỉ hiển thị ở chế độ Giáo viên) */}
        {!readOnly && (
          <div className="grid grid-cols-2 gap-2 px-4 sm:px-6 py-2.5 bg-[#060e22] border-b border-sky-900/80 shrink-0">
            <button
              type="button"
              onClick={() => setActiveTab('stats')}
              className={`min-h-[40px] py-2 px-3 rounded-xl text-xs sm:text-sm font-extrabold border transition-all flex items-center justify-center gap-2 ${
                activeTab === 'stats'
                  ? 'bg-gradient-to-r from-emerald-400 to-cyan-400 text-[#040817] border-emerald-300 shadow-md'
                  : 'bg-[#0b1739] text-emerald-300 border-sky-800 hover:border-emerald-400/50'
              }`}
            >
              <BarChart3 className="w-4 h-4 shrink-0" />
              <span>1. Thống Kê Kết Quả (Google Drive)</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('leaderboard')}
              className={`min-h-[40px] py-2 px-3 rounded-xl text-xs sm:text-sm font-extrabold border transition-all flex items-center justify-center gap-2 ${
                activeTab === 'leaderboard'
                  ? 'bg-gradient-to-r from-amber-400 to-orange-400 text-[#040817] border-amber-300 shadow-md'
                  : 'bg-[#0b1739] text-amber-300 border-sky-800 hover:border-amber-400/50'
              }`}
            >
              <Trophy className="w-4 h-4 shrink-0" />
              <span>2. Bảng Xếp Hạng ({filteredEntries.length})</span>
            </button>
          </div>
        )}

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto ios-scroll p-3.5 sm:p-6 space-y-5">
          {/* Manual Add Entry Form */}
          {!readOnly && showAddForm && (
            <form
              onSubmit={handleCreateEntry}
              className="p-4 sm:p-5 rounded-2xl bg-[#0b1739] border border-cyan-500/40 space-y-4 shadow-lg"
            >
              <div className="flex items-center justify-between border-b border-sky-900/80 pb-3">
                <div className="flex items-center gap-2 text-cyan-300 font-bold text-sm">
                  <UserCheck className="w-4 h-4" />
                  <span>Thêm Kết Quả Làm Bài Của Học Sinh</span>
                </div>
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="text-xs text-sky-400 hover:text-white"
                >
                  Đóng biểu mẫu
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-sky-300 mb-1">
                    Họ và tên học sinh *
                  </label>
                  <input
                    type="text"
                    required
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="VD: Nguyễn Văn An"
                    className="w-full px-3 py-2 rounded-xl bg-[#071126] border border-sky-800 text-white text-xs focus:outline-none focus:border-cyan-400"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-sky-300 mb-1">
                    Lớp
                  </label>
                  <input
                    type="text"
                    value={newClass}
                    onChange={(e) => setNewClass(e.target.value)}
                    placeholder="VD: 10A1"
                    className="w-full px-3 py-2 rounded-xl bg-[#071126] border border-sky-800 text-white text-xs focus:outline-none focus:border-cyan-400"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-sky-300 mb-1">
                    Đề thi
                  </label>
                  <select
                    value={newExamId}
                    onChange={(e) => setNewExamId(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-[#071126] border border-sky-800 text-white text-xs focus:outline-none focus:border-cyan-400"
                  >
                    {allExams.map((ex) => (
                      <option key={ex.id} value={ex.id} className="bg-[#071126]">
                        {ex.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-sky-300 mb-1">
                    Điểm Phần I (Tối đa 3.0)
                  </label>
                  <input
                    type="number"
                    step="0.25"
                    min="0"
                    max="3"
                    value={newPart1}
                    onChange={(e) => setNewPart1(e.target.value)}
                    className="w-full px-3 py-1.5 rounded-xl bg-[#071126] border border-sky-800 text-white text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-sky-300 mb-1">
                    Điểm Phần II (Tối đa 4.0)
                  </label>
                  <input
                    type="number"
                    step="0.05"
                    min="0"
                    max="4"
                    value={newPart2}
                    onChange={(e) => setNewPart2(e.target.value)}
                    className="w-full px-3 py-1.5 rounded-xl bg-[#071126] border border-sky-800 text-white text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-sky-300 mb-1">
                    Điểm Phần III (Tối đa 2.0)
                  </label>
                  <input
                    type="number"
                    step="0.25"
                    min="0"
                    max="3"
                    value={newPart3}
                    onChange={(e) => setNewPart3(e.target.value)}
                    className="w-full px-3 py-1.5 rounded-xl bg-[#071126] border border-sky-800 text-white text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-sky-300 mb-1">
                    Điểm Phần IV (Tối đa 3.0)
                  </label>
                  <input
                    type="number"
                    step="0.25"
                    min="0"
                    max="4"
                    value={newPart4}
                    onChange={(e) => setNewPart4(e.target.value)}
                    className="w-full px-3 py-1.5 rounded-xl bg-[#071126] border border-sky-800 text-white text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-sky-300 mb-1">
                    Thời gian làm (phút)
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="180"
                    value={newMinutes}
                    onChange={(e) => setNewMinutes(e.target.value)}
                    className="w-full px-3 py-1.5 rounded-xl bg-[#071126] border border-sky-800 text-white text-xs font-mono"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="px-4 py-2 rounded-xl bg-[#071126] text-sky-300 text-xs font-semibold border border-sky-800"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-[#040817] text-xs font-bold transition-colors shadow-md"
                >
                  Lưu Kết Quả
                </button>
              </div>
            </form>
          )}

          {/* Khung Tạo Link Vercel Gửi Học Sinh Làm Bài & Tự Động Thu Bài Tức Thì */}
          <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-[#0c1d47] via-[#091635] to-[#071126] border border-cyan-400/50 space-y-3 shadow-lg">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Share2 className="w-4 h-4 text-cyan-400 shrink-0" />
                <span className="text-xs sm:text-sm font-extrabold text-cyan-300 uppercase tracking-wide">
                  Gửi Link Vercel Cho Học Sinh — Trả Kết Quả Tức Thì Về Máy Thầy/Cô
                </span>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <button
                  type="button"
                  onClick={() => {
                    const currentOrigin =
                      typeof window !== 'undefined' ? window.location.origin : DEFAULT_VERCEL_APP_URL;
                    setShareBaseOrigin((prev) =>
                      prev === DEFAULT_VERCEL_APP_URL ? currentOrigin : DEFAULT_VERCEL_APP_URL
                    );
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-[#071126] hover:bg-sky-900 text-sky-200 border border-sky-700 text-[11px] font-bold transition-colors"
                  title="Chuyển đổi tên miền link gửi học sinh giữa Vercel và đường dẫn hiện tại"
                >
                  <span>
                    {shareBaseOrigin === DEFAULT_VERCEL_APP_URL
                      ? 'Đang dùng link Vercel'
                      : 'Chuyển sang link Vercel'}
                  </span>
                </button>

                <button
                  type="button"
                  disabled={isSyncingServer}
                  onClick={async () => {
                    setIsSyncingServer(true);
                    let latestCount = entries.length;
                    if (onSyncLiveNow) {
                      await onSyncLiveNow();
                    } else {
                      const serverEntries = await fetchResultsFromServer();
                      if (onMergeEntriesFromSheet && serverEntries.length > 0) {
                        onMergeEntriesFromSheet(serverEntries);
                        latestCount = Math.max(latestCount, serverEntries.length);
                      }
                      const cleanSheet = (driveUrlInput || webAppUrl || DEFAULT_GOOGLE_SHEET_WEBAPP_URL).trim();
                      if (cleanSheet) {
                        const driveRes = await fetchExamResultsFromGoogleDrive(cleanSheet);
                        if (driveRes.ok && driveRes.entries && onMergeEntriesFromSheet) {
                          onMergeEntriesFromSheet(driveRes.entries);
                          latestCount = Math.max(latestCount, driveRes.entries.length);
                        }
                      }
                    }
                    setIsSyncingServer(false);
                    setDriveStatus({
                      type: 'success',
                      text: `Đã cập nhật trực tiếp toàn bộ bài học sinh vừa nộp về App (${latestCount} bài làm)!`,
                    });
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-200 border border-emerald-400/50 text-xs font-bold transition-colors"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isSyncingServer ? 'animate-spin' : ''}`} />
                  <span>Cập nhật tức thì</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center">
              <div className="sm:col-span-4">
                <select
                  value={shareExamId}
                  onChange={(e) => setShareExamId(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl bg-[#050c1d] border border-sky-700/80 text-white text-xs sm:text-sm font-bold focus:outline-none focus:border-cyan-400"
                  title="Chọn đề thi muốn gửi link cho học sinh"
                >
                  <option value="" className="bg-[#071126]">
                    Trang chủ (Học sinh tự chọn đề)
                  </option>
                  <optgroup label="Đề ôn Kiểm tra & Tự tạo" className="bg-[#071126]">
                    {allExams.map((ex) => (
                      <option key={ex.id} value={ex.id} className="bg-[#071126]">
                        Giao đề: {ex.title}
                      </option>
                    ))}
                  </optgroup>
                  {allLessonPracticeExams.length > 0 && (
                    <optgroup label="Đề ôn theo Bài 1 – Bài 27" className="bg-[#071126]">
                      {allLessonPracticeExams.map((ex) => (
                        <option key={ex.id} value={ex.id} className="bg-[#071126]">
                          {ex.title}
                        </option>
                      ))}
                    </optgroup>
                  )}
                </select>
              </div>

              <div className="sm:col-span-5">
                <input
                  type="text"
                  readOnly
                  value={buildStudentShareLink(
                    shareExamId,
                    driveUrlInput || webAppUrl,
                    shareBaseOrigin
                  )}
                  className="w-full px-3 py-2.5 rounded-xl bg-[#050c1d] border border-sky-800 text-sky-200 text-xs font-mono select-all focus:outline-none"
                />
              </div>

              <div className="sm:col-span-3">
                <button
                  type="button"
                  onClick={() => {
                    const link = buildStudentShareLink(
                      shareExamId,
                      driveUrlInput || webAppUrl,
                      shareBaseOrigin
                    );
                    void copyTextSafe(link);
                    setCopiedShareLink(true);
                    setTimeout(() => setCopiedShareLink(false), 2500);
                  }}
                  className="w-full min-h-[42px] px-3.5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-[#040817] font-extrabold text-xs sm:text-sm flex items-center justify-center gap-1.5 shadow-md transition-all active:scale-95"
                >
                  {copiedShareLink ? (
                    <>
                      <Check className="w-4 h-4 stroke-[2.5]" />
                      <span>Đã sao chép Link!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Copy Link Gửi HS</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="text-[11px] text-sky-200/90 leading-relaxed">
              Gửi link ngắn gọn trên qua Zalo / Messenger / Nhóm lớp. Khi học sinh làm bài trên điện thoại hoặc máy tính và bấm <strong>"Nộp Bài Thi"</strong>, hệ thống <strong>tự động gửi điểm chi tiết 4 phần, thời gian làm bài và nhật ký giám sát về Google Sheet & hiện thông báo tức thì trên máy thầy/cô sau vài giây</strong> (tự động lưu hàng đợi nếu máy học sinh mất mạng tạm thời).
            </div>
          </div>

          {/* Khung Lấy Kết Quả Từ Google Drive (Hiển thị trên đầu mục Thống Kê) */}
          <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-[#071f24] via-[#091933] to-[#08132b] border border-emerald-500/40 space-y-3.5 shadow-lg">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <FolderOpen className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="text-xs sm:text-sm font-extrabold text-emerald-300 uppercase tracking-wide">
                  Nguồn Dữ Liệu Kết Quả Làm Bài Từ Google Drive
                </span>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".csv,.json,text/csv,application/json"
                  onChange={handleImportDriveFile}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0b1739] hover:bg-sky-900 text-cyan-300 border border-cyan-500/40 text-xs font-bold transition-colors"
                  title="Chọn tệp bảng điểm .CSV hoặc .JSON tải về từ Google Drive"
                >
                  <Upload className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Nhập file .CSV / .JSON từ Drive</span>
                </button>

                {filteredEntries.length > 0 && (
                  <button
                    type="button"
                    onClick={handleExportStatsCsv}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 border border-amber-400/40 text-xs font-bold transition-colors"
                  >
                    <Download className="w-3.5 h-3.5 text-amber-400" />
                    <span>Xuất báo cáo (.CSV)</span>
                  </button>
                )}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5">
              <input
                type="url"
                value={driveUrlInput}
                onChange={(e) => setDriveUrlInput(e.target.value)}
                placeholder="Dán link bảng tính Google Drive (docs.google.com/spreadsheets/d/...) hoặc link Web App (/exec)..."
                className="flex-1 px-3.5 py-2.5 rounded-xl bg-[#050c1d] border border-sky-700/80 text-white text-xs sm:text-sm font-mono focus:outline-none focus:border-emerald-400"
              />
              <button
                type="button"
                disabled={isFetchingDrive}
                onClick={handleFetchFromGoogleDrive}
                className="min-h-[42px] px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-400 to-teal-400 hover:from-emerald-300 hover:to-teal-300 disabled:opacity-60 text-[#04120e] font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all shadow-md shrink-0"
              >
                {isFetchingDrive ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <DownloadCloud className="w-4 h-4" />
                )}
                <span>Lấy Kết Quả Từ Google Drive</span>
              </button>
            </div>

            <div className="text-[11px] text-sky-200/90 leading-relaxed">
              Hỗ trợ lấy trực tiếp từ <strong>link bảng tính Google Sheet lưu trên Google Drive</strong> (bật chia sẻ <em>"Bất kỳ ai có đường liên kết đều có thể xem"</em>), <strong>URL Web App Google Apps Script</strong>, hoặc <strong>tệp .CSV / .JSON</strong> xuất từ Google Drive.
            </div>

            {driveStatus && (
              <div
                className={`p-3 rounded-xl border flex items-start gap-2 text-xs font-semibold ${
                  driveStatus.type === 'success'
                    ? 'bg-emerald-950/60 border-emerald-500/50 text-emerald-200'
                    : driveStatus.type === 'error'
                    ? 'bg-rose-950/60 border-rose-500/50 text-rose-200'
                    : 'bg-sky-950/60 border-sky-500/50 text-sky-200'
                }`}
              >
                {driveStatus.type === 'success' ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                )}
                <span>{driveStatus.text}</span>
              </div>
            )}
          </div>

          {/* Thanh Lọc Theo Đề Thi, Lớp và Tìm Kiếm Học Sinh */}
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3 bg-[#0b1739] p-3.5 rounded-2xl border border-sky-800/70">
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-sky-300 mr-1">
                <Filter className="w-4 h-4 text-cyan-400" />
                <span>Đề thi:</span>
              </div>
              <select
                value={examFilter}
                onChange={(e) => setExamFilter(e.target.value)}
                className="px-3 py-1.5 rounded-xl bg-[#071126] border border-sky-800 text-xs font-bold text-white focus:outline-none focus:border-cyan-400"
              >
                <option value="all">Tất cả đề thi ({entries.length})</option>
                {distinctExamsInEntries.map((ex) => (
                  <option key={ex.id} value={ex.id}>
                    {ex.title}
                  </option>
                ))}
              </select>

              <div className="flex items-center gap-1.5 text-xs font-bold text-sky-300 ml-1">
                <span>Lớp:</span>
              </div>
              <select
                value={classFilter}
                onChange={(e) => setClassFilter(e.target.value)}
                className="px-3 py-1.5 rounded-xl bg-[#071126] border border-sky-800 text-xs font-bold text-white focus:outline-none focus:border-cyan-400"
              >
                <option value="all">Tất cả các lớp ({distinctClasses.length})</option>
                {distinctClasses.map((cls) => (
                  <option key={cls} value={cls}>
                    Lớp {cls}
                  </option>
                ))}
              </select>
            </div>

            <div className="relative min-w-[220px]">
              <Search className="w-4 h-4 text-sky-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm tên học sinh, lớp, đề thi..."
                className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-[#071126] border border-sky-800 text-xs text-white placeholder-sky-400/70 focus:outline-none focus:border-cyan-400"
              />
            </div>
          </div>

          {activeTab === 'stats' ? (
            <div className="space-y-5 animate-fadeIn">
              {/* 6 Thẻ Chỉ Số Thống Kê Trọng Tâm (KPI Cards) */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                <div className="p-3.5 rounded-2xl bg-[#0b1739] border border-sky-800/70 space-y-1">
                  <div className="flex items-center justify-between text-xs text-sky-300 font-semibold">
                    <span>Tổng bài làm</span>
                    <Users className="w-4 h-4 text-sky-400" />
                  </div>
                  <div className="text-xl sm:text-2xl font-black font-mono text-white tabular-nums">
                    {statsSummary.count}
                  </div>
                  <div className="text-[11px] text-sky-400">
                    {distinctClasses.length} lớp tham gia
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-[#0b1739] border border-cyan-500/40 space-y-1">
                  <div className="flex items-center justify-between text-xs text-cyan-200 font-semibold">
                    <InlineKatexText content="Điểm TB ($\bar{x}$)" />
                    <TrendingUp className="w-4 h-4 text-cyan-400" />
                  </div>
                  <div className="text-xl sm:text-2xl font-black font-mono text-cyan-300 tabular-nums">
                    {statsSummary.avgScore.toFixed(2)}
                  </div>
                  <div className="text-[11px] text-cyan-200/80">
                    <InlineKatexText content={`Trung vị $M_e$: ${statsSummary.medianScore.toFixed(2)}đ`} />
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-[#0b1739] border border-amber-500/40 space-y-1">
                  <div className="flex items-center justify-between text-xs text-amber-200 font-semibold">
                    <span>Cao / Thấp nhất</span>
                    <Trophy className="w-4 h-4 text-amber-400" />
                  </div>
                  <div className="text-xl sm:text-2xl font-black font-mono text-amber-300 tabular-nums">
                    {statsSummary.maxScore.toFixed(2)}
                    <span className="text-xs text-sky-400 font-normal">
                      {' '}
                      / {statsSummary.minScore.toFixed(2)}
                    </span>
                  </div>
                  <div className="text-[11px] text-amber-200/80">
                    Thang điểm 10.0
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-[#0b1739] border border-emerald-500/40 space-y-1">
                  <div className="flex items-center justify-between text-xs text-emerald-200 font-semibold">
                    <span>Tỉ lệ Đạt (≥ 5đ)</span>
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div className="text-xl sm:text-2xl font-black font-mono text-emerald-300 tabular-nums">
                    {statsSummary.passRate}%
                  </div>
                  <div className="text-[11px] text-emerald-200/80">
                    {statsSummary.passCount}/{statsSummary.count} học sinh
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-[#0b1739] border border-indigo-500/40 space-y-1">
                  <div className="flex items-center justify-between text-xs text-indigo-200 font-semibold">
                    <span>Giỏi – XS (≥ 8đ)</span>
                    <Award className="w-4 h-4 text-indigo-400" />
                  </div>
                  <div className="text-xl sm:text-2xl font-black font-mono text-indigo-300 tabular-nums">
                    {statsSummary.goodRate}%
                  </div>
                  <div className="text-[11px] text-indigo-200/80">
                    {statsSummary.goodCount}/{statsSummary.count} học sinh
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-[#0b1739] border border-rose-500/40 space-y-1">
                  <div className="flex items-center justify-between text-xs text-rose-200 font-semibold">
                    <span>Giám sát thi</span>
                    <ShieldAlert className="w-4 h-4 text-rose-400" />
                  </div>
                  <div className="text-xl sm:text-2xl font-black font-mono text-rose-300 tabular-nums">
                    {statsSummary.violationStudentCount}{' '}
                    <span className="text-xs font-sans font-normal text-rose-200/80">HS</span>
                  </div>
                  <div className="text-[11px] text-rose-200/80">
                    Tổng {statsSummary.totalViolations} lượt cảnh báo
                  </div>
                </div>
              </div>

              {/* Thanh Chỉ Số Thống Kê Toán Học Chi Tiết (Tứ phân vị Q1, Me, Q3, Khoảng tứ phân vị & Độ lệch chuẩn s) */}
              {statsSummary.count > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 p-3.5 rounded-2xl bg-[#091532] border border-sky-800/70">
                  <div className="p-2.5 rounded-xl bg-[#071126] border border-sky-900/70 text-center">
                    <div className="text-[11px] text-sky-300 font-semibold">
                      <InlineKatexText content="Tứ phân vị $Q_1$" />
                    </div>
                    <div className="text-base font-black font-mono text-white mt-0.5">
                      {statsSummary.q1.toFixed(2)}
                    </div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#071126] border border-cyan-500/30 text-center">
                    <div className="text-[11px] text-cyan-300 font-semibold">
                      <InlineKatexText content="Trung vị $M_e (Q_2)$" />
                    </div>
                    <div className="text-base font-black font-mono text-cyan-300 mt-0.5">
                      {statsSummary.medianScore.toFixed(2)}
                    </div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#071126] border border-sky-900/70 text-center">
                    <div className="text-[11px] text-sky-300 font-semibold">
                      <InlineKatexText content="Tứ phân vị $Q_3$" />
                    </div>
                    <div className="text-base font-black font-mono text-white mt-0.5">
                      {statsSummary.q3.toFixed(2)}
                    </div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#071126] border border-sky-900/70 text-center">
                    <div className="text-[11px] text-amber-300 font-semibold">
                      <InlineKatexText content="Khoảng $\Delta_Q = Q_3 - Q_1$" />
                    </div>
                    <div className="text-base font-black font-mono text-amber-300 mt-0.5">
                      {statsSummary.iqr.toFixed(2)}
                    </div>
                  </div>
                  <div className="col-span-2 sm:col-span-1 p-2.5 rounded-xl bg-[#071126] border border-indigo-500/30 text-center">
                    <div className="text-[11px] text-indigo-300 font-semibold">
                      <InlineKatexText content="Độ lệch chuẩn $s$" />
                    </div>
                    <div className="text-base font-black font-mono text-indigo-300 mt-0.5">
                      {statsSummary.stdDev.toFixed(2)}
                    </div>
                  </div>
                </div>
              )}

              {/* Phổ Điểm & Điểm Trung Bình Theo 4 Phần Cấu Trúc Đề */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                {/* Biểu đồ phổ điểm theo xếp loại */}
                <div className="lg:col-span-7 p-4 sm:p-5 rounded-2xl bg-[#0b1739] border border-sky-800/80 space-y-3.5 shadow-md">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div className="flex items-center gap-2 text-xs sm:text-sm font-extrabold text-cyan-300 uppercase tracking-wide">
                      <BarChart3 className="w-4 h-4 text-cyan-400" />
                      <span>Phổ Điểm & Tỉ Lệ Xếp Loại Học Lực</span>
                    </div>
                    <span className="text-xs text-sky-300 font-mono">
                      Thời gian làm TB: {formatDuration(statsSummary.avgDurationSec)}
                    </span>
                  </div>

                  <div className="space-y-3">
                    {statsSummary.distribution.map((bucket, idx) => (
                      <div key={idx} className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-bold text-white">{bucket.label}</span>
                          <span className="font-mono font-bold text-sky-200">
                            {bucket.count} HS ({bucket.pct}%)
                          </span>
                        </div>
                        <div className="w-full h-3 rounded-full bg-[#060d20] border border-sky-900/70 overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-300 ${bucket.color}`}
                            style={{ width: `${Math.max(bucket.count > 0 ? 4 : 0, bucket.pct)}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Thống kê Điểm Trung Bình theo từng Phần thi */}
                <div className="lg:col-span-5 p-4 sm:p-5 rounded-2xl bg-[#0b1739] border border-sky-800/80 space-y-3.5 shadow-md">
                  <div className="flex items-center gap-2 text-xs sm:text-sm font-extrabold text-amber-300 uppercase tracking-wide">
                    <Layers className="w-4 h-4 text-amber-400" />
                    <span>Điểm Trung Bình Theo 4 Phần Thi</span>
                  </div>

                  <div className="space-y-3">
                    {[
                      {
                        name: 'Phần I: Trắc nghiệm 4 lựa chọn',
                        avg: statsSummary.partAvg.p1,
                        max: 3.0,
                        bar: 'bg-cyan-400',
                      },
                      {
                        name: 'Phần II: Trắc nghiệm Đúng / Sai',
                        avg: statsSummary.partAvg.p2,
                        max: 2.0,
                        bar: 'bg-emerald-400',
                      },
                      {
                        name: 'Phần III: Trả lời ngắn',
                        avg: statsSummary.partAvg.p3,
                        max: 2.0,
                        bar: 'bg-amber-400',
                      },
                      {
                        name: 'Phần IV: Tự luận sắp xếp bước giải',
                        avg: statsSummary.partAvg.p4,
                        max: 3.0,
                        bar: 'bg-indigo-400',
                      },
                    ].map((part, pIdx) => {
                      const pct = Math.min(100, Math.round((part.avg / part.max) * 100));
                      return (
                        <div
                          key={pIdx}
                          className="p-2.5 rounded-xl bg-[#071126] border border-sky-900/80 space-y-1.5"
                        >
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-bold text-sky-100">{part.name}</span>
                            <span className="font-mono font-extrabold text-amber-300">
                              {part.avg.toFixed(2)} / {part.max.toFixed(1)}đ ({pct}%)
                            </span>
                          </div>
                          <div className="w-full h-2.5 rounded-full bg-[#040917] overflow-hidden">
                            <div
                              className={`h-full rounded-full ${part.bar}`}
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Biểu Đồ Phổ Điểm Chi Tiết 10 Mốc Điểm (0–1, 1–2, ..., 9–10) */}
              {statsSummary.count > 0 && (
                <div className="p-4 sm:p-5 rounded-2xl bg-[#0b1739] border border-sky-800/80 space-y-3 shadow-md">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div className="flex items-center gap-2 text-xs sm:text-sm font-extrabold text-emerald-300 uppercase tracking-wide">
                      <BarChart3 className="w-4 h-4 text-emerald-400" />
                      <span>Biểu Đồ Phổ Điểm Chi Tiết Theo Từng Mốc Điểm (0 – 10)</span>
                    </div>
                    <span className="text-[11px] text-sky-300">
                      Đơn vị: số lượng học sinh ở từng khoảng điểm
                    </span>
                  </div>

                  {(() => {
                    const maxBinCount = Math.max(
                      1,
                      ...statsSummary.scoreBins.map((b) => b.count)
                    );
                    return (
                      <div className="grid grid-cols-10 gap-1.5 sm:gap-2.5 items-end h-36 pt-5">
                        {statsSummary.scoreBins.map((bin, idx) => {
                          const heightPct =
                            bin.count > 0
                              ? Math.max(12, Math.round((bin.count / maxBinCount) * 100))
                              : 3;
                          const barColor =
                            idx >= 9
                              ? 'bg-amber-400'
                              : idx >= 8
                              ? 'bg-cyan-400'
                              : idx >= 6
                              ? 'bg-emerald-400'
                              : idx >= 5
                              ? 'bg-sky-400'
                              : 'bg-rose-400/80';
                          return (
                            <div
                              key={bin.label}
                              className="flex flex-col items-center justify-end h-full gap-1"
                              title={`Khoảng ${bin.label} điểm: ${bin.count} học sinh (${bin.pct}%)`}
                            >
                              <span className="text-[10px] sm:text-xs font-mono font-bold text-white">
                                {bin.count > 0 ? bin.count : ''}
                              </span>
                              <div className="w-full flex-1 flex items-end justify-center bg-[#060d20] rounded-t-lg border border-sky-900/60 overflow-hidden">
                                <div
                                  className={`w-full rounded-t-md transition-all duration-300 ${barColor}`}
                                  style={{ height: `${heightPct}%` }}
                                />
                              </div>
                              <span className="text-[10px] sm:text-[11px] font-mono font-bold text-sky-300 whitespace-nowrap">
                                {bin.label}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    );
                  })()}
                </div>
              )}

              {/* Bảng Thống Kê Chi Tiết Theo Từng Đề Thi */}
              {statsSummary.byExam.length > 0 && (
                <div className="rounded-2xl border border-sky-800/80 bg-[#0b1739] overflow-hidden shadow-md">
                  <div className="px-4 py-3 bg-[#09132e] border-b border-sky-800/80 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs sm:text-sm font-extrabold text-amber-300 uppercase tracking-wide">
                      <BookOpen className="w-4 h-4 text-amber-400" />
                      <span>
                        Bảng Thống Kê Chi Tiết Theo Từng Đề Thi ({statsSummary.byExam.length} đề)
                      </span>
                    </div>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs sm:text-sm">
                      <thead>
                        <tr className="bg-[#071126] border-b border-sky-900 text-[11px] font-bold uppercase text-sky-300">
                          <th className="py-2.5 px-4">Đề thi</th>
                          <th className="py-2.5 px-3 text-center">Số lượt</th>
                          <th className="py-2.5 px-3 text-center">Điểm TB</th>
                          <th className="py-2.5 px-3 text-center hidden md:table-cell">
                            TB 4 Phần (I / II / III / IV)
                          </th>
                          <th className="py-2.5 px-3 text-center">Cao / Thấp</th>
                          <th className="py-2.5 px-3 text-center">Đạt ≥ 5đ</th>
                          <th className="py-2.5 px-3 text-center">Giỏi–XS ≥ 8đ</th>
                          <th className="py-2.5 px-3 text-center">Vi phạm</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-sky-900/60">
                        {statsSummary.byExam.map((exRow) => (
                          <tr key={exRow.examId} className="hover:bg-sky-900/30">
                            <td className="py-2.5 px-4 font-extrabold text-cyan-200">
                              {exRow.examTitle.toLowerCase().startsWith('đề')
                                ? exRow.examTitle
                                : `Đề ${exRow.examTitle}`}
                            </td>
                            <td className="py-2.5 px-3 text-center font-mono font-bold text-white">
                              {exRow.count}
                            </td>
                            <td className="py-2.5 px-3 text-center font-mono font-black text-cyan-300">
                              {exRow.avg.toFixed(2)}
                            </td>
                            <td className="py-2.5 px-3 text-center hidden md:table-cell font-mono text-xs text-sky-200">
                              {exRow.p1Avg.toFixed(2)} / {exRow.p2Avg.toFixed(2)} /{' '}
                              {exRow.p3Avg.toFixed(2)} / {exRow.p4Avg.toFixed(2)}
                            </td>
                            <td className="py-2.5 px-3 text-center font-mono text-xs">
                              <span className="font-bold text-amber-300">
                                {exRow.max.toFixed(2)}
                              </span>
                              <span className="text-sky-400"> / {exRow.min.toFixed(2)}</span>
                            </td>
                            <td className="py-2.5 px-3 text-center font-mono font-bold text-emerald-300">
                              {exRow.passRate}%
                            </td>
                            <td className="py-2.5 px-3 text-center font-mono font-bold text-indigo-300">
                              {exRow.goodRate}%
                            </td>
                            <td className="py-2.5 px-3 text-center font-mono font-bold">
                              <span
                                className={
                                  exRow.violations > 0 ? 'text-rose-300' : 'text-emerald-300'
                                }
                              >
                                {exRow.violations}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Bảng Thống Kê Tổng Hợp Theo Từng Lớp */}
              {statsSummary.byClass.length > 0 && (
                <div className="rounded-2xl border border-sky-800/80 bg-[#0b1739] overflow-hidden shadow-md">
                  <div className="px-4 py-3 bg-[#09132e] border-b border-sky-800/80 flex items-center justify-between">
                    <span className="text-xs sm:text-sm font-extrabold text-cyan-300 uppercase tracking-wide">
                      Bảng Thống Kê So Sánh Giữa Các Lớp ({statsSummary.byClass.length} lớp)
                    </span>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs sm:text-sm">
                      <thead>
                        <tr className="bg-[#071126] border-b border-sky-900 text-[11px] font-bold uppercase text-sky-300">
                          <th className="py-2.5 px-4">Lớp</th>
                          <th className="py-2.5 px-3 text-center">Số bài làm</th>
                          <th className="py-2.5 px-3 text-center">Điểm TB</th>
                          <th className="py-2.5 px-3 text-center">Cao nhất</th>
                          <th className="py-2.5 px-3 text-center">Thấp nhất</th>
                          <th className="py-2.5 px-3 text-center">Tỉ lệ Đạt (≥ 5đ)</th>
                          <th className="py-2.5 px-3 text-center">Tỉ lệ Giỏi – XS (≥ 8đ)</th>
                          <th className="py-2.5 px-3 text-center">Vi phạm</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-sky-900/60">
                        {statsSummary.byClass.map((clsRow) => (
                          <tr key={clsRow.className} className="hover:bg-sky-900/30">
                            <td className="py-2.5 px-4 font-extrabold text-white">
                              Lớp {clsRow.className}
                            </td>
                            <td className="py-2.5 px-3 text-center font-mono text-sky-200">
                              {clsRow.count}
                            </td>
                            <td className="py-2.5 px-3 text-center font-mono font-black text-cyan-300">
                              {clsRow.avg.toFixed(2)}
                            </td>
                            <td className="py-2.5 px-3 text-center font-mono font-bold text-amber-300">
                              {clsRow.max.toFixed(2)}
                            </td>
                            <td className="py-2.5 px-3 text-center font-mono text-sky-300">
                              {clsRow.min.toFixed(2)}
                            </td>
                            <td className="py-2.5 px-3 text-center font-mono font-bold text-emerald-300">
                              {clsRow.passRate}%
                            </td>
                            <td className="py-2.5 px-3 text-center font-mono font-bold text-indigo-300">
                              {clsRow.goodRate}%
                            </td>
                            <td className="py-2.5 px-3 text-center font-mono font-bold">
                              <span
                                className={
                                  clsRow.violations > 0 ? 'text-rose-300' : 'text-emerald-300'
                                }
                              >
                                {clsRow.violations}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* Tab 2: Top 3 Podium Cards */
            top3.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 animate-fadeIn">
                {top3.map((item, idx) => {
                  const isFirst = idx === 0;
                  const isSecond = idx === 1;
                  const cardStyle = isFirst
                    ? 'bg-gradient-to-b from-amber-500/20 via-[#0d1c42] to-[#09132e] border-amber-400/60 shadow-lg shadow-amber-500/10'
                    : isSecond
                    ? 'bg-gradient-to-b from-slate-300/15 via-[#0b1838] to-[#08122b] border-slate-400/50'
                    : 'bg-gradient-to-b from-orange-400/15 via-[#0b1838] to-[#08122b] border-orange-400/50';

                  const badgeColor = isFirst
                    ? 'bg-amber-400 text-[#040817]'
                    : isSecond
                    ? 'bg-slate-200 text-[#040817]'
                    : 'bg-orange-400 text-[#040817]';

                  const medalLabel = isFirst
                    ? 'Hạng Nhất (Quán Quân)'
                    : isSecond
                    ? 'Hạng Nhì (Á Quân)'
                    : 'Hạng Ba';

                  return (
                    <div
                      key={item.id}
                      className={`relative rounded-2xl border p-4 sm:p-5 flex flex-col justify-between transition-transform ${cardStyle}`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-extrabold uppercase tracking-wider shadow-sm ${badgeColor}`}
                        >
                          <Medal className="w-3.5 h-3.5" />
                          #{idx + 1} · {medalLabel}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-lg bg-[#071126]/80 border border-sky-800 text-sky-300 text-xs font-bold">
                          Lớp {item.className}
                        </span>
                      </div>

                      <div className="my-4">
                        <div className="text-base sm:text-lg font-extrabold text-white truncate">
                          {item.studentName}
                        </div>
                        <div className="text-xs text-sky-300 mt-0.5 truncate">
                          Đề thi:{' '}
                          <span className="font-semibold text-cyan-300">{item.examTitle}</span>
                        </div>
                      </div>

                      <div className="flex items-end justify-between pt-3 border-t border-sky-800/60">
                        <div>
                          <div className="text-[11px] text-sky-300 uppercase font-semibold">
                            Tổng điểm
                          </div>
                          <div className="text-2xl sm:text-3xl font-black font-mono text-white tabular-nums">
                            {item.totalScore.toFixed(2)}
                            <span className="text-xs font-sans font-normal text-sky-300">/10</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="inline-flex items-center gap-1 text-xs text-sky-300 font-mono">
                            <Clock className="w-3.5 h-3.5 text-cyan-400" />
                            <span>{formatDuration(item.durationSeconds)}</span>
                          </div>
                          <div className="text-[11px] text-amber-300 font-semibold mt-0.5">
                            P1: {item.part1Score} · P2: {item.part2Score} · P3: {item.part3Score} ·
                            P4: {item.part4Score}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )
          )}

          {/* Bảng Chi Tiết Kết Quả Làm Bài Của Học Sinh */}
          <div className="rounded-2xl border border-sky-800/70 bg-[#0b1739] overflow-hidden shadow-lg">
            <div className="px-4 py-3 bg-[#09132e] border-b border-sky-800/80 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs sm:text-sm font-extrabold text-white uppercase tracking-wide">
                Danh Sách Chi Tiết Kết Quả Làm Bài Của Học Sinh ({displayedEntries.length})
              </span>
              <div className="flex items-center gap-2">
                <ArrowUpDown className="w-3.5 h-3.5 text-cyan-400" />
                <select
                  value={sortMode}
                  onChange={(e) => setSortMode(e.target.value as typeof sortMode)}
                  className="px-2.5 py-1 rounded-lg bg-[#071126] border border-sky-800 text-xs font-bold text-sky-200 focus:outline-none focus:border-cyan-400"
                >
                  <option value="score_desc">Điểm cao → thấp</option>
                  <option value="newest">Mới nộp gần nhất</option>
                  <option value="score_asc">Điểm thấp → cao</option>
                  <option value="duration_asc">Thời gian nhanh nhất</option>
                  {!readOnly && <option value="violations_desc">Vi phạm nhiều nhất</option>}
                </select>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#071126] border-b border-sky-800/80 text-[11px] font-bold uppercase tracking-wider text-sky-300">
                    <th className="py-3.5 px-3 text-center w-14">Hạng</th>
                    <th className="py-3.5 px-4">Họ và Tên · Giờ Nộp</th>
                    <th className="py-3.5 px-3 text-center">Lớp</th>
                    <th className="py-3.5 px-3">Đề Thi</th>
                    <th className="py-3.5 px-3 text-center hidden md:table-cell">
                      Điểm Từng Phần (I / II / III / IV)
                    </th>
                    <th className="py-3.5 px-4 text-center">Tổng Điểm</th>
                    <th className="py-3.5 px-3 text-center">Thời Gian</th>
                    {!readOnly && <th className="py-3.5 px-3 text-center">Giám Sát Thi</th>}
                    <th className="py-3.5 px-3 text-center hidden sm:table-cell">Xếp Loại</th>
                    {!readOnly && <th className="py-3.5 px-3 text-center w-16">Thao tác</th>}
                  </tr>
                </thead>
                <tbody className="divide-y divide-sky-900/60 text-xs sm:text-sm">
                  {displayedEntries.length === 0 ? (
                    <tr>
                      <td colSpan={readOnly ? 8 : 10} className="py-10 px-4 text-center text-sky-300">
                        {readOnly
                          ? 'Chưa có kết quả nào trên Bảng Xếp Hạng.'
                          : 'Chưa có dữ liệu kết quả làm bài. Hãy gửi link Vercel phía trên cho học sinh làm bài hoặc bấm "Cập nhật tức thì" để tải dữ liệu từ Google Sheet.'}
                      </td>
                    </tr>
                  ) : (
                    displayedEntries.map((entry, index) => {
                      const rankNum = index + 1;
                      const vCount = entry.violationCount || 0;
                      const isExpanded = !readOnly && expandedEntryId === entry.id;
                      return (
                        <React.Fragment key={entry.id}>
                          <tr
                            onClick={() => {
                              if (readOnly) return;
                              setExpandedEntryId((prev) => (prev === entry.id ? null : entry.id));
                            }}
                            className={`${readOnly ? '' : 'cursor-pointer '}transition-colors hover:bg-sky-900/30 ${
                              entry.isCurrentUser ? 'bg-cyan-500/10' : ''
                            } ${isExpanded ? 'bg-sky-900/40' : ''}`}
                          >
                            <td className="py-3 px-3 text-center font-mono font-black">
                              {rankNum === 1 && sortMode === 'score_desc' ? (
                                <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-amber-400 text-[#040817] text-xs font-black shadow-sm">
                                  1
                                </span>
                              ) : rankNum === 2 && sortMode === 'score_desc' ? (
                                <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-slate-200 text-[#040817] text-xs font-black">
                                  2
                                </span>
                              ) : rankNum === 3 && sortMode === 'score_desc' ? (
                                <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-orange-400 text-[#040817] text-xs font-black">
                                  3
                                </span>
                              ) : (
                                <span className="text-sky-300 font-bold">#{rankNum}</span>
                              )}
                            </td>

                            <td className="py-3 px-4 font-bold text-white">
                              <div className="flex items-center gap-2">
                                <span>{entry.studentName}</span>
                                {entry.isCurrentUser && (
                                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-400/40">
                                    Bạn
                                  </span>
                                )}
                              </div>
                              <div className="text-[11px] font-normal text-sky-400 font-mono mt-0.5">
                                Nộp lúc: {formatSubmittedAtVi(entry.submittedAt)}
                              </div>
                            </td>

                            <td className="py-3 px-3 text-center">
                              <span className="px-2.5 py-1 rounded-lg bg-[#071126] border border-sky-800/80 text-sky-200 text-xs font-semibold">
                                {entry.className}
                              </span>
                            </td>

                            <td className="py-3 px-3 text-cyan-300 font-semibold text-xs">
                              {entry.examTitle.toLowerCase().startsWith('đề')
                                ? entry.examTitle
                                : `Đề ${entry.examTitle}`}
                            </td>

                            <td className="py-3 px-3 text-center hidden md:table-cell font-mono text-xs text-sky-200">
                              <span className="px-1.5 py-0.5 rounded bg-[#071126] border border-sky-900">
                                {entry.part1Score}
                              </span>{' '}
                              /{' '}
                              <span className="px-1.5 py-0.5 rounded bg-[#071126] border border-sky-900">
                                {entry.part2Score}
                              </span>{' '}
                              /{' '}
                              <span className="px-1.5 py-0.5 rounded bg-[#071126] border border-sky-900">
                                {entry.part3Score}
                              </span>{' '}
                              /{' '}
                              <span className="px-1.5 py-0.5 rounded bg-[#071126] border border-sky-900">
                                {entry.part4Score}
                              </span>
                            </td>

                            <td className="py-3 px-4 text-center font-mono font-black text-base text-amber-300 tabular-nums">
                              {entry.totalScore.toFixed(2)}
                            </td>

                            <td className="py-3 px-3 text-center font-mono text-xs text-sky-300">
                              {formatDuration(entry.durationSeconds)}
                            </td>

                            {!readOnly && (
                              <td className="py-3 px-3 text-center">
                                {vCount > 0 ? (
                                  <span
                                    className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-rose-500/20 text-rose-300 border border-rose-500/40"
                                    title={entry.violationDetails || `Vi phạm ${vCount} lần`}
                                  >
                                    <ShieldAlert className="w-3 h-3 text-rose-400" />
                                    <span>Vi phạm ({vCount})</span>
                                  </span>
                                ) : (
                                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                                    <ShieldCheck className="w-3 h-3 text-emerald-400" />
                                    <span>0 lỗi</span>
                                  </span>
                                )}
                              </td>
                            )}

                            <td className="py-3 px-3 text-center hidden sm:table-cell">
                              <span
                                className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${getRankBadgeStyle(
                                  entry.rank
                                )}`}
                              >
                                {entry.rank}
                              </span>
                            </td>

                            {!readOnly && (
                              <td className="py-3 px-3 text-center">
                                <div className="flex items-center justify-center gap-1">
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setExpandedEntryId((prev) =>
                                        prev === entry.id ? null : entry.id
                                      );
                                    }}
                                    className="p-1.5 rounded-lg text-cyan-300 hover:bg-cyan-500/15 transition-colors"
                                    title="Xem chi tiết bài làm"
                                  >
                                    {isExpanded ? (
                                      <ChevronUp className="w-4 h-4" />
                                    ) : (
                                      <ChevronDown className="w-4 h-4" />
                                    )}
                                  </button>
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      onDeleteEntry(entry.id);
                                    }}
                                    className="p-1.5 rounded-lg text-sky-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                                    title="Xóa kết quả này"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </div>
                              </td>
                            )}
                          </tr>

                          {isExpanded && (
                            <tr className="bg-[#060f24]">
                              <td colSpan={10} className="p-3.5 sm:p-4 border-t border-sky-900/70">
                                <div className="grid grid-cols-1 md:grid-cols-12 gap-3 text-xs">
                                  <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-2">
                                    <div className="p-2.5 rounded-xl bg-[#0b1739] border border-sky-800/70">
                                      <div className="text-[11px] text-sky-300">Phần I (TN 4 chọn)</div>
                                      <div className="font-mono font-black text-cyan-300 text-sm mt-0.5">
                                        {entry.part1Score}đ
                                      </div>
                                    </div>
                                    <div className="p-2.5 rounded-xl bg-[#0b1739] border border-sky-800/70">
                                      <div className="text-[11px] text-sky-300">Phần II (Đúng/Sai)</div>
                                      <div className="font-mono font-black text-emerald-300 text-sm mt-0.5">
                                        {entry.part2Score}đ
                                      </div>
                                    </div>
                                    <div className="p-2.5 rounded-xl bg-[#0b1739] border border-sky-800/70">
                                      <div className="text-[11px] text-sky-300">Phần III (Trả lời ngắn)</div>
                                      <div className="font-mono font-black text-amber-300 text-sm mt-0.5">
                                        {entry.part3Score}đ
                                      </div>
                                    </div>
                                    <div className="p-2.5 rounded-xl bg-[#0b1739] border border-sky-800/70">
                                      <div className="text-[11px] text-sky-300">Phần IV (Tự luận)</div>
                                      <div className="font-mono font-black text-indigo-300 text-sm mt-0.5">
                                        {entry.part4Score}đ
                                      </div>
                                    </div>
                                  </div>

                                  <div className="md:col-span-5 p-2.5 rounded-xl bg-[#0b1739] border border-sky-800/70 space-y-1">
                                    <div className="flex items-center justify-between text-[11px] text-sky-300">
                                      <span>Mã bài làm: <strong className="font-mono text-white">{entry.id}</strong></span>
                                      <span>Xếp loại: <strong className="text-amber-300">{entry.rank}</strong></span>
                                    </div>
                                    <div className="text-[11px] text-sky-200 leading-relaxed">
                                      <strong className={vCount > 0 ? 'text-rose-300' : 'text-emerald-300'}>
                                        Nhật ký giám sát:
                                      </strong>{' '}
                                      {entry.violationDetails || 'Không vi phạm'}
                                    </div>
                                  </div>
                                </div>
                              </td>
                            </tr>
                          )}
                        </React.Fragment>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-5 py-3.5 bg-[#09132e] border-t border-sky-800/70 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="text-xs text-sky-300">
            {readOnly
              ? 'Chế độ Học sinh: Chỉ xem Bảng Xếp Hạng — dữ liệu được bảo vệ bởi tài khoản Giáo viên.'
              : 'Dữ liệu kết quả làm bài được đồng bộ từ Google Drive / Google Sheet và lưu trữ ngoại tuyến trên thiết bị.'}
          </div>

          <div className="flex items-center gap-2 ml-auto">
            {!readOnly &&
              entries.length > 0 &&
              (!confirmReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0b1739] hover:bg-rose-950/60 text-sky-300 hover:text-rose-300 border border-sky-800 text-xs font-semibold transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Xoá toàn bộ danh sách</span>
                </button>
              ) : (
                <div className="flex items-center gap-2 bg-rose-950/60 border border-rose-500/40 px-3 py-1 rounded-xl">
                  <span className="text-xs text-rose-200 font-semibold">Xác nhận xoá tất cả?</span>
                  <button
                    type="button"
                    onClick={() => {
                      onResetDefault();
                      setConfirmReset(false);
                    }}
                    className="px-2.5 py-1 rounded-lg bg-rose-500 text-white text-xs font-bold"
                  >
                    Đồng ý
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="px-2 py-1 text-xs text-sky-300"
                  >
                    Hủy
                  </button>
                </div>
              ))}

            <button
              type="button"
              onClick={onClose}
              className="px-4 py-1.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-[#040817] font-bold text-xs transition-colors"
            >
              Đóng
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
