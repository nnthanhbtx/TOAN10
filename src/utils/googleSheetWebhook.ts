import { LeaderboardEntry } from '../types/exam';
import { getTeacherAuthHeaders } from './teacherAuth';

export const GOOGLE_SHEET_URL_STORAGE_KEY = 'math10_google_sheet_webapp_url_v1';
export const GOOGLE_SHEET_AUTO_SYNC_STORAGE_KEY = 'math10_google_sheet_auto_sync_v1';
export const PENDING_SHEET_QUEUE_STORAGE_KEY = 'math10_pending_sheet_submissions_v1';

/**
 * URL Web App Google Apps Script mặc định gắn sẵn với bảng tính "ÔN TẬP TOÁN 10" của giáo viên
 * (có thể ghi đè qua biến môi trường VITE_GOOGLE_SHEET_URL trên Vercel hoặc trong mục Cấu hình Google Sheet).
 * Nhờ gắn sẵn mặc định, mọi học sinh mở link https://ontaptoan10.vercel.app sẽ TỰ ĐỘNG gửi kết quả tức thì
 * về đúng Google Sheet và máy giáo viên mà không cần cấu hình thủ công trên từng thiết bị.
 */
export const DEFAULT_GOOGLE_SHEET_WEBAPP_URL =
  ((typeof import.meta !== 'undefined' &&
    (import.meta as unknown as { env?: Record<string, string | undefined> }).env
      ?.VITE_GOOGLE_SHEET_URL) ||
    '').trim() ||
  'https://script.google.com/macros/s/AKfycbyE7fi4QWv2C6fCh1j8R7QaA5BTG8a-f_eo3W1sXCn2VQ9DRj1oFUMHRqq0ZNwW-DDiig/exec';

export const DEFAULT_VERCEL_APP_URL = 'https://ontaptoan10.vercel.app';

// Tự động phát hiện xem ứng dụng đang chạy tĩnh trên Vercel (không có Express /api/*) hay chạy kèm server.ts
let serverApiState: 'unknown' | 'available' | 'unavailable' = 'unknown';

export const formatDurationVi = (seconds: number): string => {
  const safeSec = Math.max(1, Math.floor(seconds || 0));
  const mins = Math.floor(safeSec / 60);
  const secs = safeSec % 60;
  return `${mins}p ${secs < 10 ? '0' : ''}${secs}s`;
};

/**
 * Phân tích thời gian nộp bài từ chuỗi ISO hoặc định dạng ngày giờ tiếng Việt (HH:mm:ss dd/MM/yyyy hoặc dd/MM/yyyy HH:mm:ss)
 */
export function parseSubmittedAtMs(raw: string | undefined): number {
  if (!raw) return 0;
  const s = String(raw).trim();
  if (!s) return 0;

  // 1. Format "HH:mm:ss dd/MM/yyyy" hoặc "HH:mm:ss, dd/MM/yyyy" (toLocaleString('vi-VN'))
  const timeFirst = s.match(/^(\d{1,2}):(\d{2})(?::(\d{2}))?[,\s]+(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (timeFirst) {
    const [, hh, mm, ss = '0', dd, mo, yyyy] = timeFirst;
    const d = new Date(
      Number(yyyy),
      Number(mo) - 1,
      Number(dd),
      Number(hh),
      Number(mm),
      Number(ss)
    );
    if (!Number.isNaN(d.getTime())) return d.getTime();
  }

  // 2. Format "dd/MM/yyyy HH:mm:ss" (Utilities.formatDate trên Apps Script)
  const dateFirst = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})[,\s]+(\d{1,2}):(\d{2})(?::(\d{2}))?$/);
  if (dateFirst) {
    const [, dd, mo, yyyy, hh, mm, ss = '0'] = dateFirst;
    const d = new Date(
      Number(yyyy),
      Number(mo) - 1,
      Number(dd),
      Number(hh),
      Number(mm),
      Number(ss)
    );
    if (!Number.isNaN(d.getTime())) return d.getTime();
  }

  // 3. ISO / JS Date chuẩn
  const parsed = Date.parse(s);
  return Number.isNaN(parsed) ? 0 : parsed;
}

export function formatSubmittedAtVi(raw: string | undefined): string {
  const ms = parseSubmittedAtMs(raw);
  if (ms > 0) {
    const d = new Date(ms);
    const hh = String(d.getHours()).padStart(2, '0');
    const mm = String(d.getMinutes()).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    const mo = String(d.getMonth() + 1).padStart(2, '0');
    const yyyy = d.getFullYear();
    return `${hh}:${mm} · ${dd}/${mo}/${yyyy}`;
  }
  return raw ? String(raw).trim() : '—';
}

