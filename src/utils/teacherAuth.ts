/**
 * Xác thực chế độ Giáo viên qua API phía máy chủ (/api/teacher-auth).
 * Lưu ý bảo mật:
 * - Tuyệt đối không lưu mật khẩu trong mã nguồn trình duyệt.
 * - Mã phiên Bearer chỉ lưu trong bộ nhớ RAM của tab hiện tại (không ghi vào localStorage/sessionStorage).
 */

export interface TeacherAuthStatus {
  configured: boolean;
  needsSetup: boolean;
  authenticated: boolean;
  platform: 'vercel' | 'node' | 'unknown';
  apiAvailable: boolean;
}

export interface TeacherLoginResult {
  ok: boolean;
  token?: string;
  expiresAt?: number;
  needsSetup?: boolean;
  platform?: 'vercel' | 'node' | 'unknown';
  message?: string;
}

// Giữ mã phiên Giáo viên chỉ trong bộ nhớ JavaScript (không dùng localStorage / sessionStorage)
let inMemoryTeacherToken: string | null = null;
let inMemoryExpiresAt = 0;

export function getTeacherAuthToken(): string | null {
  if (!inMemoryTeacherToken) return null;
  if (inMemoryExpiresAt > 0 && Date.now() >= inMemoryExpiresAt) {
    inMemoryTeacherToken = null;
    inMemoryExpiresAt = 0;
    return null;
  }
  return inMemoryTeacherToken;
}

export function setTeacherAuthToken(token: string | null, expiresAt = 0): void {
  inMemoryTeacherToken = token && token.trim() ? token.trim() : null;
  inMemoryExpiresAt = inMemoryTeacherToken ? expiresAt : 0;
}

export function clearTeacherAuthToken(): void {
  inMemoryTeacherToken = null;
  inMemoryExpiresAt = 0;
}

export function getTeacherAuthHeaders(): Record<string, string> {
  const token = getTeacherAuthToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export async function fetchTeacherAuthStatus(): Promise<TeacherAuthStatus> {
  try {
    const res = await fetch('/api/teacher-auth', {
      method: 'GET',
      cache: 'no-store',
      headers: {
        ...getTeacherAuthHeaders(),
      },
    });
    if (res.status === 404 || res.status === 405) {
      return {
        configured: false,
        needsSetup: true,
        authenticated: false,
        platform: 'unknown',
        apiAvailable: false,
      };
    }
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      return {
        configured: false,
        needsSetup: true,
        authenticated: false,
        platform: 'unknown',
        apiAvailable: false,
      };
    }
    const data = await res.json();
    return {
      configured: Boolean(data?.configured),
      needsSetup: Boolean(data?.needsSetup),
      authenticated: Boolean(data?.authenticated),
      platform:
        data?.platform === 'vercel' || data?.platform === 'node' ? data.platform : 'unknown',
      apiAvailable: true,
    };
  } catch {
    return {
      configured: false,
      needsSetup: false,
      authenticated: false,
      platform: 'unknown',
      apiAvailable: false,
    };
  }
}

export async function loginAsTeacher(password: string): Promise<TeacherLoginResult> {
  try {
    const res = await fetch('/api/teacher-auth', {
      method: 'POST',
      cache: 'no-store',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'login', password }),
    });
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      return {
        ok: false,
        message:
          'Không kết nối được dịch vụ xác thực (/api/teacher-auth). Hãy kiểm tra cấu hình triển khai máy chủ.',
      };
    }
    const data = await res.json();
    if (res.ok && data?.ok && typeof data?.token === 'string') {
      setTeacherAuthToken(data.token, Number(data.expiresAt || 0));
      return {
        ok: true,
        token: data.token,
        expiresAt: Number(data.expiresAt || 0),
      };
    }
    return {
      ok: false,
      needsSetup: Boolean(data?.needsSetup),
      platform: data?.platform,
      message: data?.message || 'Mật khẩu giáo viên không chính xác.',
    };
  } catch {
    return {
      ok: false,
      message: 'Không thể kết nối máy chủ xác thực. Vui lòng kiểm tra kết nối mạng.',
    };
  }
}

export async function setupInitialTeacherPassword(password: string): Promise<TeacherLoginResult> {
  try {
    const res = await fetch('/api/teacher-auth', {
      method: 'POST',
      cache: 'no-store',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'setup', password }),
    });
    const data = await res.json();
    if (res.ok && data?.ok && typeof data?.token === 'string') {
      setTeacherAuthToken(data.token, Number(data.expiresAt || 0));
      return {
        ok: true,
        token: data.token,
        expiresAt: Number(data.expiresAt || 0),
      };
    }
    return {
      ok: false,
      message: data?.message || 'Không thể thiết lập mật khẩu giáo viên.',
    };
  } catch {
    return {
      ok: false,
      message: 'Không thể kết nối máy chủ để thiết lập mật khẩu.',
    };
  }
}

export async function logoutTeacher(): Promise<void> {
  clearTeacherAuthToken();
  try {
    await fetch('/api/teacher-auth', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'logout' }),
    });
  } catch {
    // ignore network errors during logout
  }
}
