import React, { useState } from 'react';
import { Mail, Lock, User, Briefcase, RefreshCw, Eye, EyeOff } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { authService } from '../../services/authService';
import { UserRole, VerificationType } from '../../interfaces/auth';
import VerifyCode from '../VerifyCode';

const SignupForm: React.FC = () => {
    const [step, setStep] = useState(1); // 1: Info Form, 2: Verification
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        password: '',
        confirmPassword: '',
        role: UserRole.JOB_SEEKER
    });
    
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSignupSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (formData.password !== formData.confirmPassword) {
            setError("Passwords do not match");
            return;
        }

        if (formData.password.length < 8) {
            setError("Password must be at least 8 characters");
            return;
        }

        setLoading(true);
        try {
            // Trigger the email verification code
            await authService.requestEmailVerification(formData.email);
            setStep(2); // Move to verification step
        } catch (err: any) {
            setError(err.response?.data?.message || "Error sending verification code");
        } finally {
            setLoading(false);
        }
    };

    const handleVerified = async () => {
        setLoading(true);
        setError('');
        try {
            // Once verified, finalize registration
            await authService.register({
                email: formData.email,
                password: formData.password,
                role: formData.role
            });
            navigate('/login');
        } catch (err: any) {
            setError(err.response?.data?.message || "Registration failed");
            setStep(1); // go back if registration fails
        } finally {
            setLoading(false);
        }
    };

    // VERIFICATION STEP UI
    if (step === 2) {
        return (
            <div className="w-full">
                <header className="mb-6">
                    <h2 className="text-2xl font-extrabold text-text-primary mb-2">
                        Verify your email
                    </h2>
                    <p className="text-text-secondary text-sm font-medium">
                        We've sent a 6-digit code to <span className="font-bold text-primary-blue">{formData.email}</span>. Please enter it below.
                    </p>
                </header>
                
                {error && (
                    <div className="p-4 mb-4 bg-red-50 border border-red-100 text-red-600 text-sm rounded-xl font-bold flex items-center gap-2">
                        {error}
                    </div>
                )}
                
                <VerifyCode
                    email={formData.email}
                    type={VerificationType.EMAIL_REGISTRATION}
                    onVerified={handleVerified}
                    onResend={() => authService.requestEmailVerification(formData.email)}
                />
                
                <button 
                    onClick={() => setStep(1)} 
                    className="mt-6 w-full py-2 text-text-secondary font-bold text-sm hover:text-primary-blue transition-colors"
                >
                    Back to registration
                </button>
            </div>
        );
    }

    // MAIN REGISTRATION FORM UI
    return (
        <div className="w-full">
            <header className="mb-8">
                <h2 className="text-3xl font-extrabold text-text-primary tracking-tight mb-2">
                    Create your account
                </h2>
                <p className="text-text-secondary text-sm font-medium">
                    Join the digital job search platform today.
                </p>
            </header>

            <form onSubmit={handleSignupSubmit} className="space-y-5">
                {error && (
                    <div className="p-4 bg-red-50 border border-red-100 text-red-600 text-sm rounded-xl font-bold flex items-center gap-2 animate-pulse">
                         <span className="w-2 h-2 bg-red-600 rounded-full"></span>
                         {error}
                    </div>
                )}

                {/* Role Switcher */}
                <div className="flex p-1 bg-slate-50 border border-slate-100 rounded-xl">
                    <button 
                        type="button"
                        onClick={() => setFormData({...formData, role: UserRole.JOB_SEEKER})}
                        className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg font-bold text-sm transition-all ${formData.role === UserRole.JOB_SEEKER ? 'bg-white text-primary-blue shadow-sm' : 'text-text-muted hover:text-text-primary'}`}
                    >
                        <User size={16} /> Candidate
                    </button>
                    <button 
                        type="button"
                        onClick={() => setFormData({...formData, role: UserRole.RECRUITER})}
                        className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg font-bold text-sm transition-all ${formData.role === UserRole.RECRUITER ? 'bg-white text-primary-green shadow-sm' : 'text-text-muted hover:text-text-primary'}`}
                    >
                        <Briefcase size={16} /> Employer
                    </button>
                </div>

                <div className="space-y-2">
                    <label className="block text-sm font-bold text-text-primary ml-1">Full Name</label>
                    <div className="relative group">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary-blue transition-colors" size={20} />
                        <input 
                            type="text" required
                            className="w-full pl-12 pr-4 py-3 border border-slate-200 rounded-xl focus:bg-white focus:border-primary-blue focus:ring-4 focus:ring-primary-blue/20 outline-none transition-all text-text-primary font-medium placeholder:text-text-muted/60"
                            placeholder="John Doe"
                            value={formData.fullName}
                            onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="block text-sm font-bold text-text-primary ml-1">Email</label>
                    <div className="relative group">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary-blue transition-colors" size={20} />
                        <input 
                            type="email" required
                            className="w-full pl-12 pr-4 py-3 border border-slate-200 rounded-xl focus:bg-white focus:border-primary-blue focus:ring-4 focus:ring-primary-blue/20 outline-none transition-all text-text-primary font-medium placeholder:text-text-muted/60"
                            placeholder="name@example.com"
                            value={formData.email}
                            onChange={(e) => setFormData({...formData, email: e.target.value})}
                        />
                    </div>
                </div>

                {/* Password Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="block text-sm font-bold text-text-primary ml-1">Password</label>
                        <div className="relative group">
                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary-blue transition-colors" size={20} />
                            <input 
                                type={showPassword ? "text" : "password"} required
                                className="w-full pl-11 pr-10 py-3 border border-slate-200 rounded-xl focus:bg-white focus:border-primary-blue focus:ring-4 focus:ring-primary-blue/20 outline-none transition-all text-text-primary font-medium placeholder:text-text-muted/60"
                                placeholder="••••••••"
                                value={formData.password}
                                onChange={(e) => setFormData({...formData, password: e.target.value})}
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="block text-sm font-bold text-text-primary ml-1">Confirm</label>
                        <div className="relative group">
                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary-blue transition-colors" size={20} />
                            <input 
                                type={showPassword ? "text" : "password"} required
                                className="w-full pl-11 pr-10 py-3 border border-slate-200 rounded-xl focus:bg-white focus:border-primary-blue focus:ring-4 focus:ring-primary-blue/20 outline-none transition-all text-text-primary font-medium placeholder:text-text-muted/60"
                                placeholder="••••••••"
                                value={formData.confirmPassword}
                                onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                            />
                            <button 
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-text-primary transition-colors focus:outline-none"
                            >
                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>
                    </div>
                </div>

                <div className="pt-2">
                    <button 
                        disabled={loading} 
                        className="w-full bg-primary-green hover:bg-accent-green text-white font-bold text-md py-3.5 rounded-xl shadow-md transition-all active:transform active:scale-[0.98] flex items-center justify-center gap-2 group disabled:opacity-70 disabled:grayscale"
                    >
                        {loading ? <RefreshCw className="animate-spin" size={20} /> : "Create Account"}
                    </button>
                </div>
            </form>

            <div className="mt-8 text-center text-text-secondary font-medium text-sm">
                Already have an account? {' '}
                <Link to="/login" className="text-primary-blue font-bold hover:underline transition-all">Log in</Link>
            </div>
        </div>
    );
};

export default SignupForm;