function normalizeExamIdAndTitle(
  rawExamId: string | undefined,
  rawExamTitle: string | undefined
): { examId: string; examTitle: string } {
  const cleanedTitle = String(rawExamTitle || '')
    .replace(/^Đề\s+(?=đề\b)/i, '')
    .trim();
  const strippedSimple = cleanedTitle.replace(/^Đề\s+/i, '').trim();

  // Nhận diện đề ôn CK1 (01..05)
  const ck1Match =
    String(rawExamId || '').match(/de-ck1-(\d{1,2})/i) ||
    cleanedTitle.match(/ck1\s*0?(\d{1,2})/i);
  if (ck1Match) {
    const num = ck1Match[1].padStart(2, '0');
    return {
      examId: `de-ck1-${num}`,
      examTitle: `đề ôn ck1 ${num}`,
    };
  }

  // Nhận diện đề ôn GK1 (00..06) hoặc số ngắn "00".."06"
  const gk1Match =
    String(rawExamId || '').match(/^de-so-0?(\d{1,2})$/i) ||
    cleanedTitle.match(/gk1\s*0?(\d{1,2})/i) ||
    strippedSimple.match(/^0?(\d{1,2})$/);
  if (gk1Match) {
    const num = gk1Match[1].padStart(2, '0');
    const knownGk1 = ['00', '01', '02', '03', '04', '05', '06'];
    if (knownGk1.includes(num)) {
      return {
        examId: `de-so-${num}`,
        examTitle: `đề ôn gk1 ${num}`,
      };
    }
  }

  // Nhận diện đề ôn theo Bài (Bài 1 -> Bài 27)
  const baiMatch =
    String(rawExamId || '').match(/^de-on-bai-(\d+)-(\d+)$/i) ||
    cleanedTitle.match(/bài\s*(\d+).*?đề\s*(\d+)/i);
  if (baiMatch) {
    return {
      examId: `de-on-bai-${baiMatch[1]}-${baiMatch[2]}`,
      examTitle: cleanedTitle || `Đề ôn Bài ${baiMatch[1]} - Đề ${baiMatch[2]}`,
    };
  }

  const fallbackTitle = cleanedTitle || 'đề ôn gk1 06';
  const rawIdClean = String(rawExamId || '').trim();
  const validRawId =
    rawIdClean && !rawIdClean.startsWith('de-so-đề') && !rawIdClean.includes(' ')
      ? rawIdClean
      : `exam-${fallbackTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || '06'}`;

  return {
    examId: validRawId,
    examTitle: fallbackTitle,
  };
}

/**
 * Mã nguồn Google Apps Script (Mã.gs) chuẩn để dán trực tiếp vào trình biên tập Apps Script của Google Sheet
 */
export const GOOGLE_APPS_SCRIPT_CODE = `/**
 * MÃ KẾT NỐI ỨNG DỤNG KHẢO THÍ TOÁN 10 VỚI GOOGLE SHEET
 * Hướng dẫn: Xoá dòng "function myFunction() {}" mặc định, dán toàn bộ mã này vào tệp Mã.gs
 * Sau đó nhấn Lưu (Ctrl + S) -> Triển khai -> Tùy chọn triển khai mới -> Ứng dụng web (Quyền truy cập: Bất kỳ ai)
 */

const SHEET_NAME = 'KetQuaThiToan10';

function getOrCreateSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME) || ss.getSheets()[0];

  // Nếu trang tính chưa có dòng tiêu đề thì tự động khởi tạo tiêu đề chuẩn
  if (sheet.getLastRow() === 0) {
    const headers = [
      'STT',
      'Thời gian nộp bài',
      'Họ và tên học sinh',
      'Lớp',
      'Đề thi',
      'Điểm Phần I (3.0đ)',
      'Điểm Phần II (2.0đ)',
      'Điểm Phần III (2.0đ)',
      'Điểm Phần IV (3.0đ)',
      'Tổng điểm (10đ)',
      'Thời gian làm bài',
      'Xếp loại',
      'Số giây',
      'Mã bài làm',
      'Số lần vi phạm',
      'Chi tiết vi phạm'
    ];
    sheet.appendRow(headers);

    const headerRange = sheet.getRange(1, 1, 1, headers.length);
    headerRange.setFontWeight('bold');
    headerRange.setBackground('#0b1739');
    headerRange.setFontColor('#ffffff');
    headerRange.setHorizontalAlignment('center');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

// Nhận dữ liệu điểm thi từ App gửi lên (POST)
function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.tryLock(10000);

  try {
    const sheet = getOrCreateSheet();
    const rawData = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    const payload = JSON.parse(rawData);
    const action = payload.action || 'append_score';

    // 1. Kiểm tra kết nối và khởi tạo bảng
    if (action === 'test_connection') {
      return jsonResponse({
        status: 'success',
        message: 'Đã kết nối thành công với Google Sheet: ' + SpreadsheetApp.getActiveSpreadsheet().getName(),
        sheetName: sheet.getName(),
        totalRows: Math.max(0, sheet.getLastRow() - 1)
      });
    }

    // 2. Ghi thêm 1 kết quả vừa nộp bài (chống trùng lặp theo Mã bài làm)
    if (action === 'append_score' && payload.entry) {
      const item = payload.entry;
      const entryId = String(item.id || ('id-' + new Date().getTime())).trim();
      const lastRow = sheet.getLastRow();

      if (lastRow > 1 && entryId) {
        const idValues = sheet.getRange(2, 14, lastRow - 1, 1).getValues();
        for (let i = 0; i < idValues.length; i++) {
          if (String(idValues[i][0] || '').trim() === entryId) {
            return jsonResponse({
              status: 'success',
              message: 'Kết quả của học sinh ' + item.studentName + ' đã được lưu trên Google Sheet.'
            });
          }
        }
      }

      const nextIndex = Math.max(1, lastRow);
      const submittedTime = item.submittedAtFormatted || Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'dd/MM/yyyy HH:mm:ss');

      sheet.appendRow([
        nextIndex,
        submittedTime,
        item.studentName || 'Học sinh Lớp 10',
        item.className || '10A1',
        /^đề\\b/i.test(String(item.examTitle || '').trim()) ? String(item.examTitle).trim() : 'Đề ' + (item.examTitle || '03'),
        Number(item.part1Score || 0),
        Number(item.part2Score || 0),
        Number(item.part3Score || 0),
        Number(item.part4Score || 0),
        Number(item.totalScore || 0),
        item.durationFormatted || '',
        item.rank || '',
        Number(item.durationSeconds || 0),
        entryId,
        Number(item.violationCount || 0),
        item.violationDetails || 'Không vi phạm'
      ]);

      return jsonResponse({
        status: 'success',
        message: 'Đã lưu kết quả của học sinh ' + item.studentName + ' vào Google Sheet.'
      });
    }

    // 3. Đồng bộ hàng loạt từ Bảng xếp hạng (tránh trùng lặp theo Mã bài làm)
    if (action === 'sync_all' && Array.isArray(payload.entries)) {
      const lastRow = sheet.getLastRow();
      const existingIds = new Set();

      if (lastRow > 1) {
        const idValues = sheet.getRange(2, 14, lastRow - 1, 1).getValues();
        for (let i = 0; i < idValues.length; i++) {
          if (idValues[i][0]) existingIds.add(String(idValues[i][0]).trim());
        }
      }

      let addedCount = 0;
      payload.entries.forEach(function(item) {
        const entryId = String(item.id || '');
        if (!entryId || !existingIds.has(entryId)) {
          const nextIndex = Math.max(1, sheet.getLastRow());
          const submittedTime = item.submittedAtFormatted || Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'dd/MM/yyyy HH:mm:ss');
          sheet.appendRow([
            nextIndex,
            submittedTime,
            item.studentName || 'Học sinh Lớp 10',
            item.className || '10A1',
            /^đề\\b/i.test(String(item.examTitle || '').trim()) ? String(item.examTitle).trim() : 'Đề ' + (item.examTitle || '03'),
            Number(item.part1Score || 0),
            Number(item.part2Score || 0),
            Number(item.part3Score || 0),
            Number(item.part4Score || 0),
            Number(item.totalScore || 0),
            item.durationFormatted || '',
            item.rank || '',
            Number(item.durationSeconds || 0),
            entryId || ('id-' + new Date().getTime()),
            Number(item.violationCount || 0),
            item.violationDetails || 'Không vi phạm'
          ]);
          if (entryId) existingIds.add(entryId);
          addedCount++;
        }
      });

      return jsonResponse({
        status: 'success',
        addedCount: addedCount,
        message: 'Đã đồng bộ thêm ' + addedCount + ' kết quả mới lên Google Sheet.'
      });
    }

    return jsonResponse({ status: 'error', message: 'Yêu cầu không hợp lệ.' });
  } catch (err) {
    return jsonResponse({ status: 'error', message: String(err) });
  } finally {
    lock.releaseLock();
  }
}

// Tải danh sách điểm từ Google Sheet về App (GET)
function doGet(e) {
  try {
    const sheet = getOrCreateSheet();
    const lastRow = sheet.getLastRow();
    if (lastRow <= 1) {
      return jsonResponse({ status: 'success', entries: [] });
    }

    const numCols = Math.max(14, Math.min(16, sheet.getLastColumn()));
    const data = sheet.getRange(2, 1, lastRow - 1, numCols).getValues();
    const entries = data.map(function(row, idx) {
      const rawExamTitle = String(row[4] || '06').trim();
      const shortNum = rawExamTitle.replace(/^Đề\\s*/i, '').trim();
      const examId = /^\\d{1,2}$/.test(shortNum) ? ('de-so-' + shortNum.padStart(2, '0')) : rawExamTitle;
      return {
        id: String(row[13] || ('sheet-row-' + (idx + 2))),
        submittedAt: String(row[1] || new Date().toISOString()),
        studentName: String(row[2] || 'Học sinh'),
        className: String(row[3] || '10A1'),
        examId: examId,
        examTitle: rawExamTitle || 'đề ôn gk1 06',
        part1Score: Number(row[5] || 0),
        part2Score: Number(row[6] || 0),
        part3Score: Number(row[7] || 0),
        part4Score: Number(row[8] || 0),
        totalScore: Number(row[9] || 0),
        durationSeconds: Number(row[12] || 1200),
        rank: String(row[11] || 'Khá'),
        violationCount: Number(row[14] || 0),
        violationDetails: String(row[15] || 'Không vi phạm')
      };
    });

    return jsonResponse({
      status: 'success',
      sheetName: sheet.getName(),
      entries: entries
    });
  } catch (err) {
    return jsonResponse({ status: 'error', message: String(err) });
  }
}

function jsonResponse(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}`;

