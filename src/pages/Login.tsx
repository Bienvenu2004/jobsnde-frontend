import React, { useState } from 'react';
import { Mail, Lock, LogIn, Eye, EyeOff, RefreshCw } from 'lucide-react';
import { authService } from '../services/authService';
import { Link, useNavigate } from 'react-router-dom';
import { isDeviceTrusted } from '../utils/deviceTrust';
import { useAuth } from '../context/AuthContext';
import { UserRole } from '../interfaces/auth';

const Login = () => {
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

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            // 1. Check if this device is already trusted for this email
            if (!isDeviceTrusted(formData.email)) {
                // Not trusted -> Trigger device verification email
                const response = await authService.requestDeviceVerification({
                    email: formData.email,
                    password: formData.password
                });
                
                // Get deviceId from response
                const deviceId = response.data?.deviceId;
                
                // Redirect to Verification Page
                navigate('/verify-device', { 
                    state: { 
                        email: formData.email, 
                        credentials: { email: formData.email, password: formData.password },
                        rememberMe: formData.rememberMe,
                        deviceId: deviceId
                    } 
                });
                return;
            }

            // 2. If trusted, proceed with normal login
            const response = await authService.login({
                email: formData.email,
                password: formData.password
            });
            
            if (response.data?.requiresDeviceVerification) {
                // Fallback: Backend still requires verification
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

            // 3. Successful login -> Update Auth Context
            const userRole = response.data?.user?.role || UserRole.JOB_SEEKER;
            await login(formData.email, userRole);

            // Redirect to dashboard based on role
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

    return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 relative overflow-hidden font-sans">
            {/* Background blobs based on Screenshot 1 */}
            <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
            <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse delay-700"></div>

            <div className="w-full max-w-sm bg-white/70 backdrop-blur-xl rounded-3xl shadow-[0_32px_64px_-16px_rgba(30,64,175,0.12)] border border-white/50 p-6 relative z-10 transition-all hover:shadow-[0_32px_64px_-16px_rgba(30,64,175,0.18)]">
                
                <header className="mb-6 text-center pointer-events-none">
                    <h1 className="text-2xl font-black text-slate-800 tracking-tighter mb-1">
                        Sign in
                    </h1>
                    <p className="text-slate-500 text-xs font-medium">
                        Sign in to your digital job search platform.
                    </p>
                </header>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {error && (
                        <div className="p-4 bg-red-50 border border-red-100 text-red-600 text-sm rounded-xl font-bold flex items-center gap-2 animate-shake">
                             <span className="w-1.5 h-1.5 bg-red-600 rounded-full"></span>
                             {error}
                        </div>
                    )}

                    <div className="space-y-2">
                        <label className="block text-[0.7rem] font-bold text-slate-400 uppercase tracking-[0.15em] ml-1">
                            Email <span className="text-red-400">*</span>
                        </label>
                        <div className="relative group">
                            <input 
                                type="email" required
                                className="w-full px-5 py-3.5 bg-blue-50/50 border-2 border-transparent rounded-xl focus:bg-white focus:border-primary focus:ring-4 focus:ring-blue-50/50 outline-none transition-all text-slate-800 font-bold placeholder:text-slate-300 text-base"
                                placeholder="name@example.com"
                                value={formData.email}
                                onChange={(e) => setFormData({...formData, email: e.target.value})}
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="block text-[0.7rem] font-bold text-slate-400 uppercase tracking-[0.15em] ml-1">
                            Password <span className="text-red-400">*</span>
                        </label>
                        <div className="relative group">
                            <input 
                                type={showPassword ? "text" : "password"} required
                                className="w-full pl-5 pr-12 py-3.5 bg-blue-50/50 border-2 border-transparent rounded-xl focus:bg-white focus:border-primary focus:ring-4 focus:ring-blue-50/50 outline-none transition-all text-slate-800 font-bold placeholder:text-slate-300 text-base"
                                placeholder="••••••••"
                                value={formData.password}
                                onChange={(e) => setFormData({...formData, password: e.target.value})}
                            />
                            <button 
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-primary transition-colors hover:scale-110 active:scale-90"
                            >
                                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                            </button>
                        </div>
                    </div>

                    <div className="flex items-center justify-between py-1">
                        <label className="flex items-center gap-2 group cursor-pointer">
                            <div className="relative">
                                <input 
                                    type="checkbox" 
                                    className="peer sr-only"
                                    checked={formData.rememberMe}
                                    onChange={(e) => setFormData({...formData, rememberMe: e.target.checked})}
                                />
                                <div className="w-5 h-5 bg-slate-100 border-2 border-slate-200 rounded-md transition-all peer-checked:bg-primary peer-checked:border-primary group-hover:border-primary/50"></div>
                                <svg className="absolute top-0.5 left-0.5 w-4 h-4 text-white opacity-0 peer-checked:opacity-100 transition-opacity pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="4">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                </svg>
                            </div>
                            <span className="text-primary font-bold text-xs tracking-tight group-hover:underline">Keep signed in for 60 days</span>
                        </label>
                        
                        <Link to="/forgot-password" title="sm" className="text-primary font-bold text-xs hover:underline tracking-tight">Forgot password?</Link>
                    </div>

                    <button 
                        disabled={loading} 
                        className="w-full bg-primary hover:bg-primary-dark text-white font-black text-lg py-4 rounded-xl shadow-lg shadow-blue-100 transition-all active:transform active:scale-[0.98] flex items-center justify-center gap-2 group disabled:opacity-70 disabled:grayscale"
                    >
                        {loading ? <RefreshCw className="animate-spin" size={20} /> : "Sign in"}
                    </button>
                </form>

                <div className="mt-8 text-center border-t border-slate-100 pt-6">
                    <p className="text-slate-400 font-bold text-sm">
                        Don't have an account? {' '}
                        <Link to="/signup" className="text-primary font-black hover:underline ml-1">Sign Up</Link>
                    </p>
                </div>
            </div>
            
            {/* Logo/Branding corner based on User prompt */}
            <div className="absolute top-10 left-10 flex items-center gap-2">
                 <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-200">
                    <LogIn size={24} />
                 </div>
                 <span className="text-2xl font-black tracking-tighter text-slate-800 uppercase">Jobs<span className="text-primary">Nde</span></span>
            </div>
        </div>
    );
};

export default Login;
