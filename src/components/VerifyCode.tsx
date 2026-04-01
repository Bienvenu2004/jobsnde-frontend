import React, { useState, useEffect, useRef } from 'react';
import { Loader2 } from 'lucide-react';
import { authService } from '../services/authService';
import { VerificationType } from '../interfaces/auth';

interface VerifyCodeProps {
    email: string;
    type: VerificationType;
    onVerified: () => void;
    onResend?: () => void;
    onVerify?: (code: string) => Promise<void>;
}

const VerifyCode: React.FC<VerifyCodeProps> = ({ email, type, onVerified, onResend, onVerify }) => {
    const [code, setCode] = useState(['', '', '', '', '', '']);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [timer, setTimer] = useState(300);
    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

    useEffect(() => {
        // Auto-focus first input on mount
        inputRefs.current[0]?.focus();

        const interval = setInterval(() => {
            setTimer((prev) => (prev > 0 ? prev - 1 : 0));
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    // ── Logic unchanged ───────────────────────────────────────────────────────
    const handleChange = (index: number, value: string) => {
        if (!/^\d*$/.test(value)) return;
        const newCode = [...code];
        newCode[index] = value.slice(-1);
        setCode(newCode);
        if (value && index < 5) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
        if (e.key === 'Backspace' && !code[index] && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    };

    const handleVerify = async () => {
        const verificationCode = code.join('');
        if (verificationCode.length < 6) {
            setError('Please enter the full 6-digit code');
            return;
        }
        setLoading(true);
        setError('');
        try {
            if (onVerify) {
                await onVerify(verificationCode);
            } else {
                await authService.verifyEmail({
                    email,
                    verificationCode,
                    verificationType: type
                });
            }
            onVerified();
        } catch (err: any) {
            setError(err.response?.data?.message || 'Invalid or expired code');
        } finally {
            setLoading(false);
        }
    };

    const handleResendClick = async () => {
        if (onResend) {
            onResend();
        } else {
            try {
                await authService.resendVerification(email, type);
                setTimer(300);
                setError('');
            } catch {
                setError('Failed to resend code');
            }
        }
    };

    const formatTime = (seconds: number) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m}:${s < 10 ? '0' : ''}${s}`;
    };
    // ─────────────────────────────────────────────────────────────────────────

    return (
        <div className="w-full space-y-4">

            {/* ── Compact hint — no big icon, no repeated heading ────────── */}
            <div className="flex items-start gap-3 bg-blue-50 border border-blue-100
                            rounded-xl px-4 py-3">
                <span className="text-primary-blue mt-0.5 flex-shrink-0">
                    {/* Small inline mail icon */}
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
                        stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="2" y="4" width="20" height="16" rx="2"/>
                        <path d="m2 7 10 7 10-7"/>
                    </svg>
                </span>
                <p className="text-[12px] text-blue-700 leading-relaxed">
                    We sent a code to{' '}
                    <span className="font-semibold">{email}</span>.
                    Check your inbox.
                </p>
            </div>

            {/* ── Error banner ─────────────────────────────────────────────── */}
            {error && (
                <div className="flex items-center gap-2 bg-red-50 border border-red-100
                                text-red-600 text-[12px] px-4 py-2.5 rounded-xl">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 flex-shrink-0" />
                    {error}
                </div>
            )}

            {/* ── OTP inputs — fixed width per box ─────────────────────────── */}
            <div className="flex justify-between gap-1.5">
                {code.map((digit, idx) => (
                    <input
                        key={idx}
                        ref={(el) => { inputRefs.current[idx] = el; }}
                        type="text"
                        inputMode="numeric"
                        maxLength={1}
                        value={digit}
                        onChange={(e) => handleChange(idx, e.target.value)}
                        onKeyDown={(e) => handleKeyDown(idx, e)}
                        className="w-11 h-11 text-center text-lg font-bold
                                   bg-slate-50 border border-slate-200 rounded-xl
                                   text-text-primary
                                   focus:border-primary-blue focus:bg-white
                                   focus:ring-4 focus:ring-blue-100
                                   outline-none transition-all"
                    />
                ))}
            </div>

            {/* ── Verify button ─────────────────────────────────────────────── */}
            <button
                onClick={handleVerify}
                disabled={loading}
                className="w-full flex items-center justify-center gap-2
                           bg-primary-blue hover:bg-secondary-blue text-white
                           text-sm font-semibold py-3 rounded-xl
                           transition-all active:scale-[0.98]
                           disabled:opacity-60 disabled:cursor-not-allowed"
                style={{ fontFamily: 'var(--font-display, Sora, sans-serif)' }}
            >
                {loading
                    ? <><Loader2 size={16} className="animate-spin" /> Verifying...</>
                    : 'Verify email'
                }
            </button>

            {/* ── Resend + timer — compact single line ─────────────────────── */}
            <div className="flex items-center justify-between pt-1">
                <p className="text-[12px] text-text-secondary">
                    Didn't receive it?{' '}
                    <button
                        onClick={handleResendClick}
                        disabled={timer > 240}
                        className="text-primary-blue font-medium hover:underline
                                   disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                        Resend code
                    </button>
                </p>
                <span className="text-[11px] text-text-muted font-medium tabular-nums">
                    {formatTime(timer)}
                </span>
            </div>

        </div>
    );
};

export default VerifyCode;