export function getSavedGoogleSheetUrl(): string {
  try {
    const saved = (localStorage.getItem(GOOGLE_SHEET_URL_STORAGE_KEY) || '').trim();
    return saved || DEFAULT_GOOGLE_SHEET_WEBAPP_URL;
  } catch {
    return DEFAULT_GOOGLE_SHEET_WEBAPP_URL;
  }
}

export function saveGoogleSheetUrl(url: string): void {
  const clean = url.trim() || DEFAULT_GOOGLE_SHEET_WEBAPP_URL;
  try {
    localStorage.setItem(GOOGLE_SHEET_URL_STORAGE_KEY, clean);
  } catch {
    // ignore
  }
  if (serverApiState === 'unavailable') return;
  try {
    void fetch('/api/sheet-config', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...getTeacherAuthHeaders(),
      },
      body: JSON.stringify({ webAppUrl: clean }),
    })
      .then((res) => {
        if (res.status === 404 || res.status === 405) {
          serverApiState = 'unavailable';
        }
      })
      .catch(() => {});
  } catch {
    // ignore
  }
}

export function getSavedAutoSyncSheet(): boolean {
  try {
    const val = localStorage.getItem(GOOGLE_SHEET_AUTO_SYNC_STORAGE_KEY);
    return val === null ? true : val === 'true';
  } catch {
    return true;
  }
}

export function saveAutoSyncSheet(enabled: boolean): void {
  try {
    localStorage.setItem(GOOGLE_SHEET_AUTO_SYNC_STORAGE_KEY, String(enabled));
  } catch {
    // ignore
  }
  if (serverApiState === 'unavailable') return;
  try {
    void fetch('/api/sheet-config', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...getTeacherAuthHeaders(),
      },
      body: JSON.stringify({ autoSync: enabled }),
    })
      .then((res) => {
        if (res.status === 404 || res.status === 405) {
          serverApiState = 'unavailable';
        }
      })
      .catch(() => {});
  } catch {
    // ignore
  }
}

