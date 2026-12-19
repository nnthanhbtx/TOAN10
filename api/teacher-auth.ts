import crypto from 'crypto';

const TOKEN_TTL_MS = 12 * 60 * 60 * 1000; // 12 hours
const MAX_PASSWORD_LEN = 128;

function getExpectedPassword(): string {
  return (process.env.TEACHER_PASSWORD || '').trim();
}

function getSigningKey(expectedPassword: string): Buffer {
  const explicitSecret = (process.env.TEACHER_SESSION_SECRET || '').trim();
  if (explicitSecret) {
    return crypto.createHash('sha256').update(explicitSecret).digest();
  }
  return crypto
    .createHmac('sha256', 'toan10-teacher-session-signing-v1')
    .update(expectedPassword)
    .digest();
}

function safeCompareStrings(a: string, b: string): boolean {
  const hashA = crypto.createHash('sha256').update(a, 'utf8').digest();
  const hashB = crypto.createHash('sha256').update(b, 'utf8').digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

function signTeacherToken(expectedPassword: string): { token: string; expiresAt: number } {
  const now = Date.now();
  const expiresAt = now + TOKEN_TTL_MS;
  const payload = Buffer.from(
    JSON.stringify({ role: 'teacher', iat: now, exp: expiresAt }),
    'utf8'
  ).toString('base64url');
  const sig = crypto
    .createHmac('sha256', getSigningKey(expectedPassword))
    .update(payload)
    .digest('base64url');
  return { token: `${payload}.${sig}`, expiresAt };
}

function verifyTeacherToken(token: string, expectedPassword: string): boolean {
  if (!token || !expectedPassword) return false;
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payloadB64, sigB64] = parts;
  if (!payloadB64 || !sigB64) return false;

  try {
    const expectedSig = crypto
      .createHmac('sha256', getSigningKey(expectedPassword))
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

function extractBearerToken(req: any): string {
  const authHeader = String(req?.headers?.authorization || req?.headers?.Authorization || '');
  if (!authHeader.startsWith('Bearer ')) return '';
  return authHeader.slice(7).trim();
}

export default function handler(req: any, res: any) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');

  const expectedPassword = getExpectedPassword();

  if (req.method === 'GET') {
    const token = extractBearerToken(req);
    const authenticated = expectedPassword ? verifyTeacherToken(token, expectedPassword) : false;
    res.status(200).json({
      ok: true,
      configured: Boolean(expectedPassword),
      needsSetup: !expectedPassword,
      authenticated,
      platform: 'vercel',
    });
    return;
  }

  if (req.method !== 'POST') {
    res.status(405).json({ ok: false, message: 'Phương thức không được hỗ trợ.' });
    return;
  }

  let body: any = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      body = {};
    }
  }
  const action = String(body?.action || 'login');

  if (action === 'logout') {
    res.status(200).json({ ok: true });
    return;
  }

  if (!expectedPassword) {
    res.status(503).json({
      ok: false,
      needsSetup: true,
      platform: 'vercel',
      message:
        'Chưa cấu hình biến môi trường TEACHER_PASSWORD trên Vercel. Vui lòng vào Vercel -> Project Settings -> Environment Variables, thêm TEACHER_PASSWORD rồi Redeploy.',
    });
    return;
  }

  const password = typeof body?.password === 'string' ? body.password : '';
  if (!password || password.length > MAX_PASSWORD_LEN) {
    res.status(400).json({
      ok: false,
      message: 'Vui lòng nhập mật khẩu giáo viên hợp lệ.',
    });
    return;
  }

  if (!safeCompareStrings(password, expectedPassword)) {
    res.status(401).json({
      ok: false,
      message: 'Mật khẩu giáo viên không chính xác. Vui lòng thử lại.',
    });
    return;
  }

  const { token, expiresAt } = signTeacherToken(expectedPassword);
  res.status(200).json({
    ok: true,
    token,
    expiresAt,
    role: 'teacher',
  });
}
