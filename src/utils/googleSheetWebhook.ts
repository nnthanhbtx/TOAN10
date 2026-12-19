import { LeaderboardEntry } from '../types/exam';

export const GOOGLE_SHEET_URL_STORAGE_KEY = 'math10_google_sheet_webapp_url_v1';
export const GOOGLE_SHEET_AUTO_SYNC_STORAGE_KEY = 'math10_google_sheet_auto_sync_v1';

export const formatDurationVi = (seconds: number): string => {
  const safeSec = Math.max(1, Math.floor(seconds || 0));
  const mins = Math.floor(safeSec / 60);
  const secs = safeSec % 60;
  return `${mins}p ${secs < 10 ? '0' : ''}${secs}s`;
};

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

    const data = sheet.getRange(2, 1, lastRow - 1, 16).getValues();
    const entries = data.map(function(row, idx) {
      const rawExamTitle = String(row[4] || '03').replace(/^Đề\\s*/i, '').trim();
      return {
        id: String(row[13] || ('sheet-row-' + (idx + 2))),
        submittedAt: String(row[1] || new Date().toISOString()),
        studentName: String(row[2] || 'Học sinh'),
        className: String(row[3] || '10A1'),
        examId: 'de-so-' + rawExamTitle.padStart(2, '0'),
        examTitle: rawExamTitle || '03',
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
    return (localStorage.getItem(GOOGLE_SHEET_URL_STORAGE_KEY) || '').trim();
  } catch {
    return '';
  }
}

export function saveGoogleSheetUrl(url: string): void {
  const clean = url.trim();
  try {
    localStorage.setItem(GOOGLE_SHEET_URL_STORAGE_KEY, clean);
  } catch {
    // ignore
  }
  try {
    void fetch('/api/sheet-config', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ webAppUrl: clean }),
    });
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
  try {
    void fetch('/api/sheet-config', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ autoSync: enabled }),
    });
  } catch {
    // ignore
  }
}

export async function fetchServerSheetConfig(): Promise<{
  webAppUrl: string;
  autoSync: boolean;
} | null> {
  try {
    const res = await fetch('/api/sheet-config', { method: 'GET' });
    if (!res.ok) return null;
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

const formatEntryPayload = (entry: LeaderboardEntry) => {
  const dt = new Date(entry.submittedAt || Date.now());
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
  payload?: any
): Promise<{ handled: boolean; ok: boolean; data?: any; message?: string }> {
  try {
    const res = await fetch('/api/sheet-proxy', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ webAppUrl, method, payload }),
    });
    if (!res.ok) {
      return { handled: false, ok: false };
    }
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

  // Lưu cấu hình URL Web App lên máy chủ ngay khi kiểm tra kết nối
  saveGoogleSheetUrl(cleanUrl);

  // Ưu tiên gọi qua máy chủ proxy để không bao giờ bị chặn CORS hoặc Redirect trên Safari / Chrome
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
  const cleanUrl = webAppUrl.trim();
  if (!cleanUrl || !cleanUrl.startsWith('https://script.google.com/')) {
    return { ok: false, message: 'Chưa cấu hình URL Web App Google Sheet.' };
  }

  const payload = {
    action: 'append_score',
    entry: formatEntryPayload(entry),
  };

  // 1. Gửi qua máy chủ Node.js (/api/sheet-proxy) để đảm bảo 100% không lỗi CORS trên iOS/Android
  const proxyRes = await callSheetViaServerProxy(cleanUrl, 'POST', payload);
  if (proxyRes.handled) {
    return {
      ok: proxyRes.ok,
      message:
        proxyRes.message ||
        (proxyRes.ok
          ? 'Đã gửi điểm thi lên Google Sheet thành công!'
          : 'Gửi điểm lên Google Sheet chưa thành công.'),
    };
  }

  // 2. Dự phòng gọi trực tiếp từ trình duyệt nếu chạy tĩnh không có máy chủ
  try {
    const res = await fetch(cleanUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify(payload),
    });

    const data = await res.json();
    if (data && data.status === 'success') {
      return {
        ok: true,
        message: data.message || 'Đã gửi điểm thi lên Google Drive / Sheet thành công!',
      };
    }
    return {
      ok: false,
      message: data?.message || 'Gửi điểm lên Google Sheet chưa thành công.',
    };
  } catch {
    try {
      await fetch(cleanUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body: JSON.stringify(payload),
      });
      return {
        ok: true,
        message: 'Đã gửi dữ liệu bài thi tới Google Drive / Sheet!',
      };
    } catch {
      return {
        ok: false,
        message: 'Lỗi mạng khi gửi dữ liệu lên Google Sheet.',
      };
    }
  }
}