export async function fetchServerSheetConfig(): Promise<{
  webAppUrl: string;
  autoSync: boolean;
} | null> {
  if (serverApiState === 'unavailable') return null;
  try {
    const res = await fetch('/api/sheet-config', { method: 'GET' });
    if (res.status === 404 || res.status === 405) {
      serverApiState = 'unavailable';
      return null;
    }
    if (!res.ok) return null;
    serverApiState = 'available';
    const data = await res.json();
    if (data && data.status === 'success') {
      return {
        webAppUrl: typeof data.webAppUrl === 'string' ? data.webAppUrl.trim() : '',
        autoSync: typeof data.autoSync === 'boolean' ? data.autoSync : true,
      };
    }
    return null;
  } catch {
    return null;
  }
}

// Hàng đợi ngoại tuyến: nếu điện thoại học sinh mất mạng lúc bấm Nộp bài, kết quả sẽ tự động gửi bù ngay khi có mạng trở lại
function readPendingQueue(): LeaderboardEntry[] {
  try {
    const raw = localStorage.getItem(PENDING_SHEET_QUEUE_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writePendingQueue(entries: LeaderboardEntry[]): void {
  try {
    if (entries.length === 0) {
      localStorage.removeItem(PENDING_SHEET_QUEUE_STORAGE_KEY);
    } else {
      localStorage.setItem(PENDING_SHEET_QUEUE_STORAGE_KEY, JSON.stringify(entries));
    }
  } catch {
    // ignore
  }
}

export function enqueuePendingSheetSubmission(entry: LeaderboardEntry): void {
  const queue = readPendingQueue();
  if (!queue.some((q) => q.id === entry.id)) {
    writePendingQueue([...queue, entry]);
  }
}

export function removePendingSheetSubmission(entryId: string): void {
  const queue = readPendingQueue();
  const next = queue.filter((q) => q.id !== entryId);
  if (next.length !== queue.length) {
    writePendingQueue(next);
  }
}

export function getPendingSheetSubmissionCount(): number {
  return readPendingQueue().length;
}

const formatEntryPayload = (entry: LeaderboardEntry) => {
  const dt = new Date(parseSubmittedAtMs(entry.submittedAt) || Date.now());
  const submittedAtFormatted = dt.toLocaleString('vi-VN', {
    hour12: false,
  });
  return {
    ...entry,
    submittedAtFormatted,
    durationFormatted: formatDurationVi(entry.durationSeconds),
  };
};

async function callSheetViaServerProxy(
  webAppUrl: string,
  method: 'GET' | 'POST',
  payload?: unknown
): Promise<{ handled: boolean; ok: boolean; data?: any; message?: string }> {
  if (serverApiState === 'unavailable') {
    return { handled: false, ok: false };
  }
  try {
    const res = await fetch('/api/sheet-proxy', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ webAppUrl, method, payload }),
    });
    if (res.status === 404 || res.status === 405) {
      serverApiState = 'unavailable';
      return { handled: false, ok: false };
    }
    if (!res.ok) {
      return { handled: false, ok: false };
    }
    serverApiState = 'available';
    const json = await res.json();
    return {
      handled: true,
      ok: Boolean(json?.ok),
      data: json?.data,
      message: json?.message,
    };
  } catch {
    return { handled: false, ok: false };
  }
}

export async function testGoogleSheetConnection(
  webAppUrl: string
): Promise<{ ok: boolean; message: string }> {
  const cleanUrl = webAppUrl.trim();
  if (
    !cleanUrl ||
    (!cleanUrl.startsWith('https://script.google.com/') &&
      !cleanUrl.includes('docs.google.com/spreadsheets') &&
      !cleanUrl.includes('drive.google.com/'))
  ) {
    return {
      ok: false,
      message:
        'URL không hợp lệ. Hãy dán link Web App (https://script.google.com/macros/s/.../exec) hoặc link bảng tính Google Sheet / Google Drive chia sẻ quyền xem.',
    };
  }

  if (
    cleanUrl.includes('docs.google.com/spreadsheets') ||
    cleanUrl.includes('drive.google.com/')
  ) {
    const res = await fetchExamResultsFromGoogleDrive(cleanUrl);
    return {
      ok: res.ok,
      message: res.message,
    };
  }

  saveGoogleSheetUrl(cleanUrl);

  const proxyRes = await callSheetViaServerProxy(cleanUrl, 'POST', {
    action: 'test_connection',
  });
  if (proxyRes.handled) {
    if (proxyRes.ok) {
      return {
        ok: true,
        message:
          proxyRes.message ||
          'Kết nối thành công! Trang tính trên Google Sheet đã sẵn sàng nhận điểm thi từ mọi thiết bị học sinh.',
      };
    }
    return {
      ok: false,
      message:
        proxyRes.message ||
        'Không nhận được phản hồi hợp lệ từ Google Apps Script. Hãy kiểm tra quyền truy cập "Bất kỳ ai" (Anyone).',
    };
  }

  try {
    const res = await fetch(cleanUrl, {
      method: 'POST',
      redirect: 'follow',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify({ action: 'test_connection' }),
    });

    const data = await res.json();
    if (data && data.status === 'success') {
      return {
        ok: true,
        message:
          data.message ||
          'Kết nối thành công! Trang tính trên Google Drive đã sẵn sàng nhận và thống kê điểm thi.',
      };
    }
    return {
      ok: false,
      message: data?.message || 'Không nhận được phản hồi hợp lệ từ Google Apps Script.',
    };
  } catch {
    return {
      ok: false,
      message:
        'Không thể kết nối tới URL này. Hãy kiểm tra lại bước Triển khai -> Quyền truy cập: "Bất kỳ ai" (Anyone) và đảm bảo URL kết thúc bằng /exec.',
    };
  }
}

