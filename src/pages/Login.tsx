import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, Loader2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { authService } from '../services/authService';
import { useAuth } from '../context/AuthContext';
import { isDeviceTrusted } from '../utils/deviceTrust';
import { UserRole } from '../interfaces/auth';

const LoginForm: React.FC = () => {
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        rememberMe: false
    });
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const { login } = useAuth();

    // ── Logic is unchanged ────────────────────────────────────────────────────
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            if (!isDeviceTrusted(formData.email)) {
                const response = await authService.requestDeviceVerification({
                    email: formData.email,
                    password: formData.password
                });
                const deviceId = response.data?.deviceId;
                navigate('/verify-device', {
                    state: {
                        email: formData.email,
                        credentials: { email: formData.email, password: formData.password },
                        rememberMe: formData.rememberMe,
                        deviceId
                    }
                });
                return;
            }

            const response = await authService.login({
                email: formData.email,
                password: formData.password
            });

            if (response.data?.requiresDeviceVerification) {
                navigate('/verify-device', {
                    state: {
                        email: formData.email,
                        credentials: { email: formData.email, password: formData.password },
                        rememberMe: formData.rememberMe,
                        deviceId: response.data?.deviceId
                    }
                });
                return;
            }

            const userRole = response.data?.user?.role || UserRole.JOB_SEEKER;
            await login(formData.email, userRole);

            if (userRole === UserRole.RECRUITER) {
                navigate('/dashboard/recruiter');
            } else {
                navigate('/dashboard/seeker');
            }
        } catch (err: any) {
            setError(err.response?.data?.message || 'Invalid email or password');
        } finally {
            setLoading(false);
        }
    };
    // ─────────────────────────────────────────────────────────────────────────

    return (
        // ── Outer page wrapper — centers the card on screen ──────────────────
        <div className="min-h-screen bg-bg-light flex items-center justify-center px-4 py-12">
            <div className="w-full max-w-md">

                {/* ── Card ───────────────────────────────────────────────────── */}
                <div className="bg-card-bg rounded-2xl border border-slate-200 shadow-lg px-8 py-10">

                    {/* ── Logo ─────────────────────────────────────────────── */}
                    <div className="flex items-center gap-2.5 mb-8">
                        <div className="w-9 h-9 rounded-xl bg-primary-blue flex items-center justify-center flex-shrink-0">
                            {/* Simple briefcase icon in white */}
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                                stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <rect x="2" y="7" width="20" height="14" rx="2" />
                                <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
                                <line x1="12" y1="12" x2="12" y2="16" />
                                <line x1="10" y1="14" x2="14" y2="14" />
                            </svg>
                        </div>
                        <span
                            className="text-text-primary text-[15px] font-bold tracking-tight"
                            style={{ fontFamily: 'var(--font-display, Sora, sans-serif)' }}
                        >
                            Jobs<span className="text-primary-blue">nde</span>
                        </span>
                    </div>

                    {/* ── Heading ──────────────────────────────────────────── */}
                    <h1
                        className="text-[22px] font-bold text-text-primary tracking-tight mb-1"
                        style={{ fontFamily: 'var(--font-display, Sora, sans-serif)' }}
                    >
                        Welcome back
                    </h1>
                    <p className="text-sm text-text-secondary mb-7">
                        Sign in to continue to your dashboard
                    </p>

                    {/* ── Error banner ─────────────────────────────────────── */}
                    {error && (
                        <div className="flex items-center gap-2 bg-red-50 border border-red-100
                                        text-red-600 text-sm px-4 py-3 rounded-xl mb-5">
                            <span className="w-1.5 h-1.5 rounded-full bg-red-500 flex-shrink-0"></span>
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-5">

                        {/* ── Email field ──────────────────────────────────── */}
                        <div className="space-y-1.5">
                            <label className="block text-[13px] font-medium text-text-primary">
                                Email address
                            </label>
                            <div className="relative">
                                <Mail
                                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted"
                                    size={16}
                                />
                                <input
                                    type="email"
                                    required
                                    placeholder="you@example.com"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    className="w-full pl-10 pr-4 py-2.5 text-sm
                                               bg-slate-50 border border-slate-200 rounded-xl
                                               text-text-primary placeholder:text-text-muted
                                               focus:outline-none focus:border-primary-blue
                                               focus:ring-4 focus:ring-blue-100
                                               focus:bg-white transition-all"
                                />
                            </div>
                        </div>

                        {/* ── Password field ───────────────────────────────── */}
                        <div className="space-y-1.5">
                            <label className="block text-[13px] font-medium text-text-primary">
                                Password
                            </label>
                            <div className="relative">
                                <Lock
                                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted"
                                    size={16}
                                />
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    required
                                    placeholder="Enter your password"
                                    value={formData.password}
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                    className="w-full pl-10 pr-11 py-2.5 text-sm
                                               bg-slate-50 border border-slate-200 rounded-xl
                                               text-text-primary placeholder:text-text-muted
                                               focus:outline-none focus:border-primary-blue
                                               focus:ring-4 focus:ring-blue-100
                                               focus:bg-white transition-all"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3.5 top-1/2 -translate-y-1/2
                                               text-text-muted hover:text-text-secondary
                                               transition-colors focus:outline-none"
                                >
                                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                                </button>
                            </div>
                        </div>

                        {/* ── Remember me + Forgot password ────────────────── */}
                        <div className="flex items-center justify-between">
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={formData.rememberMe}
                                    onChange={(e) => setFormData({ ...formData, rememberMe: e.target.checked })}
                                    className="w-3.5 h-3.5 rounded border-slate-300
                                               accent-primary-blue cursor-pointer"
                                />
                                <span className="text-[13px] text-text-secondary">Remember me</span>
                            </label>
                            <Link
                                to="/forgot-password"
                                className="text-[13px] font-medium text-primary-blue
                                           hover:underline transition-colors"
                            >
                                Forgot password?
                            </Link>
                        </div>

                        {/* ── Submit button ────────────────────────────────── */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full flex items-center justify-center gap-2
                                       bg-primary-blue hover:bg-secondary-blue
                                       text-white text-sm font-semibold
                                       py-3 rounded-xl
                                       transition-all active:scale-[0.98]
                                       disabled:opacity-60 disabled:cursor-not-allowed"
                            style={{ fontFamily: 'var(--font-display, Sora, sans-serif)' }}
                        >
                            {loading
                                ? <><Loader2 size={16} className="animate-spin" /> Signing in...</>
                                : 'Sign in'
                            }
                        </button>

                        {/* ── Divider ──────────────────────────────────────── */}
                        <div className="flex items-center gap-3">
                            <div className="flex-1 h-px bg-slate-200"></div>
                            <span className="text-[12px] text-text-muted">or continue with</span>
                            <div className="flex-1 h-px bg-slate-200"></div>
                        </div>

                        {/* ── Google SSO button ────────────────────────────── */}
                        <button
                            type="button"
                            title="SSO integration coming soon"
                            className="w-full flex items-center justify-center gap-2.5
                                       bg-white border border-slate-200
                                       text-text-primary text-sm font-medium
                                       py-3 rounded-xl
                                       hover:bg-slate-50 transition-all"
                        >
                            <svg className="w-4 h-4" viewBox="0 0 24 24">
                                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                            </svg>
                            Sign in with Google
                        </button>

                    </form>

                    {/* ── Footer ───────────────────────────────────────────── */}
                    <p className="mt-7 text-center text-[13px] text-text-secondary">
                        Don't have an account?{' '}
                        <Link
                            to="/signup"
                            className="text-primary-blue font-medium hover:underline"
                        >
                            Create one free
                        </Link>
                    </p>

                </div>
                {/* ── End card ─────────────────────────────────────────────── */}

            </div>
        </div>
    );
};

export default LoginForm;