export async function syncAllEntriesToGoogleSheet(
  webAppUrl: string,
  entries: LeaderboardEntry[]
): Promise<{ ok: boolean; message: string }> {
  const cleanUrl = webAppUrl.trim();
  if (!cleanUrl || !cleanUrl.startsWith('https://script.google.com/')) {
    return {
      ok: false,
      message:
        'Để đẩy điểm từ App lên Google Drive / Sheet, vui lòng dùng URL Web App (https://script.google.com/macros/s/.../exec).',
    };
  }

  // Đồng bộ toàn bộ kết quả lên máy chủ trước rồi đẩy lên Google Sheet qua proxy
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
          const rawTitle = String(item.examTitle || item.exam || 'đề ôn gk1 06')
            .replace(/^Đề\s*/i, '')
            .trim();
          const rankCandidate = String(item.rank || '').trim() as LeaderboardEntry['rank'];
          return {
            id: String(item.id || `drive-json-${idx}-${Date.now()}`),
            studentName: String(item.studentName || item.name || 'Học sinh').trim(),
            className: String(item.className || item.class || '10A1').trim(),
            examId: String(item.examId || `de-so-${rawTitle}`),
            examTitle: rawTitle || 'đề ôn gk1 06',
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
    const rawExamTitle = (cols[4] || 'đề ôn gk1 06').replace(/^Đề\s*/i, '').trim();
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
    const violationDetails = cols[15] || (violationCount > 0 ? `Vi phạm ${violationCount} lần` : 'Không vi phạm');

    entries.push({
      id: entryId,
      studentName,
      className,
      examId: `de-so-${rawExamTitle.padStart(2, '0')}`,
      examTitle: rawExamTitle || 'đề ôn gk1 06',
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
 * Tải danh sách kết quả làm bài của học sinh từ Google Drive / Google Sheet:
 * Hỗ trợ:
 * 1. Link Web App Google Apps Script (https://script.google.com/macros/s/.../exec)
 * 2. Link bảng tính Google Sheet lưu trên Google Drive (https://docs.google.com/spreadsheets/d/<ID>/...)
 * 3. Link tệp CSV/JSON chia sẻ trên Google Drive (https://drive.google.com/file/d/<ID>/...)
 */
export async function fetchExamResultsFromGoogleDrive(
  inputUrl: string
): Promise<{ ok: boolean; entries?: LeaderboardEntry[]; message: string }> {
  const cleanUrl = inputUrl.trim();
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
    const csvUrl = `https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:csv${gidParam}`;
    try {
      const res = await fetch(csvUrl, { method: 'GET' });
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
    saveGoogleSheetUrl(cleanUrl);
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
        message: `Đã đồng bộ thành công ${normalized.length} kết quả học sinh từ Google Sheet!`,
      };
    }
  }

  try {
    const res = await fetch(cleanUrl, {
      method: 'GET',
    });
    const text = await res.text();
    try {
      const data = JSON.parse(text);
      if (data && data.status === 'success' && Array.isArray(data.entries)) {
        const normalized = parseResultsFromCsvOrJsonText(JSON.stringify(data.entries));
        return {
          ok: true,
          entries: normalized,
          message: `Đã đồng bộ thành công ${normalized.length} kết quả học sinh từ Google Drive / Sheet!`,
        };
      }
    } catch {
      // If response is CSV or plain JSON array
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

/**
 * Đồng bộ trực tiếp kết quả bài làm của học sinh với máy chủ ứng dụng (/api/exam-results)
 * để khi học sinh mở link trên điện thoại và nộp bài, kết quả tự động lưu về App trên máy giáo viên
 * VÀ tự động đẩy lên Google Sheet của giáo viên từ máy chủ.
 */
export async function pushResultToServer(
  entry: LeaderboardEntry,
  webAppUrl?: string
): Promise<{ ok: boolean; sheetSynced: boolean; sheetMessage: string }> {
  try {
    const res = await fetch('/api/exam-results', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        entry,
        webAppUrl: (webAppUrl || '').trim(),
      }),
    });
    if (!res.ok) {
      return { ok: false, sheetSynced: false, sheetMessage: '' };
    }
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
  if (!entries.length) return true;
  try {
    const res = await fetch('/api/exam-results', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        entries,
        webAppUrl: (webAppUrl || '').trim(),
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function fetchResultsFromServer(): Promise<LeaderboardEntry[]> {
  try {
    const res = await fetch('/api/exam-results', { method: 'GET' });
    if (!res.ok) return [];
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
  try {
    await fetch(`/api/exam-results/${encodeURIComponent(id)}`, { method: 'DELETE' });
  } catch {
    // ignore
  }
}

export async function clearAllResultsOnServer(): Promise<void> {
  try {
    await fetch('/api/exam-results', { method: 'DELETE' });
  } catch {
    // ignore
  }
}

export async function pushCustomExamToServer(exam: any): Promise<void> {
  try {
    await fetch('/api/custom-exams', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ exam }),
    });
  } catch {
    // ignore
  }
}

export async function fetchCustomExamsFromServer(): Promise<any[]> {
  try {
    const res = await fetch('/api/custom-exams', { method: 'GET' });
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data?.exams) ? data.exams : [];
  } catch {
    return [];
  }
}

/**
 * Tạo đường dẫn (Link) gửi cho học sinh làm bài:
 * - Tự động mở đúng mã đề thi giáo viên đang chọn (?exam=...)
 * - Nếu giáo viên đã gắn link Web App Google Sheet/Drive, tự động nhúng vào link (&sheet=...)
 *   để máy học sinh khi nộp bài sẽ tự động gửi kết quả về cả App trên máy giáo viên lẫn Google Drive của giáo viên.
 */
export function buildStudentShareLink(examId: string, webAppUrl?: string): string {
  try {
    const baseUrl = `${window.location.origin}${window.location.pathname}`;
    const params = new URLSearchParams();
    if (examId && examId !== 'empty-exam') {
      params.set('exam', examId);
    }
    const cleanSheet = (webAppUrl || '').trim();
    if (cleanSheet && cleanSheet.startsWith('https://script.google.com/')) {
      params.set('sheet', cleanSheet);
    }
    const qs = params.toString();
    return qs ? `${baseUrl}?${qs}` : baseUrl;
  } catch {
    return window.location.href;
  }
}