export async function sendEntryToGoogleSheet(
  webAppUrl: string,
  entry: LeaderboardEntry
): Promise<{ ok: boolean; message: string }> {
  const cleanUrl = (webAppUrl || DEFAULT_GOOGLE_SHEET_WEBAPP_URL).trim();
  if (!cleanUrl || !cleanUrl.startsWith('https://script.google.com/')) {
    return { ok: false, message: 'Chưa cấu hình URL Web App Google Sheet.' };
  }

  const payload = {
    action: 'append_score',
    entry: formatEntryPayload(entry),
  };

  // 1. Nếu có máy chủ Express cục bộ (/api/sheet-proxy), dùng máy chủ để gửi
  const proxyRes = await callSheetViaServerProxy(cleanUrl, 'POST', payload);
  if (proxyRes.handled) {
    if (proxyRes.ok) {
      removePendingSheetSubmission(entry.id);
    } else {
      enqueuePendingSheetSubmission(entry);
    }
    return {
      ok: proxyRes.ok,
      message:
        proxyRes.message ||
        (proxyRes.ok
          ? 'Đã gửi điểm thi tức thì về máy giáo viên & Google Sheet!'
          : 'Gửi điểm lên Google Sheet chưa thành công.'),
    };
  }

  // 2. Trên Vercel (triển khai tĩnh): gửi trực tiếp POST text/plain tới Google Apps Script (hỗ trợ CORS *)
  const serialized = JSON.stringify(payload);
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const res = await fetch(cleanUrl, {
        method: 'POST',
        redirect: 'follow',
        keepalive: true,
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body: serialized,
      });

      const text = await res.text();
      try {
        const data = JSON.parse(text);
        if (data && data.status === 'success') {
          removePendingSheetSubmission(entry.id);
          return {
            ok: true,
            message:
              data.message || 'Đã gửi điểm thi tức thì về máy giáo viên & Google Sheet!',
          };
        }
      } catch {
        if (res.ok) {
          removePendingSheetSubmission(entry.id);
          return {
            ok: true,
            message: 'Đã gửi điểm thi tức thì về máy giáo viên & Google Sheet!',
          };
        }
      }
    } catch {
      if (attempt === 0) {
        await new Promise((r) => setTimeout(r, 650));
        continue;
      }
    }
  }

  // 3. Dự phòng cuối cùng bằng no-cors nếu trình duyệt di động chặn đọc response sau redirect
  if (typeof navigator === 'undefined' || navigator.onLine) {
    try {
      await fetch(cleanUrl, {
        method: 'POST',
        mode: 'no-cors',
        keepalive: true,
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body: serialized,
      });
      removePendingSheetSubmission(entry.id);
      return {
        ok: true,
        message: 'Đã gửi kết quả bài thi về máy giáo viên & Google Sheet!',
      };
    } catch {
      // Mất kết nối mạng thật sự -> lưu hàng đợi để tự động gửi bù khi có Wi-Fi / 4G
    }
  }

  enqueuePendingSheetSubmission(entry);
  return {
    ok: false,
    message: 'Đang mất mạng — kết quả đã được lưu tạm và sẽ tự gửi ngay khi có Wi-Fi / 4G.',
  };
}

export async function flushPendingSheetSubmissions(
  webAppUrl: string
): Promise<number> {
  if (typeof navigator !== 'undefined' && !navigator.onLine) return 0;
  const cleanUrl = (webAppUrl || DEFAULT_GOOGLE_SHEET_WEBAPP_URL).trim();
  if (!cleanUrl || !cleanUrl.startsWith('https://script.google.com/')) return 0;

  const queue = readPendingQueue();
  if (queue.length === 0) return 0;

  let flushed = 0;
  for (const item of queue) {
    const res = await sendEntryToGoogleSheet(cleanUrl, item);
    if (res.ok) {
      flushed++;
    } else {
      break;
    }
  }
  return flushed;
}

export async function syncAllEntriesToGoogleSheet(
  webAppUrl: string,
  entries: LeaderboardEntry[]
): Promise<{ ok: boolean; message: string }> {
  const cleanUrl = (webAppUrl || DEFAULT_GOOGLE_SHEET_WEBAPP_URL).trim();
  if (!cleanUrl || !cleanUrl.startsWith('https://script.google.com/')) {
    return {
      ok: false,
      message:
        'Để đẩy điểm từ App lên Google Drive / Sheet, vui lòng dùng URL Web App (https://script.google.com/macros/s/.../exec).',
    };
  }

  await pushAllResultsToServer(entries, cleanUrl);

  const payload = {
    action: 'sync_all',
    entries: entries.map(formatEntryPayload),
  };

  const proxyRes = await callSheetViaServerProxy(cleanUrl, 'POST', payload);
  if (proxyRes.handled) {
    return {
      ok: proxyRes.ok,
      message:
        proxyRes.message ||
        (proxyRes.ok
          ? `Đã đồng bộ ${entries.length} kết quả lên Google Sheet thành công!`
          : 'Đồng bộ dữ liệu lên Google Sheet chưa thành công.'),
    };
  }

  try {
    const res = await fetch(cleanUrl, {
      method: 'POST',
      redirect: 'follow',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify(payload),
    });

    const data = await res.json();
    if (data && data.status === 'success') {
      return {
        ok: true,
        message:
          data.message || `Đã đồng bộ ${entries.length} kết quả lên Google Sheet thành công!`,
      };
    }
    return {
      ok: false,
      message: data?.message || 'Đồng bộ dữ liệu chưa thành công.',
    };
  } catch {
    return {
      ok: false,
      message:
        'Không thể đồng bộ. Vui lòng kiểm tra lại URL Web App (kết thúc bằng /exec) và quyền truy cập "Bất kỳ ai".',
    };
  }
}

function computeRankFromScore(total: number): LeaderboardEntry['rank'] {
  if (total >= 9.0) return 'Xuất sắc';
  if (total >= 8.0) return 'Giỏi';
  if (total >= 6.5) return 'Khá';
  if (total >= 5.0) return 'Trung bình';
  return 'Cần cố gắng';
}

