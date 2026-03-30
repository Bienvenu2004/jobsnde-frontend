import React, { useState } from 'react';
import { Lock, ShieldCheck, RefreshCw, ArrowRight } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { authService } from '../services/authService';

const ResetPassword = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const email = location.state?.email || '';

    const [formData, setFormData] = useState({
        newPassword: '',
        confirmNewPassword: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);

    if (!email) {
        navigate('/forgot-password');
        return null;
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (formData.newPassword !== formData.confirmNewPassword) {
            setError('Passwords do not match');
            return;
        }

        setLoading(true);
        setError('');
        try {
            await authService.resetPassword({
                email,
                newPassword: formData.newPassword,
                confirmNewPassword: formData.confirmNewPassword
            });
            setSuccess(true);
            setTimeout(() => navigate('/login'), 3000);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Failed to reset password');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-blue-50 via-white to-slate-50">
            <div className="w-full max-w-sm bg-white rounded-3xl shadow-2xl shadow-blue-100/50 border border-blue-50 overflow-hidden">
                <div className="bg-primary p-6 text-white text-center">
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3 backdrop-blur-md border border-white/30">
                        <ShieldCheck size={24} />
                    </div>
                    <h2 className="text-xl font-black uppercase tracking-tight">New Password</h2>
                    <p className="text-blue-100/80 text-[10px] mt-1 font-medium">Create a strong password for your account</p>
                </div>

                <div className="p-6">
                    {success ? (
                        <div className="text-center py-8">
                            <div className="w-20 h-20 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6 scale-110 shadow-lg shadow-green-100">
                                <ShieldCheck size={40} />
                            </div>
                            <h3 className="text-2xl font-black text-slate-800 mb-2">Password Reset!</h3>
                            <p className="text-slate-500 mb-8 font-medium">Your password has been updated successfully. Redirecting you to sign in...</p>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {error && (
                                <div className="p-4 bg-red-50 border border-red-100 text-red-600 text-sm rounded-xl font-medium">
                                    {error}
                                </div>
                            )}

                            <div>
                                <label className="block text-[0.7rem] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">New Password *</label>
                                <div className="relative group">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-primary transition-colors">
                                        <Lock size={18} />
                                    </div>
                                    <input
                                        type="password" required minLength={8}
                                        className="block w-full pl-12 pr-4 py-3.5 bg-slate-50 border-2 border-slate-50 rounded-xl focus:bg-white focus:border-primary focus:ring-4 focus:ring-blue-50/50 outline-none transition-all text-slate-800 font-medium placeholder:text-slate-300"
                                        placeholder="Min. 8 characters"
                                        value={formData.newPassword}
                                        onChange={(e) => setFormData({...formData, newPassword: e.target.value})}
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-[0.7rem] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Confirm New Password *</label>
                                <div className="relative group">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-primary transition-colors">
                                        <Lock size={18} />
                                    </div>
                                    <input
                                        type="password" required
                                        className="block w-full pl-12 pr-4 py-3.5 bg-slate-50 border-2 border-slate-50 rounded-xl focus:bg-white focus:border-primary focus:ring-4 focus:ring-blue-50/50 outline-none transition-all text-slate-800 font-medium placeholder:text-slate-300"
                                        placeholder="Repeat your password"
                                        value={formData.confirmNewPassword}
                                        onChange={(e) => setFormData({...formData, confirmNewPassword: e.target.value})}
                                    />
                                </div>
                            </div>

                            <button
                                disabled={loading}
                                className="w-full bg-primary hover:bg-primary-dark text-white font-black py-4 rounded-xl shadow-lg shadow-blue-100 transition-all active:transform active:scale-[0.98] flex items-center justify-center gap-2 group"
                            >
                                {loading ? <RefreshCw className="animate-spin" size={20} /> : (
                                    <>
                                        Update Password <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                                    </>
                                )}
                            </button>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ResetPassword;
