import React, { useState, useRef, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import { User, Settings, LogOut, ChevronRight } from 'lucide-react';

const UserProfileDropdown: React.FC = () => {
    const { user, logout } = useAuth();
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const navigate = useNavigate();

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

    return (
        <div className="relative" ref={dropdownRef}>
            <button
                onMouseEnter={() => setIsOpen(true)}
                className="flex items-center gap-3 group focus:outline-none"
            >
                <div className="w-10 h-10 rounded-full bg-blue-100 border-2 border-white shadow-sm flex items-center justify-center text-primary font-black overflow-hidden group-hover:border-primary transition-all">
                    {user.profilePhotoUrl ? (
                        <img src={user.profilePhotoUrl} alt="Profile" className="w-full h-full object-cover" />
                    ) : (
                        user.firstName ? user.firstName[0].toUpperCase() : <User size={20} />
                    )}
                </div>
                <div className="hidden lg:block text-left">
                    <p className="text-xs font-black text-slate-800 tracking-tight leading-none mb-1">
                        {user.firstName ? `${user.firstName} ${user.lastName || ''}` : 'My Account'}
                    </p>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">
                        {user.role.replace('_', ' ')}
                    </p>
                </div>
            </button>

            {/* Dropdown Menu */}
            <div
                onMouseLeave={() => setIsOpen(false)}
                className={`absolute right-0 mt-3 w-64 bg-white border border-gray-200 rounded-xl overflow-hidden shadow-[0_10px_25px_-5px_rgba(0,0,0,0.05),0_8px_10px_-6px_rgba(0,0,0,0.04)] hover:shadow-[0_20px_25px_-5px_rgba(0,0,0,0.08),0_15px_15px_-6px_rgba(0,0,0,0.06)] transition-all duration-300 z-[100] origin-top-right ${isOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'}`}
            >
                <div className="px-4 py-4 border-b border-gray-200 bg-gradient-to-r from-blue-700 to-blue-600">
                    <p className="text-[10px] font-medium text-blue-200 uppercase tracking-wider">
                        Signed in as
                    </p>
                    <div className="flex items-center mt-1">
                        <div className="bg-blue-100 text-blue-600 rounded-full w-8 h-8 flex items-center justify-center mr-2 shadow-sm">
                            <User size={14} />
                        </div>
                        <p className="text-sm font-medium text-white truncate hover:after:w-full relative after:absolute after:bottom-[-2px] after:left-0 after:w-0 after:h-px after:bg-blue-300 after:transition-all after:duration-300">
                            {user.email}
                        </p>
                    </div>
                </div>

                <div className="py-1.5">
                    <Link
                        to="/profile"
                        onClick={() => setIsOpen(false)}
                        className="group relative flex items-center px-4 py-2.5 text-sm text-gray-700 hover:bg-blue-50 transition-all duration-200"
                    >
                        <div className="absolute left-0 top-0 h-full w-1 bg-blue-500 rounded-r opacity-0 group-hover:opacity-100 transition-all duration-200 group-hover:scale-y-100 scale-y-80"></div>
                        <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center mr-3 group-hover:bg-blue-200 transition-colors duration-200">
                            <User size={18} className="text-blue-600 group-hover:text-blue-700" />
                        </div>
                        <span className="font-bold text-slate-700 group-hover:text-slate-900">Profile</span>
                        <ChevronRight size={14} className="text-gray-300 ml-auto group-hover:text-blue-500 transition-colors" />
                    </Link>

                    <Link
                        to="/settings"
                        onClick={() => setIsOpen(false)}
                        className="group relative flex items-center px-4 py-2.5 text-sm text-gray-700 hover:bg-blue-50 transition-all duration-200"
                    >
                        <div className="absolute left-0 top-0 h-full w-1 bg-blue-600 rounded-r opacity-0 group-hover:opacity-100 transition-all duration-200 group-hover:scale-y-100 scale-y-80"></div>
                        <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center mr-3 group-hover:bg-blue-200 transition-colors duration-200">
                            <Settings size={18} className="text-blue-600 group-hover:text-blue-700" />
                        </div>
                        <span className="font-bold text-slate-700 group-hover:text-slate-900">Settings</span>
                        <ChevronRight size={14} className="text-gray-300 ml-auto group-hover:text-blue-500 transition-colors" />
                    </Link>

                    <button
                        onClick={handleLogout}
                        className="w-full group relative flex items-center px-4 py-2.5 text-sm text-gray-700 hover:bg-red-50 transition-all duration-200"
                    >
                        <div className="absolute left-0 top-0 h-full w-1 bg-red-500 rounded-r opacity-0 group-hover:opacity-100 transition-all duration-200 group-hover:scale-y-100 scale-y-80"></div>
                        <div className="w-8 h-8 rounded-lg bg-red-100 flex items-center justify-center mr-3 group-hover:bg-red-200 transition-colors duration-200">
                            <LogOut size={18} className="text-red-500 group-hover:text-red-600" />
                        </div>
                        <span className="font-bold text-slate-700 group-hover:text-red-600 text-left">Logout</span>
                        <ChevronRight size={14} className="text-gray-300 ml-auto group-hover:text-red-500 transition-colors" />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default UserProfileDropdown;