function parseDurationToSeconds(raw: string | number | undefined): number {
  if (typeof raw === 'number' && !Number.isNaN(raw) && raw > 0) {
    return Math.round(raw);
  }
  const str = String(raw || '').trim();
  if (!str) return 1200;
  const minSecMatch = str.match(/(\d+)\s*p(?:hút)?\s*(\d+)?/i);
  if (minSecMatch) {
    const m = parseInt(minSecMatch[1], 10) || 0;
    const s = parseInt(minSecMatch[2] || '0', 10) || 0;
    return Math.max(1, m * 60 + s);
  }
  const num = parseFloat(str.replace(',', '.'));
  if (!Number.isNaN(num) && num > 0) {
    return num <= 180 ? Math.round(num * 60) : Math.round(num);
  }
  return 1200;
}

function parseCsvRows(csvText: string): string[][] {
  const rows: string[][] = [];
  let currentRow: string[] = [];
  let currentCell = '';
  let inQuotes = false;
  const cleaned = csvText.replace(/^\uFEFF/, '');

  for (let i = 0; i < cleaned.length; i++) {
    const ch = cleaned[i];
    const next = cleaned[i + 1];
    if (inQuotes) {
      if (ch === '"' && next === '"') {
        currentCell += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        currentCell += ch;
      }
    } else {
      if (ch === '"') {
        inQuotes = true;
      } else if (ch === ',') {
        currentRow.push(currentCell.trim());
        currentCell = '';
      } else if (ch === '\n' || (ch === '\r' && next === '\n')) {
        if (ch === '\r') i++;
        currentRow.push(currentCell.trim());
        if (currentRow.some((c) => c !== '')) {
          rows.push(currentRow);
        }
        currentRow = [];
        currentCell = '';
      } else if (ch !== '\r') {
        currentCell += ch;
      }
    }
  }
  if (currentCell.length > 0 || currentRow.length > 0) {
    currentRow.push(currentCell.trim());
    if (currentRow.some((c) => c !== '')) {
      rows.push(currentRow);
    }
  }
  return rows;
}

const VALID_RANKS = new Set<LeaderboardEntry['rank']>([
  'Xuất sắc',
  'Giỏi',
  'Khá',
  'Trung bình',
  'Cần cố gắng',
]);

export function parseResultsFromCsvOrJsonText(rawText: string): LeaderboardEntry[] {
  const trimmed = rawText.trim();
  if (!trimmed) return [];

  // 1. Try JSON format first
  if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
    try {
      const parsed = JSON.parse(trimmed);
      const list = Array.isArray(parsed)
        ? parsed
        : Array.isArray(parsed.entries)
        ? parsed.entries
        : Array.isArray(parsed.data)
        ? parsed.data
        : [];
      return list
        .map((item: any, idx: number) => {
          const p1 = Number(item.part1Score ?? item.p1 ?? 0) || 0;
          const p2 = Number(item.part2Score ?? item.p2 ?? 0) || 0;
          const p3 = Number(item.part3Score ?? item.p3 ?? 0) || 0;
          const p4 = Number(item.part4Score ?? item.p4 ?? 0) || 0;
          const total =
            item.totalScore !== undefined
              ? Number(item.totalScore) || 0
              : Math.round((p1 + p2 + p3 + p4) * 100) / 100;
          const examMeta = normalizeExamIdAndTitle(
            item.examId,
            item.examTitle || item.exam
          );
          const rankCandidate = String(item.rank || '').trim() as LeaderboardEntry['rank'];
          return {
            id: String(item.id || `drive-json-${idx}-${Date.now()}`),
            studentName: String(item.studentName || item.name || 'Học sinh').trim(),
            className: String(item.className || item.class || '10A1').trim(),
            examId: examMeta.examId,
            examTitle: examMeta.examTitle,
            part1Score: p1,
            part2Score: p2,
            part3Score: p3,
            part4Score: p4,
            totalScore: total,
            durationSeconds: parseDurationToSeconds(
              item.durationSeconds ?? item.durationFormatted ?? item.duration
            ),
            rank: VALID_RANKS.has(rankCandidate) ? rankCandidate : computeRankFromScore(total),
            submittedAt: String(item.submittedAt || new Date().toISOString()),
            violationCount: Number(item.violationCount || 0) || 0,
            violationDetails: String(item.violationDetails || 'Không vi phạm'),
          };
        })
        .filter((e: LeaderboardEntry) => Boolean(e.studentName));
    } catch {
      // fall through to CSV parser
    }
  }

  // 2. Parse CSV format (exported from Google Sheet / Google Drive)
  const rows = parseCsvRows(trimmed);
  if (rows.length === 0) return [];

  const firstRowJoined = rows[0].join(' ').toLowerCase();
  const hasHeader =
    firstRowJoined.includes('họ và tên') ||
    firstRowJoined.includes('học sinh') ||
    firstRowJoined.includes('tổng điểm') ||
    firstRowJoined.includes('stt') ||
    firstRowJoined.includes('student');

  const dataRows = hasHeader ? rows.slice(1) : rows;
  const entries: LeaderboardEntry[] = [];

  dataRows.forEach((cols, idx) => {
    if (cols.length < 3) return;
    const parseNum = (val: string | undefined) => {
      if (!val) return 0;
      const n = parseFloat(String(val).replace(',', '.'));
      return Number.isNaN(n) ? 0 : n;
    };

    // Standard 12–16 column layout produced by App / Google Sheet:
    // [0:STT, 1:Thời gian nộp, 2:Họ tên, 3:Lớp, 4:Đề thi, 5:P1, 6:P2, 7:P3, 8:P4, 9:Tổng điểm, 10:Thời gian làm, 11:Xếp loại, 12:Số giây, 13:Mã bài, 14:Số vi phạm, 15:Chi tiết vi phạm]
    const studentName = (cols[2] || cols[1] || '').trim();
    if (!studentName) return;

    const submittedAt = cols[1] || new Date().toISOString();
    const className = (cols[3] || '10A1').trim();
    const examMeta = normalizeExamIdAndTitle('', cols[4]);
    const p1 = parseNum(cols[5]);
    const p2 = parseNum(cols[6]);
    const p3 = parseNum(cols[7]);
    const p4 = parseNum(cols[8]);
    const total =
      cols[9] !== undefined && cols[9] !== ''
        ? parseNum(cols[9])
        : Math.round((p1 + p2 + p3 + p4) * 100) / 100;
    const durationSec = cols[12]
      ? parseDurationToSeconds(cols[12])
      : parseDurationToSeconds(cols[10]);
    const rankCandidate = (cols[11] || '').trim() as LeaderboardEntry['rank'];
    const entryId = (cols[13] || `drive-csv-${idx + 1}-${studentName}-${total}`).trim();
    const violationCount = cols[14] ? Math.max(0, parseInt(cols[14], 10) || 0) : 0;
    const violationDetails =
      cols[15] || (violationCount > 0 ? `Vi phạm ${violationCount} lần` : 'Không vi phạm');

    entries.push({
      id: entryId,
      studentName,
      className,
      examId: examMeta.examId,
      examTitle: examMeta.examTitle,
      part1Score: p1,
      part2Score: p2,
      part3Score: p3,
      part4Score: p4,
      totalScore: total,
      durationSeconds: durationSec,
      rank: VALID_RANKS.has(rankCandidate) ? rankCandidate : computeRankFromScore(total),
      submittedAt,
      violationCount,
      violationDetails,
    });
  });

  return entries;
}

