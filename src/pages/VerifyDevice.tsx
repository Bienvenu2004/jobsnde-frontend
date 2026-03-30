import React, { useState } from 'react';
import { ShieldCheck, ArrowLeft, RefreshCw, Smartphone } from 'lucide-react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { authService } from '../services/authService';
import VerifyCode from '../components/VerifyCode';
import { VerificationType } from '../interfaces/auth';
import { trustDevice } from '../utils/deviceTrust';

const VerifyDevice = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const email = location.state?.email || '';
    const credentials = location.state?.credentials;

    if (!email) {
        navigate('/login');
        return null;
    }

    const handleVerifyDevice = async (verificationCode: string) => {
        const deviceId = location.state?.deviceId;
        await authService.verifyDevice({
            email,
            verificationCode,
            deviceId: deviceId
        });
    };

    const handleVerified = async () => {
        // If the user requested to be remembered, trust this device
        if (location.state?.rememberMe) {
            trustDevice(email);
        }
        navigate('/');
    };

    const handleResend = async () => {
        if (credentials) {
            await authService.requestDeviceVerification(credentials);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-blue-50 via-white to-slate-50">
            <div className="w-full max-w-sm bg-white rounded-3xl shadow-2xl shadow-blue-100/50 border border-blue-50 overflow-hidden">
                <div className="bg-primary p-6 text-white text-center">
                    <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mx-auto mb-3 backdrop-blur-md border border-white/30 rotate-12 shadow-xl">
                        <Smartphone size={24} className="-rotate-12" />
                    </div>
                    <h2 className="text-xl font-black uppercase tracking-tight">New Device Detected</h2>
                    <p className="text-blue-100/80 text-[10px] mt-1 font-medium leading-relaxed">
                        For your security, we've sent a code to verify this device.
                    </p>
                </div>

                <div className="p-6">
                    <VerifyCode 
                        email={email} 
                        type={VerificationType.NEW_DEVICE_LOGIN} 
                        onVerify={handleVerifyDevice}
                        onVerified={handleVerified}
                        onResend={handleResend}
                    />
                    
                    <div className="mt-6 text-center pt-4 border-t border-slate-50">
                        <Link to="/login" className="inline-flex items-center gap-2 text-slate-400 font-bold hover:text-primary transition-colors text-xs">
                            <ArrowLeft size={14} /> Back to Sign In
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default VerifyDevice;
