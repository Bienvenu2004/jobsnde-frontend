import React, { useState } from 'react';
import {
    Mail, Lock, Briefcase, User, Check,
    ArrowRight, UserPlus, Loader2
} from 'lucide-react';
import { authService } from '../services/authService';
import { UserRole, VerificationType } from '../interfaces/auth';
import { Link, useNavigate } from 'react-router-dom';
import VerifyCode from '../components/VerifyCode';

// ── Password strength helper ──────────────────────────────────────────────────
const getStrength = (pw: string): 0 | 1 | 2 | 3 | 4 => {
    if (!pw) return 0;
    let score = 0;
    if (pw.length >= 8) score++;
    if (/[A-Z]/.test(pw)) score++;
    if (/[0-9]/.test(pw)) score++;
    if (/[^A-Za-z0-9]/.test(pw)) score++;
    return score as 0 | 1 | 2 | 3 | 4;
};
const strengthLabel = ['', 'Weak', 'Fair', 'Good', 'Strong'];
const strengthColor = ['', 'bg-red-400', 'bg-amber-400', 'bg-blue-400', 'bg-green-400'];

const Register = () => {
    const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        role: UserRole.RECRUITER
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const pwStrength = getStrength(formData.password);

    // ── Step handlers — logic unchanged ──────────────────────────────────────
    const nextStep = () => setStep((s) => (s + 1) as 1 | 2 | 3 | 4);
    const prevStep = () => setStep((s) => (s - 1) as 1 | 2 | 3 | 4);

    const handleInit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            await authService.requestEmailVerification(formData.email);
            nextStep();
        } catch (err: any) {
            setError(err.response?.data?.message || 'Error sending code');
        }
        setLoading(false);
    };

    const handleFinalize = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            await authService.register({
                email: formData.email,
                password: formData.password,
                role: formData.role
            });
            navigate('/login');
        } catch (err: any) {
            setError(err.response?.data?.message || 'Registration failed');
        }
        setLoading(false);
    };
    // ─────────────────────────────────────────────────────────────────────────

    const stepTitles = {
        1: 'Choose account type',
        2: 'Create your account',
        3: 'Verify your email',
        4: 'Set your password',
    };
    const stepSubs = {
        1: "Select how you'll be using Jobsnde",
        2: 'Enter your email to get started',
        3: `We sent a 6-digit code to ${formData.email}`,
        4: 'Almost there — secure your account',
    };

    return (
        // ── Page wrapper ─────────────────────────────────────────────────────
        <div className="min-h-screen bg-bg-light flex items-center justify-center px-4 py-12">
            <div className="w-full max-w-md">

                {/* ── Card ─────────────────────────────────────────────────── */}
                <div className="bg-card-bg rounded-2xl border border-slate-200 shadow-lg overflow-hidden">

                    {/* ── Progress bar ─────────────────────────────────────── */}
                    <div className="h-[3px] w-full bg-slate-100">
                        <div
                            className="h-full bg-primary-blue transition-all duration-500 ease-out"
                            style={{ width: `${(step / 4) * 100}%` }}
                        />
                    </div>

                    <div className="px-8 py-10">

                        {/* ── Logo ─────────────────────────────────────────── */}
                        <div className="flex items-center gap-2.5 mb-8">
                            <div className="w-9 h-9 rounded-xl bg-primary-blue flex items-center justify-center flex-shrink-0">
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

                        {/* ── Step dots ────────────────────────────────────── */}
                        <div className="flex gap-1.5 mb-5">
                            {([1, 2, 3, 4] as const).map((n) => (
                                <div
                                    key={n}
                                    className={`flex-1 h-[3px] rounded-full transition-all duration-300 ${
                                        n < step
                                            ? 'bg-primary-blue'
                                            : n === step
                                            ? 'bg-blue-300'
                                            : 'bg-slate-200'
                                    }`}
                                />
                            ))}
                        </div>

                        {/* ── Step badge + heading ──────────────────────────── */}
                        <div className="flex items-center gap-2 mb-2">
                            <span className="w-5 h-5 rounded-full bg-primary-blue text-white
                                             text-[11px] font-bold flex items-center justify-center flex-shrink-0"
                                style={{ fontFamily: 'var(--font-display, Sora, sans-serif)' }}>
                                {step}
                            </span>
                            <span className="text-[11px] text-text-muted uppercase tracking-widest font-medium">
                                Step {step} of 4
                            </span>
                        </div>

                        <h1
                            className="text-[20px] font-bold text-text-primary tracking-tight mb-1"
                            style={{ fontFamily: 'var(--font-display, Sora, sans-serif)' }}
                        >
                            {stepTitles[step]}
                        </h1>
                        <p className="text-[13px] text-text-secondary mb-6">
                            {stepSubs[step]}
                        </p>

                        {/* ── Error banner ─────────────────────────────────── */}
                        {error && (
                            <div className="flex items-center gap-2 bg-red-50 border border-red-100
                                            text-red-600 text-sm px-4 py-3 rounded-xl mb-5">
                                <span className="w-1.5 h-1.5 rounded-full bg-red-500 flex-shrink-0" />
                                {error}
                            </div>
                        )}

                        {/* ════════════════════════════════════════════════════
                            STEP 1 — Role selection
                        ════════════════════════════════════════════════════ */}
                        {step === 1 && (
                            <div className="space-y-3">
                                {/* Recruiter card */}
                                <button
                                    type="button"
                                    onClick={() => setFormData({ ...formData, role: UserRole.RECRUITER })}
                                    className={`w-full flex items-center gap-4 p-4 rounded-xl border
                                                text-left transition-all ${
                                        formData.role === UserRole.RECRUITER
                                            ? 'border-primary-blue bg-blue-50'
                                            : 'border-slate-200 bg-slate-50 hover:border-slate-300 hover:bg-white'
                                    }`}
                                >
                                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors ${
                                        formData.role === UserRole.RECRUITER
                                            ? 'bg-primary-blue'
                                            : 'bg-white border border-slate-200'
                                    }`}>
                                        <Briefcase
                                            size={18}
                                            className={formData.role === UserRole.RECRUITER ? 'text-white' : 'text-text-muted'}
                                        />
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-[14px] font-medium text-text-primary mb-0.5">
                                            I'm a Recruiter
                                        </p>
                                        <p className="text-[12px] text-text-secondary">
                                            Post jobs & hire talent
                                        </p>
                                    </div>
                                    {formData.role === UserRole.RECRUITER && (
                                        <div className="w-5 h-5 rounded-full bg-primary-blue flex items-center
                                                        justify-center flex-shrink-0">
                                            <Check size={11} className="text-white" />
                                        </div>
                                    )}
                                </button>

                                {/* Job seeker card */}
                                <button
                                    type="button"
                                    onClick={() => setFormData({ ...formData, role: UserRole.JOB_SEEKER })}
                                    className={`w-full flex items-center gap-4 p-4 rounded-xl border
                                                text-left transition-all ${
                                        formData.role === UserRole.JOB_SEEKER
                                            ? 'border-primary-blue bg-blue-50'
                                            : 'border-slate-200 bg-slate-50 hover:border-slate-300 hover:bg-white'
                                    }`}
                                >
                                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors ${
                                        formData.role === UserRole.JOB_SEEKER
                                            ? 'bg-primary-blue'
                                            : 'bg-white border border-slate-200'
                                    }`}>
                                        <User
                                            size={18}
                                            className={formData.role === UserRole.JOB_SEEKER ? 'text-white' : 'text-text-muted'}
                                        />
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-[14px] font-medium text-text-primary mb-0.5">
                                            I'm a Job Seeker
                                        </p>
                                        <p className="text-[12px] text-text-secondary">
                                            Find your next opportunity
                                        </p>
                                    </div>
                                    {formData.role === UserRole.JOB_SEEKER && (
                                        <div className="w-5 h-5 rounded-full bg-primary-blue flex items-center
                                                        justify-center flex-shrink-0">
                                            <Check size={11} className="text-white" />
                                        </div>
                                    )}
                                </button>

                                <button
                                    type="button"
                                    onClick={nextStep}
                                    className="w-full flex items-center justify-center gap-2
                                               bg-primary-blue hover:bg-secondary-blue text-white
                                               text-sm font-semibold py-3 rounded-xl mt-2
                                               transition-all active:scale-[0.98]"
                                    style={{ fontFamily: 'var(--font-display, Sora, sans-serif)' }}
                                >
                                    Continue <ArrowRight size={16} />
                                </button>
                            </div>
                        )}

                        {/* ════════════════════════════════════════════════════
                            STEP 2 — Email input
                        ════════════════════════════════════════════════════ */}
                        {step === 2 && (
                            <form onSubmit={handleInit} className="space-y-4">
                                <div>
                                    <label className="block text-[13px] font-medium text-text-primary mb-1.5">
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

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full flex items-center justify-center gap-2
                                               bg-primary-blue hover:bg-secondary-blue text-white
                                               text-sm font-semibold py-3 rounded-xl
                                               transition-all active:scale-[0.98]
                                               disabled:opacity-60 disabled:cursor-not-allowed"
                                    style={{ fontFamily: 'var(--font-display, Sora, sans-serif)' }}
                                >
                                    {loading
                                        ? <><Loader2 size={16} className="animate-spin" /> Sending code...</>
                                        : 'Send verification code'
                                    }
                                </button>

                                <button
                                    type="button"
                                    onClick={prevStep}
                                    className="w-full py-2 text-[13px] text-text-secondary
                                               hover:text-primary-blue transition-colors"
                                >
                                    ← Back
                                </button>
                            </form>
                        )}

                        {/* ════════════════════════════════════════════════════
                            STEP 3 — Email verification (your existing component)
                        ════════════════════════════════════════════════════ */}
                        {step === 3 && (
                            <VerifyCode
                                email={formData.email}
                                type={VerificationType.EMAIL_REGISTRATION}
                                onVerified={nextStep}
                                onResend={() => authService.requestEmailVerification(formData.email)}
                            />
                        )}

                        {/* ════════════════════════════════════════════════════
                            STEP 4 — Password
                        ════════════════════════════════════════════════════ */}
                        {step === 4 && (
                            <form onSubmit={handleFinalize} className="space-y-4">
                                <div>
                                    <label className="block text-[13px] font-medium text-text-primary mb-1.5">
                                        Create password
                                    </label>
                                    <div className="relative">
                                        <Lock
                                            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted"
                                            size={16}
                                        />
                                        <input
                                            type="password"
                                            required
                                            minLength={8}
                                            placeholder="Min. 8 characters"
                                            value={formData.password}
                                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                            className="w-full pl-10 pr-4 py-2.5 text-sm
                                                       bg-slate-50 border border-slate-200 rounded-xl
                                                       text-text-primary placeholder:text-text-muted
                                                       focus:outline-none focus:border-primary-blue
                                                       focus:ring-4 focus:ring-blue-100
                                                       focus:bg-white transition-all"
                                        />
                                    </div>

                                    {/* ── Password strength bars ──────────── */}
                                    {formData.password.length > 0 && (
                                        <div className="mt-2">
                                            <div className="flex gap-1 mb-1">
                                                {[1, 2, 3, 4].map((n) => (
                                                    <div
                                                        key={n}
                                                        className={`flex-1 h-[3px] rounded-full transition-all ${
                                                            n <= pwStrength
                                                                ? strengthColor[pwStrength]
                                                                : 'bg-slate-200'
                                                        }`}
                                                    />
                                                ))}
                                            </div>
                                            <p className="text-[12px] text-text-muted">
                                                Strength:{' '}
                                                <span className={`font-medium ${
                                                    pwStrength <= 1 ? 'text-red-500'
                                                    : pwStrength === 2 ? 'text-amber-500'
                                                    : pwStrength === 3 ? 'text-primary-blue'
                                                    : 'text-green-500'
                                                }`}>
                                                    {strengthLabel[pwStrength]}
                                                </span>
                                            </p>
                                        </div>
                                    )}
                                </div>

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full flex items-center justify-center gap-2
                                               bg-primary-blue hover:bg-secondary-blue text-white
                                               text-sm font-semibold py-3 rounded-xl
                                               transition-all active:scale-[0.98]
                                               disabled:opacity-60 disabled:cursor-not-allowed"
                                    style={{ fontFamily: 'var(--font-display, Sora, sans-serif)' }}
                                >
                                    {loading
                                        ? <><Loader2 size={16} className="animate-spin" /> Creating account...</>
                                        : <><UserPlus size={16} /> Complete registration</>
                                    }
                                </button>

                                <button
                                    type="button"
                                    onClick={prevStep}
                                    className="w-full py-2 text-[13px] text-text-secondary
                                               hover:text-primary-blue transition-colors"
                                >
                                    ← Back
                                </button>
                            </form>
                        )}

                        {/* ── Footer ───────────────────────────────────────── */}
                        <p className="mt-7 text-center text-[13px] text-text-secondary">
                            Already have an account?{' '}
                            <Link
                                to="/login"
                                className="text-primary-blue font-medium hover:underline"
                            >
                                Sign in
                            </Link>
                        </p>

                    </div>
                </div>
                {/* ── End card ─────────────────────────────────────────────── */}

            </div>
        </div>
    );
};

export default Register;