/**
 * Tải danh sách kết quả làm bài của học sinh từ Google Drive / Google Sheet theo thời gian thực:
 * - Tự động thêm tham số chống cache (?_t=...) để luôn nhận kết quả học sinh vừa nộp tức thì
 */
export async function fetchExamResultsFromGoogleDrive(
  inputUrl: string
): Promise<{ ok: boolean; entries?: LeaderboardEntry[]; message: string }> {
  const cleanUrl = (inputUrl || DEFAULT_GOOGLE_SHEET_WEBAPP_URL).trim();
  if (!cleanUrl) {
    return {
      ok: false,
      message:
        'Vui lòng dán đường dẫn Google Drive / Google Sheet hoặc Web App URL trước khi tải thống kê.',
    };
  }

  // Case 1: Google Sheet link on Google Drive (https://docs.google.com/spreadsheets/d/<ID>/...)
  const sheetIdMatch = cleanUrl.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
  if (sheetIdMatch) {
    const sheetId = sheetIdMatch[1];
    const gidMatch = cleanUrl.match(/[?&]gid=(\d+)/);
    const gidParam = gidMatch ? `&gid=${gidMatch[1]}` : '';
    const csvUrl = `https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:csv${gidParam}&_t=${Date.now()}`;
    try {
      const res = await fetch(csvUrl, { method: 'GET', cache: 'no-store' });
      if (!res.ok) {
        return {
          ok: false,
          message:
            'Không thể đọc tệp Google Sheet trên Drive. Hãy mở tệp trên Google Drive -> Chia sẻ -> chọn "Bất kỳ ai có đường liên kết đều có thể xem".',
        };
      }
      const csvText = await res.text();
      const parsed = parseResultsFromCsvOrJsonText(csvText);
      if (parsed.length === 0) {
        return {
          ok: false,
          message:
            'Đã kết nối tới bảng tính trên Google Drive nhưng hiện chưa có dữ liệu bài làm nào của học sinh.',
        };
      }
      return {
        ok: true,
        entries: parsed,
        message: `Đã lấy thành công ${parsed.length} kết quả làm bài của học sinh từ bảng tính trên Google Drive!`,
      };
    } catch {
      return {
        ok: false,
        message:
          'Không thể tải dữ liệu từ link Google Sheet này. Hãy đảm bảo tệp trên Google Drive đã bật chia sẻ "Bất kỳ ai có đường liên kết".',
      };
    }
  }

  // Case 2: Google Apps Script Web App URL (https://script.google.com/macros/s/.../exec)
  if (cleanUrl.startsWith('https://script.google.com/')) {
    const proxyRes = await callSheetViaServerProxy(cleanUrl, 'GET');
    if (proxyRes.handled && proxyRes.ok && proxyRes.data) {
      const entriesArr = Array.isArray(proxyRes.data.entries)
        ? proxyRes.data.entries
        : Array.isArray(proxyRes.data)
        ? proxyRes.data
        : [];
      const normalized = parseResultsFromCsvOrJsonText(JSON.stringify(entriesArr));
      return {
        ok: true,
        entries: normalized,
        message: `Đã đồng bộ tức thì ${normalized.length} kết quả học sinh từ Google Sheet!`,
      };
    }
  }

  try {
    const sep = cleanUrl.includes('?') ? '&' : '?';
    const liveUrl = `${cleanUrl}${sep}_t=${Date.now()}`;
    const res = await fetch(liveUrl, {
      method: 'GET',
      redirect: 'follow',
      cache: 'no-store',
    });
    const text = await res.text();
    try {
      const data = JSON.parse(text);
      if (data && data.status === 'success' && Array.isArray(data.entries)) {
        const normalized = parseResultsFromCsvOrJsonText(JSON.stringify(data.entries));
        return {
          ok: true,
          entries: normalized,
          message: `Đã đồng bộ tức thì ${normalized.length} kết quả học sinh từ Google Sheet!`,
        };
      }
    } catch {
      const parsed = parseResultsFromCsvOrJsonText(text);
      if (parsed.length > 0) {
        return {
          ok: true,
          entries: parsed,
          message: `Đã đọc thành công ${parsed.length} kết quả học sinh từ Google Drive!`,
        };
      }
    }
    return {
      ok: false,
      message: 'Không đọc được danh sách kết quả từ đường dẫn Google Drive / Sheet đã nhập.',
    };
  } catch {
    return {
      ok: false,
      message:
        'Không thể tải dữ liệu từ Google Drive. Hãy kiểm tra đường dẫn liên kết và quyền truy cập "Bất kỳ ai có đường liên kết".',
    };
  }
}

