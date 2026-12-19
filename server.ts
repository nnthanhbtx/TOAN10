import express from 'express';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.join(__dirname, 'server_data');
const RESULTS_DB_FILE = path.join(DATA_DIR, 'server_exam_results.json');
const CUSTOM_EXAMS_DB_FILE = path.join(DATA_DIR, 'server_custom_exams.json');
const SHEET_CONFIG_FILE = path.join(DATA_DIR, 'server_sheet_config.json');
const TEACHER_AUTH_FILE = path.join(DATA_DIR, 'server_teacher_auth.json');

const TEACHER_TOKEN_TTL_MS = 12 * 60 * 60 * 1000;
const EPHEMERAL_SESSION_KEY = crypto.randomBytes(32);

interface StoredTeacherAuth {
  salt: string;
  hash: string;
  createdAt: string;
}

function readStoredTeacherAuth(): StoredTeacherAuth | null {
  try {
    if (!fs.existsSync(TEACHER_AUTH_FILE)) return null;
    const raw = fs.readFileSync(TEACHER_AUTH_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    if (typeof parsed?.salt === 'string' && typeof parsed?.hash === 'string') {
      return parsed as StoredTeacherAuth;
    }
    return null;
  } catch {
    return null;
  }
}

function getTeacherSigningKey(): Buffer {
  const explicitSecret = (process.env.TEACHER_SESSION_SECRET || '').trim();
  if (explicitSecret) {
    return crypto.createHash('sha256').update(explicitSecret).digest();
  }
  const envPass = (process.env.TEACHER_PASSWORD || '').trim();
  if (envPass) {
    return crypto
      .createHmac('sha256', 'toan10-teacher-session-signing-v1')
      .update(envPass)
      .digest();
  }
  return EPHEMERAL_SESSION_KEY;
}

function isTeacherAuthConfigured(): boolean {
  return Boolean((process.env.TEACHER_PASSWORD || '').trim()) || Boolean(readStoredTeacherAuth());
}

function verifyTeacherPasswordInput(input: string): { ok: boolean; needsSetup: boolean } {
  const envPass = (process.env.TEACHER_PASSWORD || '').trim();
  if (envPass) {
    const hInput = crypto.createHash('sha256').update(input, 'utf8').digest();
    const hEnv = crypto.createHash('sha256').update(envPass, 'utf8').digest();
    return { ok: crypto.timingSafeEqual(hInput, hEnv), needsSetup: false };
  }

  const stored = readStoredTeacherAuth();
  if (!stored) {
    return { ok: false, needsSetup: true };
  }

  try {
    const derived = crypto.scryptSync(input, stored.salt, 64);
    const expected = Buffer.from(stored.hash, 'hex');
    if (derived.length !== expected.length) {
      return { ok: false, needsSetup: false };
    }
    return { ok: crypto.timingSafeEqual(derived, expected), needsSetup: false };
  } catch {
    return { ok: false, needsSetup: false };
  }
}

function signTeacherSessionToken(): { token: string; expiresAt: number } {
  const now = Date.now();
  const expiresAt = now + TEACHER_TOKEN_TTL_MS;
  const payload = Buffer.from(
    JSON.stringify({ role: 'teacher', iat: now, exp: expiresAt }),
    'utf8'
  ).toString('base64url');
  const sig = crypto
    .createHmac('sha256', getTeacherSigningKey())
    .update(payload)
    .digest('base64url');
  return { token: `${payload}.${sig}`, expiresAt };
}

function verifyTeacherSessionToken(token: string): boolean {
  if (!token) return false;
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payloadB64, sigB64] = parts;
  if (!payloadB64 || !sigB64) return false;

  try {
    const expectedSig = crypto
      .createHmac('sha256', getTeacherSigningKey())
      .update(payloadB64)
      .digest('base64url');
    const sigBuf = Buffer.from(sigB64, 'utf8');
    const expBuf = Buffer.from(expectedSig, 'utf8');
    if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
      return false;
    }
    const decoded = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8'));
    return (
      decoded &&
      decoded.role === 'teacher' &&
      typeof decoded.exp === 'number' &&
      decoded.exp > Date.now()
    );
  } catch {
    return false;
  }
}

function extractBearerFromRequest(req: express.Request): string {
  const header = String(req.headers.authorization || '');
  if (!header.startsWith('Bearer ')) return '';
  return header.slice(7).trim();
}

