import React from 'react';
import { Briefcase } from 'lucide-react';
import { Link } from 'react-router-dom';

interface AuthLayoutProps {
    children: React.ReactNode;
    leftTitle?: string;
    leftSubtitle?: string;
    bgImage?: string;
}

const AuthLayout: React.FC<AuthLayoutProps> = ({ 
    children, 
    leftTitle = "Welcome Back", 
    leftSubtitle = "Find Jobs, Employment & Career Opportunities.",
    bgImage = "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=2000"
}) => {
    return (
        <div className="flex min-h-screen bg-bg-light font-sans">
            {/* Left Side (Image & Gradient) - Hidden on mobile */}
            <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden flex-col justify-between p-12">
                {/* Background Image */}
                <div className="absolute inset-0 z-0">
                    <img 
                        src={bgImage} 
                        alt="Background" 
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-primary-blue/90 via-secondary-blue/80 to-primary-green/70 mix-blend-multiply opacity-95"></div>
                </div>

                {/* Left Side Content Overlays */}
                <div className="relative z-10">
                    <Link to="/" className="inline-flex items-center gap-2 group mb-12">
                        <div className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center border border-white/30 transition-all duration-300 transform group-hover:rotate-6">
                            <Briefcase className="text-white" size={22} />
                        </div>
                        <span className="text-2xl font-black tracking-tighter text-white">
                            Jobs<span className="text-accent-green">Nde</span>
                        </span>
                    </Link>
                </div>

                <div className="relative z-10 max-w-lg mb-12">
                     <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4 tracking-tight drop-shadow-md leading-tight">
                        {leftTitle}
                    </h1>
                    <p className="text-white/80 text-lg font-medium">
                        {leftSubtitle}
                    </p>
                </div>

                {/* Decorative Elements */}
                <div className="relative z-10 flex items-center gap-2 text-white/60 text-sm font-medium">
                    <span className="w-8 h-[2px] bg-accent-green/50"></span>
                    Digital Platform Platform
                </div>
            </div>

            {/* Right Side (Form) */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-6 md:p-12 relative overflow-y-auto">
                 {/* Mobile Logo (Visible only on small screens) */}
                <div className="absolute top-6 left-6 lg:hidden">
                    <Link to="/" className="inline-flex items-center gap-2 group">
                        <div className="w-8 h-8 bg-primary-blue rounded-lg flex items-center justify-center transition-all duration-300 transform group-hover:rotate-6">
                            <Briefcase className="text-white" size={18} />
                        </div>
                        <span className="text-xl font-black tracking-tighter text-text-primary">
                            Jobs<span className="text-primary-green">Nde</span>
                        </span>
                    </Link>
                </div>

                <div className="w-full max-w-md bg-white rounded-3xl shadow-xl shadow-slate-200/50 p-8 border border-slate-100 transition-all duration-300">
                    {children}
                </div>
            </div>
        </div>
    );
};

export default AuthLayout;
