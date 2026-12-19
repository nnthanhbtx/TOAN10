import React, { useState, useEffect, useRef } from 'react';
import {
  ShieldCheck,
  Lock,
  Eye,
  EyeOff,
  X,
  AlertCircle,
  Loader2,
  KeyRound,
  Info,
} from 'lucide-react';
import {
  fetchTeacherAuthStatus,
  loginAsTeacher,
  setupInitialTeacherPassword,
  TeacherAuthStatus,
} from '../utils/teacherAuth';

interface TeacherLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const TeacherLoginModal: React.FC<TeacherLoginModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
}) => {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isCheckingStatus, setIsCheckingStatus] = useState(false);
  const [status, setStatus] = useState<TeacherAuthStatus | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setPassword('');
    setConfirmPassword('');
    setErrorMsg('');
    setShowPassword(false);
    setIsCheckingStatus(true);

    fetchTeacherAuthStatus()
      .then((res) => {
        setStatus(res);
        if (res.authenticated) {
          onSuccess();
          onClose();
        }
      })
      .finally(() => {
        setIsCheckingStatus(false);
        window.setTimeout(() => {
          inputRef.current?.focus();
        }, 60);
      });
  }, [isOpen, onClose, onSuccess]);

  if (!isOpen) return null;

  const isLocalFirstRunSetup = Boolean(
    status && status.apiAvailable && status.needsSetup && status.platform === 'node'
  );
  const isVercelUnconfigured = Boolean(
    status && status.needsSetup && status.platform !== 'node'
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!password.trim()) {
      setErrorMsg('Vui lòng nhập mật khẩu giáo viên.');
      return;
    }

    if (isLocalFirstRunSetup) {
      if (password.trim().length < 8) {
        setErrorMsg('Mật khẩu giáo viên cần có tối thiểu 8 ký tự.');
        return;
      }
      if (password !== confirmPassword) {
        setErrorMsg('Mật khẩu xác nhận chưa trùng khớp.');
        return;
      }
      setIsSubmitting(true);
      const res = await setupInitialTeacherPassword(password);
      setIsSubmitting(false);
      if (res.ok) {
        setPassword('');
        setConfirmPassword('');
        onSuccess();
        onClose();
      } else {
        setErrorMsg(res.message || 'Không thể thiết lập mật khẩu.');
      }
      return;
    }

    setIsSubmitting(true);
    const res = await loginAsTeacher(password);
    setIsSubmitting(false);

    if (res.ok) {
      setPassword('');
      onSuccess();
      onClose();
    } else {
      if (res.needsSetup) {
        setStatus((prev) => ({
          configured: false,
          needsSetup: true,
          authenticated: false,
          platform: res.platform || prev?.platform || 'unknown',
          apiAvailable: true,
        }));
      }
      setErrorMsg(res.message || 'Mật khẩu giáo viên không chính xác.');
    }
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="teacher-login-title"
    >
      <div className="bg-[#071126] rounded-2xl max-w-md w-full p-6 shadow-2xl border border-amber-500/40 space-y-5 text-white">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-[#040817] shadow-lg shrink-0">
              <ShieldCheck className="w-6 h-6 stroke-[2.2]" />
            </div>
            <div>
              <h3 id="teacher-login-title" className="text-base sm:text-lg font-extrabold text-white">
                {isLocalFirstRunSetup
                  ? 'Thiết Lập Mật Khẩu Giáo Viên'
                  : 'Đăng Nhập Giao Diện Giáo Viên'}
              </h3>
              <p className="text-xs text-sky-300 mt-0.5">
                {isLocalFirstRunSetup
                  ? 'Khởi tạo mật khẩu quản trị lần đầu trên máy chủ'
                  : 'Mở quyền tạo đề Word/PDF, thống kê chi tiết & cấu hình dữ liệu'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl bg-[#0b1739] text-sky-300 hover:text-white border border-sky-800 transition-colors"
            aria-label="Đóng"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Info banner about student protection */}
        <div className="p-3 rounded-xl bg-[#0b1739] border border-sky-800/80 text-xs text-sky-200 flex items-start gap-2.5 leading-relaxed">
          <Info className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
          <span>
            Khi chưa đăng nhập, ứng dụng luôn mặc định ở{' '}
            <strong className="text-white">Giao diện Học sinh</strong> (chỉ xem lý thuyết & làm bài,
            không thể tạo, sửa hoặc xoá dữ liệu).
          </span>
        </div>

        {isCheckingStatus ? (
          <div className="py-8 flex items-center justify-center gap-2 text-xs text-sky-300">
            <Loader2 className="w-4 h-4 animate-spin text-amber-400" />
            <span>Đang kiểm tra trạng thái xác thực máy chủ...</span>
          </div>
        ) : isVercelUnconfigured ? (
          <div className="space-y-3">
            <div className="p-4 rounded-xl bg-amber-950/50 border border-amber-500/50 text-xs text-amber-100 space-y-2 leading-relaxed">
              <div className="font-bold text-amber-300 flex items-center gap-1.5">
                <KeyRound className="w-4 h-4" />
                <span>Cần cấu hình biến môi trường trên Vercel</span>
              </div>
              <p>
                Để đăng nhập Giáo viên an toàn mà không lộ mật khẩu trong mã nguồn trình duyệt, hãy
                vào <strong>Vercel → Project Settings → Environment Variables</strong>, thêm biến:
              </p>
              <div className="px-3 py-2 rounded-lg bg-[#040817] border border-amber-500/30 font-mono text-[11px] text-amber-200">
                TEACHER_PASSWORD = (mật khẩu giáo viên của bạn)
              </div>
              <p className="text-sky-200/90">
                Sau đó bấm <strong>Redeploy</strong> trên Vercel rồi mở lại mục này để đăng nhập.
              </p>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl bg-[#0b1739] hover:bg-sky-900 text-sky-200 border border-sky-800 text-xs font-bold"
              >
                Đóng
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {errorMsg && (
              <div className="flex items-start gap-2 p-3 rounded-xl bg-rose-950/70 border border-rose-500/50 text-rose-200 text-xs font-semibold">
                <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            <div>
              <label
                htmlFor="teacher-password-input"
                className="block text-xs font-bold text-sky-200 mb-1.5"
              >
                {isLocalFirstRunSetup ? 'Tạo mật khẩu Giáo viên' : 'Mật khẩu Giáo viên'}
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-amber-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="teacher-password-input"
                  ref={inputRef}
                  type={showPassword ? 'text' : 'password'}
                  autoComplete={isLocalFirstRunSetup ? 'new-password' : 'current-password'}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errorMsg) setErrorMsg('');
                  }}
                  placeholder="Nhập mật khẩu giáo viên..."
                  className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-[#0b1739] border border-sky-700 text-sm font-semibold text-white placeholder-sky-400/50 focus:outline-none focus:border-amber-400"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-sky-400 hover:text-white"
                  aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {isLocalFirstRunSetup && (
              <div>
                <label
                  htmlFor="teacher-confirm-password-input"
                  className="block text-xs font-bold text-sky-200 mb-1.5"
                >
                  Xác nhận lại mật khẩu Giáo viên
                </label>
                <input
                  id="teacher-confirm-password-input"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    if (errorMsg) setErrorMsg('');
                  }}
                  placeholder="Nhập lại mật khẩu để xác nhận..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0b1739] border border-sky-700 text-sm font-semibold text-white placeholder-sky-400/50 focus:outline-none focus:border-amber-400"
                />
              </div>
            )}

            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={onClose}
                disabled={isSubmitting}
                className="px-4 py-2.5 rounded-xl text-xs font-semibold text-sky-300 hover:bg-sky-950 transition-colors"
              >
                Quay lại Học sinh
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-black text-[#040817] bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-300 hover:to-orange-300 shadow-lg transition-all disabled:opacity-60"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Đang xác thực...</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4" />
                    <span>{isLocalFirstRunSetup ? 'Lưu & Đăng Nhập' : 'Vào Chế Độ Giáo Viên'}</span>
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
