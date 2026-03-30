import React, { useState } from 'react';
import { Mail, ShieldCheck, UserPlus, ArrowRight, Lock, Briefcase, User, Check, RefreshCw } from 'lucide-react';
import { authService } from '../services/authService';
import { UserRole, VerificationType } from '../interfaces/auth';
import { Link, useNavigate } from 'react-router-dom';
import VerifyCode from '../components/VerifyCode';

const Register = () => {
    const [step, setStep] = useState(1); // 1: Role, 2: Email, 3: Verify, 4: Password
    const [formData, setFormData] = useState({
        email: '',
        code: '',
        password: '',
        role: UserRole.JOB_SEEKER
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    // Step 1: Role Selection
    const handleRoleSelect = (role: UserRole) => {
        setFormData({ ...formData, role });
    };

    const nextStep = () => setStep(step + 1);
    const prevStep = () => setStep(step - 1);

    // Step 2: Request Email
    const handleInit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            await authService.requestEmailVerification(formData.email);
            nextStep();
        } catch (err: any) {
            setError(err.response?.data?.message || "Error sending code");
        }
        setLoading(false);
    };

    // Step 3: Verified by VerifyCode component
    const handleVerified = () => {
        nextStep();
    };

    // Step 4: Complete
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
            setError(err.response?.data?.message || "Registration failed");
        }
        setLoading(false);
    };

    return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-blue-50 via-white to-slate-50">
            <div className="w-full max-w-sm bg-white rounded-3xl shadow-2xl shadow-blue-100/50 border border-blue-50 overflow-hidden">

                {/* Progress Bar */}
                <div className="h-2 w-full bg-slate-100 flex">
                    <div
                        className="h-full bg-primary transition-all duration-500 ease-out"
                        style={{ width: `${(step / 4) * 100}%` }}
                    ></div>
                </div>

                <div className="p-6">
                    <header className="mb-6 text-center">
                        <div className="inline-flex items-center gap-2 mb-2">
                            <span className="w-5 h-5 rounded-full bg-primary text-white flex items-center justify-center text-[9px] font-bold">{step}</span>
                            <span className="text-slate-400 font-bold uppercase tracking-widest text-[9px]">Step {step} of 4</span>
                        </div>
                        <h1 className="text-2xl font-black text-slate-800 tracking-tighter">
                            {step === 1 && "Account type"}
                            {step === 2 && "Create your account"}
                            {step === 3 && "Verify your email"}
                            {step === 4 && "Set your password"}
                        </h1>
                        <p className="text-slate-500 mt-1 font-medium text-xs">
                            {step === 1 && "Choose the user account type."}
                            {step === 2 && "Enter your email to continue."}
                            {step === 3 && `We've sent a code to ${formData.email}`}
                            {step === 4 && "Almost there! Secure your account."}
                        </p>
                    </header>

                    {error && (
                        <div className="mb-8 p-4 bg-red-50 border border-red-100 text-red-600 text-sm rounded-2xl font-bold">
                            {error}
                        </div>
                    )}

                    {/* STEP 1: ROLE SELECTION */}
                    {step === 1 && (
                        <div className="space-y-4">
                            <div className="flex flex-col gap-3">
                                <button
                                    onClick={() => handleRoleSelect(UserRole.RECRUITER)}
                                    className={`relative p-4 rounded-2xl border-4 transition-all text-left flex items-center gap-4 group ${formData.role === UserRole.RECRUITER ? 'border-primary bg-blue-50/50 shadow-md shadow-blue-100' : 'border-slate-50 bg-slate-50/50 hover:border-slate-200 hover:bg-white'}`}
                                >
                                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${formData.role === UserRole.RECRUITER ? 'bg-primary text-white' : 'bg-white text-slate-400 group-hover:text-primary'}`}>
                                        <Briefcase size={20} />
                                    </div>
                                    <div className="flex-1">
                                        <h3 className={`text-base font-black ${formData.role === UserRole.RECRUITER ? 'text-slate-800' : 'text-slate-600'}`}>I'm a Recruiter</h3>
                                        <p className="text-slate-400 text-[10px] font-medium transition-colors">Employer hiring talent</p>
                                    </div>
                                    {formData.role === UserRole.RECRUITER && (
                                        <div className="text-primary bg-white rounded-full p-1 shadow-sm">
                                            <Check size={14} />
                                        </div>
                                    )}
                                </button>

                                <button
                                    onClick={() => handleRoleSelect(UserRole.JOB_SEEKER)}
                                    className={`relative p-4 rounded-2xl border-4 transition-all text-left flex items-center gap-4 group ${formData.role === UserRole.JOB_SEEKER ? 'border-primary bg-blue-50/50 shadow-md shadow-blue-100' : 'border-slate-50 bg-slate-50/50 hover:border-slate-200 hover:bg-white'}`}
                                >
                                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${formData.role === UserRole.JOB_SEEKER ? 'bg-primary text-white' : 'bg-white text-slate-400 group-hover:text-primary'}`}>
                                        <User size={20} />
                                    </div>
                                    <div className="flex-1">
                                        <h3 className={`text-base font-black ${formData.role === UserRole.JOB_SEEKER ? 'text-slate-800' : 'text-slate-600'}`}>I'm a job seeker</h3>
                                        <p className="text-slate-400 text-[10px] font-medium transition-colors">Candidate looking for jobs</p>
                                    </div>
                                    {formData.role === UserRole.JOB_SEEKER && (
                                        <div className="text-primary bg-white rounded-full p-1 shadow-sm">
                                            <Check size={14} />
                                        </div>
                                    )}
                                </button>
                            </div>
                            <button onClick={nextStep} className="w-full bg-slate-400 hover:bg-primary text-white font-black py-3.5 rounded-xl shadow-lg transition-all active:transform active:scale-95 flex items-center justify-center gap-2">
                                Next <ArrowRight size={18} />
                            </button>
                        </div>
                    )}

                    {/* STEP 2: EMAIL */}
                    {step === 2 && (
                        <form onSubmit={handleInit} className="space-y-6">
                            <div className="relative group">
                                <label className="block text-[0.7rem] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Email *</label>
                                <div className="relative">
                                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                                    <input
                                        type="email" required
                                        className="w-full pl-12 pr-6 py-3.5 bg-slate-50 border-2 border-slate-50 rounded-xl focus:bg-white focus:border-primary focus:ring-4 focus:ring-blue-50/50 outline-none transition-all text-slate-800 font-bold placeholder:text-slate-300"
                                        placeholder="Enter your email address"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    />
                                </div>
                            </div>
                            <div className="flex flex-col gap-3">
                                <button disabled={loading} className="w-full bg-slate-400 hover:bg-primary text-white font-black py-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2">
                                    {loading ? <RefreshCw className="animate-spin" size={20} /> : "Continue With Email"}
                                </button>
                                <button type="button" onClick={prevStep} className="w-full py-2 text-slate-400 font-bold hover:text-primary transition-colors text-sm">Back</button>
                            </div>
                        </form>
                    )}

                    {/* STEP 3: VERIFY */}
                    {step === 3 && (
                        <VerifyCode
                            email={formData.email}
                            type={VerificationType.EMAIL_REGISTRATION}
                            onVerified={handleVerified}
                            onResend={() => authService.requestEmailVerification(formData.email)}
                        />
                    )}

                    {/* STEP 4: PASSWORD */}
                    {step === 4 && (
                        <form onSubmit={handleFinalize} className="space-y-6">
                            <div className="relative group">
                                <label className="block text-[0.7rem] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Secure Password *</label>
                                <div className="relative">
                                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                                    <input
                                        type="password" required minLength={8}
                                        className="w-full pl-12 pr-6 py-3.5 bg-slate-50 border-2 border-slate-50 rounded-xl focus:bg-white focus:border-primary focus:ring-4 focus:ring-blue-50/50 outline-none transition-all text-slate-800 font-bold placeholder:text-slate-300"
                                        placeholder="Min. 8 characters"
                                        value={formData.password}
                                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                    />
                                </div>
                            </div>
                            <button disabled={loading} className="w-full bg-primary hover:bg-primary-dark text-white font-black py-4 rounded-xl shadow-lg shadow-blue-100 flex items-center justify-center gap-2 transition-all active:transform active:scale-95">
                                {loading ? <RefreshCw className="animate-spin" size={20} /> : <><UserPlus size={20} /> Complete Registration</>}
                            </button>
                        </form>
                    )}

                    <div className="mt-8 text-center text-slate-400 font-bold text-sm">
                        Already have an account? <Link to="/login" className="text-primary hover:underline ml-1">Sign In</Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;