import React, { useState, useEffect, useRef } from 'react';
import { ShieldCheck, Mail, RefreshCw } from 'lucide-react';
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
    const [timer, setTimer] = useState(300); // 5 minutes
    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

    useEffect(() => {
        const interval = setInterval(() => {
            setTimer((prev) => (prev > 0 ? prev - 1 : 0));
        }, 1000);
        return () => clearInterval(interval);
    }, []);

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
                alert('Verification code resent!');
            } catch (err) {
                setError('Failed to resend code');
            }
        }
    };

    const formatTime = (seconds: number) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m}:${s < 10 ? '0' : ''}${s}`;
    };

    return (
        <div className="w-full max-w-sm mx-auto p-4 text-center">
            <div className="flex justify-center mb-4">
                <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-primary shadow-inner">
                    <Mail size={24} />
                </div>
            </div>
            
            <h2 className="text-xl font-black text-slate-800 mb-1">
                {type === VerificationType.PASSWORD_RESET ? 'PASSWORD RESET CODE' : 'VERIFICATION CODE'}
            </h2>
            <p className="text-slate-500 text-xs mb-6 leading-relaxed">
                A verification code has been sent to <br />
                <span className="font-bold text-slate-700">{email}</span><br />
                Please check your inbox and enter the code below.
            </p>

            {error && (
                <div className="mb-6 p-3 bg-red-50 border border-red-100 text-red-600 text-xs rounded-lg font-medium">
                    {error}
                </div>
            )}

            <div className="flex justify-between gap-2 mb-8">
                {code.map((digit, idx) => (
                    <input
                        key={idx}
                        ref={(el) => { inputRefs.current[idx] = el; }}
                        type="text"
                        maxLength={1}
                        value={digit}
                        onChange={(e) => handleChange(idx, e.target.value)}
                        onKeyDown={(e) => handleKeyDown(idx, e)}
                        className="w-12 h-16 text-center text-2xl font-bold bg-slate-50 border-2 border-slate-100 rounded-xl focus:border-primary focus:bg-white focus:ring-4 focus:ring-blue-50 outline-none transition-all"
                    />
                ))}
            </div>

            <button
                onClick={handleVerify}
                disabled={loading}
                className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-4 rounded-xl shadow-xl shadow-blue-100 transition-all active:transform active:scale-95 flex items-center justify-center gap-2"
            >
                {loading ? <RefreshCw className="animate-spin" size={20} /> : 'Verify'}
            </button>

            <div className="mt-8 pt-6 border-t border-slate-50">
                <p className="text-slate-400 text-sm">
                    Didn't receive an email? {' '}
                    <button 
                        onClick={handleResendClick}
                        className="text-primary font-bold hover:underline disabled:opacity-50"
                        disabled={timer > 240}
                    >
                        Resend Code
                    </button>
                </p>
                <p className="text-slate-300 text-xs mt-2 uppercase tracking-widest font-bold">
                    Expires in {formatTime(timer)}
                </p>
            </div>
        </div>
    );
};

export default VerifyCode;
