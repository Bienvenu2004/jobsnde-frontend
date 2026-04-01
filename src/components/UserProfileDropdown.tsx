import React, { useState, useRef, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import { User, Settings, LogOut, ChevronRight, LayoutDashboard } from 'lucide-react';

const UserProfileDropdown: React.FC = () => {
    const { user, logout } = useAuth();
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const navigate = useNavigate();

    // ── Logic unchanged ───────────────────────────────────────────────────────
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleLogout = async () => {
        await logout();
        setIsOpen(false);
        navigate('/');
    };

    if (!user) return null;

    const initials = user.firstName
        ? user.firstName[0].toUpperCase()
        : user.email[0].toUpperCase();
    // ─────────────────────────────────────────────────────────────────────────

    return (
        <div className="relative" ref={dropdownRef}>

            {/* ── Avatar trigger ───────────────────────────────────────────── */}
            <button
                onClick={() => setIsOpen((o) => !o)}
                className="w-9 h-9 rounded-full bg-blue-100 border-2 border-white
                           flex items-center justify-center
                           text-[13px] font-semibold text-primary-blue
                           overflow-hidden ring-1 ring-slate-200
                           hover:ring-primary-blue transition-all focus:outline-none"
            >
                {user.profilePhotoUrl ? (
                    <img
                        src={user.profilePhotoUrl}
                        alt="Profile"
                        className="w-full h-full object-cover"
                    />
                ) : (
                    initials
                )}
            </button>

            {/* ── Dropdown ─────────────────────────────────────────────────── */}
            <div
                className={`absolute right-0 mt-2 w-56
                            bg-card-bg border border-slate-200 rounded-2xl
                            shadow-lg overflow-hidden z-[100]
                            transition-all duration-150 origin-top-right ${
                    isOpen
                        ? 'opacity-100 scale-100 pointer-events-auto'
                        : 'opacity-0 scale-95 pointer-events-none'
                }`}
            >
                {/* ── Header — user info ───────────────────────────────────── */}
                <div className="px-4 py-3.5 border-b border-slate-100">
                    <p className="text-[11px] text-text-muted uppercase tracking-wider mb-2">
                        Signed in as
                    </p>
                    <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center
                                        justify-center text-[12px] font-semibold
                                        text-primary-blue flex-shrink-0">
                            {initials}
                        </div>
                        <div className="min-w-0">
                            <p className="text-[13px] font-medium text-text-primary
                                          truncate leading-tight">
                                {user.email}
                            </p>
                            {user.role && (
                                <p className="text-[11px] text-text-secondary leading-tight mt-0.5">
                                    {user.role === 'RECRUITER' ? 'Recruiter' : 'Job Seeker'}
                                </p>
                            )}
                        </div>
                    </div>
                </div>

                {/* ── Menu items ───────────────────────────────────────────── */}
                <div className="p-1.5">
                    {/* Dashboard */}
                    <Link
                        to="/dashboard"
                        onClick={() => setIsOpen(false)}
                        className="flex items-center gap-2.5 px-2.5 py-2 rounded-xl
                                   text-text-primary hover:bg-slate-50 transition-colors group"
                    >
                        <div className="w-7 h-7 rounded-lg bg-blue-50 flex items-center
                                        justify-center flex-shrink-0">
                            <LayoutDashboard size={14} className="text-primary-blue" />
                        </div>
                        <span className="text-[13px] font-medium flex-1">Dashboard</span>
                        <ChevronRight size={13} className="text-text-muted
                                                           group-hover:text-text-secondary
                                                           transition-colors" />
                    </Link>

                    {/* Profile */}
                    <Link
                        to="/profile"
                        onClick={() => setIsOpen(false)}
                        className="flex items-center gap-2.5 px-2.5 py-2 rounded-xl
                                   text-text-primary hover:bg-slate-50 transition-colors group"
                    >
                        <div className="w-7 h-7 rounded-lg bg-blue-50 flex items-center
                                        justify-center flex-shrink-0">
                            <User size={14} className="text-primary-blue" />
                        </div>
                        <span className="text-[13px] font-medium flex-1">Profile</span>
                        <ChevronRight size={13} className="text-text-muted
                                                           group-hover:text-text-secondary
                                                           transition-colors" />
                    </Link>

                    {/* Settings */}
                    <Link
                        to="/settings"
                        onClick={() => setIsOpen(false)}
                        className="flex items-center gap-2.5 px-2.5 py-2 rounded-xl
                                   text-text-primary hover:bg-slate-50 transition-colors group"
                    >
                        <div className="w-7 h-7 rounded-lg bg-blue-50 flex items-center
                                        justify-center flex-shrink-0">
                            <Settings size={14} className="text-primary-blue" />
                        </div>
                        <span className="text-[13px] font-medium flex-1">Settings</span>
                        <ChevronRight size={13} className="text-text-muted
                                                           group-hover:text-text-secondary
                                                           transition-colors" />
                    </Link>

                    {/* Divider */}
                    <div className="h-px bg-slate-100 my-1 mx-1" />

                    {/* Sign out */}
                    <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl
                                   text-text-primary hover:bg-red-50 transition-colors group"
                    >
                        <div className="w-7 h-7 rounded-lg bg-red-50 flex items-center
                                        justify-center flex-shrink-0">
                            <LogOut size={14} className="text-red-500" />
                        </div>
                        <span className="text-[13px] font-medium flex-1 text-left
                                         group-hover:text-red-600 transition-colors">
                            Sign out
                        </span>
                        <ChevronRight size={13} className="text-text-muted
                                                           group-hover:text-red-400
                                                           transition-colors" />
                    </button>

                </div>
            </div>

        </div>
    );
};

export default UserProfileDropdown;