function requireTeacherAuth(
  req: express.Request,
  res: express.Response,
  next: express.NextFunction
): void {
  const token = extractBearerFromRequest(req);
  if (!verifyTeacherSessionToken(token)) {
    res.status(401).json({
      status: 'error',
      message: 'Chỉ tài khoản Giáo viên đã đăng nhập mới được phép thực hiện thao tác này.',
    });
    return;
  }
  next();
}

function isAllowedGoogleAppsScriptUrl(rawUrl: string): boolean {
  try {
    const u = new URL(rawUrl.trim());
    return u.protocol === 'https:' && u.hostname === 'script.google.com';
  } catch {
    return false;
  }
}

function ensureDataDir(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function readJsonArrayFile(filePath: string): any[] {
  try {
    if (!fs.existsSync(filePath)) return [];
    const raw = fs.readFileSync(filePath, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeJsonArrayFile(filePath: string, data: any[]): void {
  try {
    ensureDataDir();
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
  } catch (err) {
    console.error('Error writing file:', filePath, err);
  }
}

interface ServerSheetConfig {
  webAppUrl: string;
  autoSync: boolean;
}

function readSheetConfig(): ServerSheetConfig {
  try {
    if (!fs.existsSync(SHEET_CONFIG_FILE)) {
      return { webAppUrl: '', autoSync: true };
    }
    const raw = fs.readFileSync(SHEET_CONFIG_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return {
      webAppUrl: typeof parsed?.webAppUrl === 'string' ? parsed.webAppUrl.trim() : '',
      autoSync: parsed?.autoSync !== undefined ? Boolean(parsed.autoSync) : true,
    };
  } catch {
    return { webAppUrl: '', autoSync: true };
  }
}

function writeSheetConfig(cfg: ServerSheetConfig): void {
  try {
    ensureDataDir();
    fs.writeFileSync(SHEET_CONFIG_FILE, JSON.stringify(cfg, null, 2), 'utf8');
  } catch (err) {
    console.error('Error writing sheet config:', err);
  }
}

function formatDurationServerVi(seconds: number): string {
  const safeSec = Math.max(1, Math.floor(seconds || 0));
  const mins = Math.floor(safeSec / 60);
  const secs = safeSec % 60;
  return `${mins}p ${secs < 10 ? '0' : ''}${secs}s`;
}

function formatEntryForSheet(entry: any) {
  const dt = new Date(entry?.submittedAt || Date.now());
  const submittedAtFormatted =
    entry?.submittedAtFormatted ||
    dt.toLocaleString('vi-VN', {
      timeZone: 'Asia/Ho_Chi_Minh',
      hour12: false,
    });
  return {
    ...entry,
    submittedAtFormatted,
    durationFormatted:
      entry?.durationFormatted || formatDurationServerVi(Number(entry?.durationSeconds || 0)),
  };
}

async function forwardEntriesToGoogleSheet(
  webAppUrl: string,
  entries: any[]
): Promise<{ ok: boolean; message: string }> {
  const cleanUrl = (webAppUrl || '').trim();
  if (!cleanUrl || !isAllowedGoogleAppsScriptUrl(cleanUrl)) {
    return {
      ok: false,
      message: 'Chưa cấu hình URL Web App Google Apps Script (https://script.google.com/macros/s/.../exec).',
    };
  }
  if (!entries.length) {
    return { ok: true, message: 'Không có bài làm mới cần đồng bộ.' };
  }

  try {
    const response = await fetch(cleanUrl, {
      method: 'POST',
      redirect: 'follow',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify({
        action: 'sync_all',
        entries: entries.map(formatEntryForSheet),
      }),
    });
    const text = await response.text();
    try {
      const data = JSON.parse(text);
      if (data && data.status === 'success') {
        return {
          ok: true,
          message: data.message || 'Đã cập nhật kết quả lên Google Sheet thành công!',
        };
      }
      return {
        ok: false,
        message: data?.message || 'Google Apps Script trả về lỗi khi ghi điểm.',
      };
    } catch {
      if (response.ok) {
        return {
          ok: true,
          message: 'Đã gửi dữ liệu kết quả lên Google Sheet thành công!',
        };
      }
      return {
        ok: false,
        message: 'Phản hồi từ Google Apps Script không đúng định dạng JSON. Hãy kiểm tra quyền truy cập "Bất kỳ ai" (Anyone).',
      };
    }
  } catch (err: any) {
    return {
      ok: false,
      message: err?.message || 'Lỗi kết nối tới Google Apps Script Web App.',
    };
  }
}

const PDF_SYSTEM_INSTRUCTION = `Bạn là chuyên gia số hóa đề thi Toán THPT Việt Nam.
Nhiệm vụ của bạn là đọc toàn bộ nội dung file PDF đề thi Toán được cung cấp và chuyển đổi chính xác 100% sang định dạng văn bản chuẩn dưới đây để hệ thống tạo đề tương tác:

QUY TẮC ĐỊNH DẠNG BẮT BUỘC:
1. Tất cả công thức Toán học, ký hiệu toán học, biến số, phương trình, tập hợp phải được viết dưới dạng mã LaTeX chuẩn và kẹp giữa cặp dấu $...$ (ví dụ: $\\forall x \\in \\mathbb{R}$, $A \\cap B = (1; 5)$).
2. Chia đề thi thành các phần theo đúng cấu trúc:
   - Phần I. ( gạch chân đáp án đúng )
     Dành cho câu hỏi trắc nghiệm 4 lựa chọn A, B, C, D.
     Mỗi câu bắt đầu bằng "Câu 1.", "Câu 2.", ...
     Các phương án bắt đầu bằng "A.", "B.", "C.", "D." (mỗi phương án 1 dòng).
     Phương án ĐÚNG phải được bọc trong thẻ <u>...</u> (ví dụ: <u>A. $x = 1$</u>). Nếu trong PDF đáp án đúng được gạch chân, tô đậm, tô màu, khoanh tròn, có bảng đáp án ở cuối đề, hoặc nếu chưa có dấu hiệu thì bạn hãy tự giải nhanh để bọc thẻ <u>...</u> vào đúng phương án đúng!
   - Phần II. ( gạch chân đáp án đúng )
     Dành cho câu hỏi trắc nghiệm Đúng / Sai gồm 4 mệnh đề a), b), c), d).
     Mỗi câu bắt đầu bằng "Câu 1.", "Câu 2.", ...
     4 mệnh đề viết trên 4 dòng bắt đầu bằng "a)", "b)", "c)", "d)".
     Mệnh đề nào ĐÚNG thì bọc toàn bộ dòng mệnh đề đó trong thẻ <u>...</u> (ví dụ: <u>a) Nửa chu vi bằng 10.</u>). Mệnh đề SAI thì giữ nguyên không bọc thẻ <u>. (Nếu đề chưa đánh dấu sẵn thì bạn hãy tự xét đúng/sai toán học để bọc thẻ <u>...</u> cho các mệnh đề ĐÚNG).
   - Phần III.
     Dành cho câu hỏi Trả lời ngắn.
     Mỗi câu bắt đầu bằng "Câu 1.", "Câu 2.", ...
     Ngay dòng dưới đề bài ghi "Đáp số: [giá trị số]" (nếu đề chưa ghi sẵn đáp số, hãy giải nhanh và ghi "Đáp số: [giá trị]").
   - Phần IV.
     Dành cho câu hỏi Tự luận.
     Mỗi câu bắt đầu bằng "Câu 1.", "Câu 2.", ...
     Dòng đầu là đề bài, các dòng tiếp theo là từng bước lời giải ngắn gọn, rõ ràng (không cần ghi chữ Bước 1, Bước 2).
3. Nếu câu hỏi có hình vẽ (đồ thị hàm số bậc hai parabol, tam giác ABC, miền nghiệm bất phương trình, trục số, biểu đồ Ven), hãy ghi đầy đủ giả thiết số liệu toán học trong đề bài hoặc sinh khối mã \\begin{tikzpicture}...\\end{tikzpicture} dùng lệnh \\draw, \\fill, \\node, \\filldraw, plot (\\x, {...}) với tọa độ đúng tỉ lệ toán học ngay dưới đề bài của câu đó.
4. Nếu câu hỏi có phần "Lời giải:" hoặc "Hướng dẫn giải:" trong PDF, hãy giữ lại ở dòng cuối của câu đó dưới dạng "Lời giải: ...".
5. Chỉ xuất ra nội dung đề thi theo đúng định dạng trên, KHÔNG thêm lời bình luận hay markdown code fence (\`\`\`).`;

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '35mb' }));

  // 0a. API xác thực tài khoản Giáo viên (kiểm tra phía máy chủ, không lưu mật khẩu ở client)
  app.get('/api/teacher-auth', (req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    const token = extractBearerFromRequest(req);
    const configured = isTeacherAuthConfigured();
    res.json({
      ok: true,
      configured,
      needsSetup: !configured,
      authenticated: configured ? verifyTeacherSessionToken(token) : false,
      platform: 'node',
    });
  });

  app.post('/api/teacher-auth', (req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    const action = String(req.body?.action || 'login');

    if (action === 'logout') {
      res.json({ ok: true });
      return;
    }

    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    if (!password || password.length > 128) {
      res.status(400).json({ ok: false, message: 'Vui lòng nhập mật khẩu giáo viên hợp lệ.' });
      return;
    }

    if (action === 'setup') {
      if (isTeacherAuthConfigured()) {
        res.status(409).json({
          ok: false,
          message: 'Mật khẩu giáo viên đã được thiết lập trước đó. Vui lòng đăng nhập.',
        });
        return;
      }
      if (password.trim().length < 8) {
        res.status(400).json({
          ok: false,
          message: 'Mật khẩu giáo viên cần có tối thiểu 8 ký tự.',
        });
        return;
      }
      try {
        ensureDataDir();
        const salt = crypto.randomBytes(16).toString('hex');
        const hash = crypto.scryptSync(password, salt, 64).toString('hex');
        const record: StoredTeacherAuth = {
          salt,
          hash,
          createdAt: new Date().toISOString(),
        };
        fs.writeFileSync(TEACHER_AUTH_FILE, JSON.stringify(record, null, 2), {
          encoding: 'utf8',
          flag: 'wx',
        });
        const { token, expiresAt } = signTeacherSessionToken();
        res.json({ ok: true, token, expiresAt, role: 'teacher' });
      } catch (err: any) {
        if (err?.code === 'EEXIST') {
          res.status(409).json({
            ok: false,
            message: 'Mật khẩu giáo viên đã được thiết lập trước đó. Vui lòng đăng nhập.',
          });
          return;
        }
        res.status(500).json({
          ok: false,
          message: 'Không thể lưu thiết lập mật khẩu giáo viên.',
        });
      }
      return;
    }

    const check = verifyTeacherPasswordInput(password);
    if (check.needsSetup) {
      res.status(503).json({
        ok: false,
        needsSetup: true,
        platform: 'node',
        message: 'Chưa thiết lập mật khẩu giáo viên trên máy chủ. Hãy tạo mật khẩu lần đầu.',
      });
      return;
    }

    if (!check.ok) {
      res.status(401).json({
        ok: false,
        message: 'Mật khẩu giáo viên không chính xác. Vui lòng thử lại.',
      });
      return;
    }

    const { token, expiresAt } = signTeacherSessionToken();
    res.json({ ok: true, token, expiresAt, role: 'teacher' });
  });

  // 0. API lưu cấu hình URL Google Sheet trên máy chủ để mọi thiết bị học sinh đều tự động gửi điểm về đúng Google Sheet của giáo viên
  app.get('/api/sheet-config', (_req, res) => {
    const cfg = readSheetConfig();
    res.json({ status: 'success', ...cfg });
  });

  app.post('/api/sheet-config', requireTeacherAuth, (req, res) => {
    const current = readSheetConfig();
    const rawNextUrl =
      typeof req.body?.webAppUrl === 'string' ? req.body.webAppUrl.trim() : current.webAppUrl;
    if (rawNextUrl && !isAllowedGoogleAppsScriptUrl(rawNextUrl)) {
      res.status(400).json({
        status: 'error',
        message: 'URL Web App Google Sheet không hợp lệ.',
      });
      return;
    }
    const nextAutoSync =
      req.body?.autoSync !== undefined ? Boolean(req.body.autoSync) : current.autoSync;
    const saved = { webAppUrl: rawNextUrl, autoSync: nextAutoSync };
    writeSheetConfig(saved);
    res.json({ status: 'success', ...saved });
  });

  // Proxy gọi Google Apps Script từ phía máy chủ Node.js (tránh hoàn toàn lỗi chặn CORS / ITP trên iPhone Safari & trình duyệt)
  app.post('/api/sheet-proxy', async (req, res) => {
    try {
      const savedCfg = readSheetConfig();
      const targetUrl = String(req.body?.webAppUrl || savedCfg.webAppUrl || '').trim();
      const reqMethod = String(req.body?.method || 'POST').toUpperCase();
      const bodyPayload =
        req.body?.payload && typeof req.body.payload === 'object' ? req.body.payload : req.body;
      const action = String(
        bodyPayload?.action || (reqMethod === 'GET' ? 'fetch_entries' : 'test_connection')
      );

      if (!targetUrl || !isAllowedGoogleAppsScriptUrl(targetUrl)) {
        res.status(400).json({
          ok: false,
          status: 'error',
          message:
            'URL Web App không hợp lệ. Để tự động ghi điểm học sinh vào Google Sheet, đường dẫn phải bắt đầu bằng https://script.google.com/macros/s/.../exec',
        });
        return;
      }

      if (reqMethod === 'GET' || action === 'fetch_entries') {
        const getRes = await fetch(targetUrl, {
          method: 'GET',
          redirect: 'follow',
        });
        const text = await getRes.text();
        try {
          const parsed = JSON.parse(text);
          const ok = parsed?.status === 'success' || Array.isArray(parsed) || Array.isArray(parsed?.entries);
          res.json({
            ok,
            status: ok ? 'success' : 'error',
            data: parsed,
            entries: Array.isArray(parsed?.entries) ? parsed.entries : Array.isArray(parsed) ? parsed : [],
            message: parsed?.message || (ok ? 'Đã tải dữ liệu từ Google Sheet thành công!' : 'Google Apps Script trả về lỗi.'),
          });
        } catch {
          res.json({
            ok: false,
            status: 'raw',
            data: text,
            message: 'Phản hồi từ Google Apps Script không phải định dạng JSON hợp lệ. Hãy kiểm tra quyền truy cập "Bất kỳ ai" (Anyone).',
          });
        }
        return;
      }

      const forwardPayload: Record<string, any> = { action };
      if (bodyPayload?.entry) {
        forwardPayload.entry = formatEntryForSheet(bodyPayload.entry);
      }
      if (Array.isArray(bodyPayload?.entries)) {
        forwardPayload.entries = bodyPayload.entries.map(formatEntryForSheet);
      }

      const postRes = await fetch(targetUrl, {
        method: 'POST',
        redirect: 'follow',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body: JSON.stringify(forwardPayload),
      });

      const text = await postRes.text();
      try {
        const parsed = JSON.parse(text);
        const ok = parsed?.status === 'success';
        res.json({
          ok,
          status: ok ? 'success' : 'error',
          data: parsed,
          message:
            parsed?.message ||
            (ok ? 'Đã gửi dữ liệu tới Google Sheet thành công!' : 'Google Apps Script trả về lỗi.'),
        });
      } catch {
        if (postRes.ok) {
          res.json({
            ok: true,
            status: 'success',
            message: 'Đã gửi dữ liệu tới Google Sheet thành công!',
          });
        } else {
          res.status(502).json({
            ok: false,
            status: 'error',
            message:
              'Không nhận được phản hồi JSON từ Google Apps Script. Hãy kiểm tra quyền truy cập Web App là "Bất kỳ ai" (Anyone).',
          });
        }
      }
    } catch (err: any) {
      res.status(500).json({
        ok: false,
        status: 'error',
        message: err?.message || 'Lỗi kết nối từ máy chủ tới Google Sheet.',
      });
    }
  });

  // 1. API đồng bộ kết quả bài làm của học sinh từ mọi thiết bị về máy giáo viên VÀ tự động đẩy lên Google Sheet
  app.get('/api/exam-results', (_req, res) => {
    const entries = readJsonArrayFile(RESULTS_DB_FILE);
    const sheetCfg = readSheetConfig();
    res.json({
      status: 'success',
      entries,
      webAppUrl: sheetCfg.webAppUrl,
      autoSync: sheetCfg.autoSync,
    });
  });

  app.post('/api/exam-results', async (req, res) => {
    try {
      const current = readJsonArrayFile(RESULTS_DB_FILE);
      const map = new Map<string, any>();
      current.forEach((item) => {
        if (item && item.id) {
          map.set(String(item.id), item);
        }
      });

      const incoming = req.body?.entry
        ? [req.body.entry]
        : Array.isArray(req.body?.entries)
        ? req.body.entries
        : [];

      const newlyAdded: any[] = [];
      incoming.forEach((item: any) => {
        if (item && item.id && item.studentName) {
          const idStr = String(item.id);
          const existed = map.has(idStr);
          const cleanedItem = {
            ...item,
            isCurrentUser: false,
          };
          map.set(idStr, cleanedItem);
          if (!existed) {
            newlyAdded.push(cleanedItem);
          }
        }
      });

      const merged = Array.from(map.values());
      writeJsonArrayFile(RESULTS_DB_FILE, merged);

      // Tự động chuyển tiếp kết quả mới lên Google Sheet ngay từ phía máy chủ
      const sheetCfg = readSheetConfig();
      const targetSheetUrl = String(req.body?.webAppUrl || sheetCfg.webAppUrl || '').trim();
      let sheetSynced = false;
      let sheetMessage = '';

      if (
        targetSheetUrl &&
        isAllowedGoogleAppsScriptUrl(targetSheetUrl) &&
        sheetCfg.autoSync !== false &&
        (newlyAdded.length > 0 || incoming.length > 0)
      ) {
        const forwardResult = await forwardEntriesToGoogleSheet(
          targetSheetUrl,
          newlyAdded.length > 0 ? newlyAdded : incoming
        );
        sheetSynced = forwardResult.ok;
        sheetMessage = forwardResult.message;
      }

      res.json({
        status: 'success',
        total: merged.length,
        entries: merged,
        sheetSynced,
        sheetMessage,
      });
    } catch (error: any) {
      res.status(500).json({ status: 'error', message: error?.message || 'Lỗi lưu kết quả.' });
    }
  });

  app.delete('/api/exam-results/:id', requireTeacherAuth, (req, res) => {
    const targetId = String(req.params.id || '');
    const current = readJsonArrayFile(RESULTS_DB_FILE);
    const filtered = current.filter((item) => String(item?.id) !== targetId);
    writeJsonArrayFile(RESULTS_DB_FILE, filtered);
    res.json({ status: 'success', total: filtered.length });
  });

  app.delete('/api/exam-results', requireTeacherAuth, (_req, res) => {
    writeJsonArrayFile(RESULTS_DB_FILE, []);
    res.json({ status: 'success', total: 0 });
  });

  // 2. API đồng bộ đề thi tự tạo từ Word/PDF để khi gửi link cho học sinh, máy học sinh tự nhận đề
  app.get('/api/custom-exams', (_req, res) => {
    const exams = readJsonArrayFile(CUSTOM_EXAMS_DB_FILE);
    res.json({ status: 'success', exams });
  });

  app.post('/api/custom-exams', requireTeacherAuth, (req, res) => {
    try {
      const current = readJsonArrayFile(CUSTOM_EXAMS_DB_FILE);
      const map = new Map<string, any>();
      current.forEach((ex) => {
        if (ex && ex.id) map.set(String(ex.id), ex);
      });
      const incoming = req.body?.exam
        ? [req.body.exam]
        : Array.isArray(req.body?.exams)
        ? req.body.exams
        : [];
      incoming.forEach((ex: any) => {
        if (ex && ex.id && ex.id !== 'empty-exam') {
          map.set(String(ex.id), ex);
        }
      });
      const merged = Array.from(map.values());
      writeJsonArrayFile(CUSTOM_EXAMS_DB_FILE, merged);
      res.json({ status: 'success', total: merged.length });
    } catch (error: any) {
      res.status(500).json({ status: 'error', message: error?.message || 'Lỗi lưu đề thi.' });
    }
  });

  app.post('/api/parse-pdf', requireTeacherAuth, async (req, res) => {
    try {
      const { base64Pdf } = req.body;
      if (!base64Pdf || typeof base64Pdf !== 'string') {
        res.status(400).json({ error: 'Thiếu dữ liệu file PDF.' });
        return;
      }

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        res.status(500).json({ error: 'GEMINI_API_KEY_MISSING' });
        return;
      }

      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const response = await ai.models.generateContent({
        model: 'gemini-helium',
        contents: {
          parts: [
            {
              inlineData: {
                mimeType: 'application/pdf',
                data: base64Pdf,
              },
            },
            {
              text: 'Hãy đọc toàn bộ đề thi Toán trong file PDF này và chuyển sang đúng định dạng văn bản chuẩn (Phần I, Phần II, Phần III, Phần IV, công thức LaTeX $...$, bọc <u>...</u> cho đáp án đúng).',
            },
          ],
        },
        config: {
          systemInstruction: PDF_SYSTEM_INSTRUCTION,
          thinkingConfig: {
            thinkingLevel: ThinkingLevel.LOW,
          },
        },
      });

      const extractedText = (response.text ?? '')
        .replace(/^```[a-zA-Z]*\n?/gm, '')
        .replace(/```$/gm, '')
        .trim();

      if (!extractedText) {
        res.status(500).json({ error: 'Không trích xuất được nội dung từ PDF.' });
        return;
      }

      res.json({ text: extractedText });
    } catch (error: any) {
      console.error('Error in /api/parse-pdf:', error);
      res.status(500).json({
        error: error?.message || 'Lỗi khi phân tích file PDF.',
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
