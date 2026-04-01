import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, RefreshCw } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { authService } from '../../services/authService';
import { useAuth } from '../../context/AuthContext';
import { isDeviceTrusted } from '../../utils/deviceTrust';
import { UserRole } from '../../interfaces/auth';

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
        <div className="w-full">
            <header className="mb-8">
                <h2 className="text-3xl font-extrabold text-text-primary tracking-tight mb-2">
                    Welcome back
                </h2>
                <p className="text-text-secondary text-sm font-medium">
                    Welcome back! Please enter your details.
                </p>
            </header>

            <form onSubmit={handleSubmit} className="space-y-6">
                {error && (
                    <div className="p-4 bg-red-50 border border-red-100 text-red-600 text-sm rounded-xl font-bold flex items-center gap-2 animate-pulse">
                        <span className="w-2 h-2 bg-red-600 rounded-full"></span>
                        {error}
                    </div>
                )}

                <div className="space-y-2">
                    <label className="block text-sm font-bold text-text-primary ml-1">
                        Email
                    </label>
                    <div className="relative group">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary-green transition-colors" size={20} />
                        <input 
                            type="email" required
                            className="w-full pl-12 pr-4 py-3 border border-slate-200 rounded-xl focus:bg-white focus:border-primary-green focus:ring-4 focus:ring-primary-green/20 outline-none transition-all text-text-primary font-medium placeholder:text-text-muted/60"
                            placeholder="Enter your email"
                            value={formData.email}
                            onChange={(e) => setFormData({...formData, email: e.target.value})}
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="block text-sm font-bold text-text-primary ml-1">
                        Password
                    </label>
                    <div className="relative group">
                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary-green transition-colors" size={20} />
                        <input 
                            type={showPassword ? "text" : "password"} required
                            className="w-full pl-12 pr-12 py-3 border border-slate-200 rounded-xl focus:bg-white focus:border-primary-green focus:ring-4 focus:ring-primary-green/20 outline-none transition-all text-text-primary font-medium placeholder:text-text-muted/60"
                            placeholder="Password"
                            value={formData.password}
                            onChange={(e) => setFormData({...formData, password: e.target.value})}
                        />
                        <button 
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-text-primary transition-colors focus:outline-none"
                        >
                            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                        </button>
                    </div>
                </div>

                <div className="flex items-center justify-between py-1">
                    <label className="flex items-center gap-2 group cursor-pointer group-focus-within:ring-2">
                        <input 
                            type="checkbox" 
                            className="w-4 h-4 rounded border-slate-300 text-primary-green focus:ring-primary-green cursor-pointer"
                            checked={formData.rememberMe}
                            onChange={(e) => setFormData({...formData, rememberMe: e.target.checked})}
                        />
                        <span className="text-text-secondary font-medium text-sm">Remember me</span>
                    </label>
                    
                    <Link to="/forgot-password" title="sm" className="text-primary-blue font-bold text-sm hover:underline hover:text-secondary-blue transition-colors">Forgot password</Link>
                </div>

                <div className="flex flex-col gap-4 mt-2">
                    <button 
                        disabled={loading} 
                        className="w-full bg-primary-blue hover:bg-secondary-blue text-white font-bold text-md py-3.5 rounded-xl shadow-md transition-all active:transform active:scale-[0.98] flex items-center justify-center gap-2 group disabled:opacity-70 disabled:grayscale"
                    >
                        {loading ? <RefreshCw className="animate-spin" size={20} /> : "Login"}
                    </button>
                    
                    {/* Dummy SSO Button matching reference image */}
                    <button 
                        type="button" 
                        title="SSO integration coming soon"
                        className="w-full bg-white border border-slate-200 hover:bg-slate-50 text-text-primary font-bold text-md py-3.5 rounded-xl transition-all shadow-sm flex items-center justify-center gap-2"
                    >
                        <svg className="w-5 h-5" viewBox="0 0 24 24">
                            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                            <path d="M1 1h22v22H1z" fill="none"/>
                        </svg>
                        Sign in with Google
                    </button>
                </div>
            </form>

            <div className="mt-8 text-center text-text-secondary font-medium text-sm">
                Don't have an account? {' '}
                <Link to="/signup" className="text-primary-blue font-bold hover:underline transition-all">Sign up for free</Link>
            </div>
        </div>
    );
};

export default LoginForm;