export const fetchEntriesFromGoogleSheet = fetchExamResultsFromGoogleDrive;

export async function pushResultToServer(
  entry: LeaderboardEntry,
  webAppUrl?: string
): Promise<{ ok: boolean; sheetSynced: boolean; sheetMessage: string }> {
  if (serverApiState === 'unavailable') {
    return { ok: false, sheetSynced: false, sheetMessage: '' };
  }
  try {
    const res = await fetch('/api/exam-results', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        entry,
        webAppUrl: (webAppUrl || DEFAULT_GOOGLE_SHEET_WEBAPP_URL).trim(),
      }),
    });
    if (res.status === 404 || res.status === 405) {
      serverApiState = 'unavailable';
      return { ok: false, sheetSynced: false, sheetMessage: '' };
    }
    if (!res.ok) {
      return { ok: false, sheetSynced: false, sheetMessage: '' };
    }
    serverApiState = 'available';
    const data = await res.json();
    return {
      ok: true,
      sheetSynced: Boolean(data?.sheetSynced),
      sheetMessage: String(data?.sheetMessage || ''),
    };
  } catch {
    return { ok: false, sheetSynced: false, sheetMessage: '' };
  }
}

export async function pushAllResultsToServer(
  entries: LeaderboardEntry[],
  webAppUrl?: string
): Promise<boolean> {
  if (!entries.length || serverApiState === 'unavailable') return true;
  try {
    const res = await fetch('/api/exam-results', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        entries,
        webAppUrl: (webAppUrl || DEFAULT_GOOGLE_SHEET_WEBAPP_URL).trim(),
      }),
    });
    if (res.status === 404 || res.status === 405) {
      serverApiState = 'unavailable';
      return false;
    }
    return res.ok;
  } catch {
    return false;
  }
}

export async function fetchResultsFromServer(): Promise<LeaderboardEntry[]> {
  if (serverApiState === 'unavailable') return [];
  try {
    const res = await fetch('/api/exam-results', { method: 'GET' });
    if (res.status === 404 || res.status === 405) {
      serverApiState = 'unavailable';
      return [];
    }
    if (!res.ok) return [];
    serverApiState = 'available';
    const data = await res.json();
    if (data && data.status === 'success' && Array.isArray(data.entries)) {
      return data.entries;
    }
    return [];
  } catch {
    return [];
  }
}

export async function deleteResultOnServer(id: string): Promise<void> {
  if (serverApiState === 'unavailable') return;
  try {
    const res = await fetch(`/api/exam-results/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: { ...getTeacherAuthHeaders() },
    });
    if (res.status === 404 || res.status === 405) {
      serverApiState = 'unavailable';
    }
  } catch {
    // ignore
  }
}

export async function clearAllResultsOnServer(): Promise<void> {
  if (serverApiState === 'unavailable') return;
  try {
    const res = await fetch('/api/exam-results', {
      method: 'DELETE',
      headers: { ...getTeacherAuthHeaders() },
    });
    if (res.status === 404 || res.status === 405) {
      serverApiState = 'unavailable';
    }
  } catch {
    // ignore
  }
}

export async function pushCustomExamToServer(exam: unknown): Promise<void> {
  if (serverApiState === 'unavailable') return;
  try {
    const res = await fetch('/api/custom-exams', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...getTeacherAuthHeaders(),
      },
      body: JSON.stringify({ exam }),
    });
    if (res.status === 404 || res.status === 405) {
      serverApiState = 'unavailable';
    }
  } catch {
    // ignore
  }
}

export async function fetchCustomExamsFromServer(): Promise<any[]> {
  if (serverApiState === 'unavailable') return [];
  try {
    const res = await fetch('/api/custom-exams', { method: 'GET' });
    if (res.status === 404 || res.status === 405) {
      serverApiState = 'unavailable';
      return [];
    }
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data?.exams) ? data.exams : [];
  } catch {
    return [];
  }
}

/**
 * Tạo đường dẫn (Link) ngắn gọn gửi cho học sinh làm bài trên Vercel:
 * - Tự động mở đúng mã đề thi giáo viên đang chọn (?exam=...)
 * - Nếu sử dụng Google Sheet mặc định đã tích hợp sẵn thì link cực kỳ ngắn gọn (VD: https://ontaptoan10.vercel.app/?exam=de-ck1-01)
 * - Nếu giáo viên đổi sang 1 Web App Google Sheet tuỳ chỉnh khác, tự động đính kèm &sheet=...
 */
export function buildStudentShareLink(
  examId: string,
  webAppUrl?: string,
  customOrigin?: string
): string {
  try {
    const rawOrigin = (customOrigin || '').trim().replace(/\/+$/, '');
    const baseUrl = rawOrigin || `${window.location.origin}${window.location.pathname}`.replace(/\/+$/, '');
    const params = new URLSearchParams();
    if (examId && examId !== 'empty-exam') {
      params.set('exam', examId);
    }
    const cleanSheet = (webAppUrl || '').trim();
    if (
      cleanSheet &&
      cleanSheet.startsWith('https://script.google.com/') &&
      cleanSheet !== DEFAULT_GOOGLE_SHEET_WEBAPP_URL
    ) {
      params.set('sheet', cleanSheet);
    }
    const qs = params.toString();
    return qs ? `${baseUrl}/?${qs}` : `${baseUrl}/`;
  } catch {
    return DEFAULT_VERCEL_APP_URL;
  }
}


