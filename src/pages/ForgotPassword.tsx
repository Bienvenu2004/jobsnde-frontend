import React, { useState } from 'react';
import { Mail, ArrowLeft, Send } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { authService } from '../services/authService';
import VerifyCode from '../components/VerifyCode';
import { VerificationType } from '../interfaces/auth';

const ForgotPassword = () => {
    const [email, setEmail] = useState('');
    const [step, setStep] = useState(1); // 1: Email, 2: Code, 3: Success redirect
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmitEmail = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            await authService.forgotPassword(email);
            setStep(2);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Failed to send reset code');
        } finally {
            setLoading(false);
        }
    };

    const handleVerified = () => {
        // Redirect to Reset Password page with email as state
        navigate('/reset-password', { state: { email } });
    };

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 bg-[radial-gradient(circle_at_top_left,_var(--tw-gradient-stops))] from-blue-50 via-white to-slate-50">
            <div className="w-full max-w-sm bg-white rounded-3xl shadow-2xl shadow-blue-100/50 border border-blue-50 overflow-hidden relative">
                {/* Background Decoration */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-400/5 rounded-full -ml-16 -mb-16 blur-3xl"></div>

                <div className="p-6">
                    {step === 1 ? (
                        <>
                            <div className="mb-6 text-center">
                                <h1 className="text-2xl font-black text-slate-800 mb-1 tracking-tighter">Reset Your Password</h1>
                                <p className="text-slate-500 text-xs leading-relaxed font-medium">
                                    Lost your password? Enter your email address below, and we'll send you a verification code.
                                </p>
                            </div>

                            {error && (
                                <div className="mb-6 p-4 bg-red-50 border border-red-100 text-red-600 text-sm rounded-xl font-medium">
                                    {error}
                                </div>
                            )}

                            <form onSubmit={handleSubmitEmail} className="space-y-6">
                                <div>
                                    <label className="block text-[0.7rem] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Email *</label>
                                    <div className="relative group">
                                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-primary transition-colors">
                                            <Mail size={18} />
                                        </div>
                                        <input
                                            type="email"
                                            required
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            className="block w-full pl-12 pr-4 py-3.5 bg-slate-50 border-2 border-slate-50 rounded-xl focus:bg-white focus:border-primary focus:ring-4 focus:ring-blue-50/50 outline-none transition-all text-slate-800 font-medium placeholder:text-slate-300"
                                            placeholder="Enter your email address"
                                        />
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full bg-slate-400 hover:bg-primary text-white font-black py-4 rounded-xl shadow-lg shadow-slate-100 hover:shadow-blue-200 transition-all active:transform active:scale-[0.98] flex items-center justify-center gap-2 group"
                                >
                                    {loading ? 'Sending...' : (
                                        <>
                                            Reset Password <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                        </>
                                    )}
                                </button>

                                <div className="text-center pt-2">
                                    <Link to="/login" className="inline-flex items-center gap-2 text-slate-400 font-bold hover:text-primary transition-colors text-xs">
                                        <ArrowLeft size={14} /> Back to Sign In
                                    </Link>
                                </div>
                            </form>
                        </>
                    ) : (
                        <VerifyCode 
                            email={email} 
                            type={VerificationType.PASSWORD_RESET} 
                            onVerified={handleVerified} 
                        />
                    )}
                </div>
            </div>
        </div>
    );
};

export default ForgotPassword;
