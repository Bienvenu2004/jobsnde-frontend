import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Settings as SettingsIcon, Bell, Lock, Shield, Eye, Smartphone, Globe, ChevronRight } from 'lucide-react';

const Settings = () => {
    const { user } = useAuth();

    const sections = [
        {
            title: 'Account & Security',
            icon: <Lock className="text-blue-500" size={20} />,
            items: [
                { label: 'Password', description: 'Change your account password', icon: <Shield size={16} /> },
                { label: 'Two-Factor Authentication', description: 'Add an extra layer of security', icon: <Smartphone size={16} />, status: 'Off' },
            ]
        },
        {
            title: 'Notifications',
            icon: <Bell className="text-orange-500" size={20} />,
            items: [
                { label: 'Email Notifications', description: 'Manage job alerts and updates', icon: <Bell size={16} />, status: 'On' },
                { label: 'Push Notifications', description: 'Real-time alerts on your device', icon: <Smartphone size={16} />, status: 'Off' },
            ]
        },
        {
            title: 'Privacy',
            icon: <Shield className="text-green-500" size={20} />,
            items: [
                { label: 'Profile Visibility', description: 'Control who sees your profile', icon: <Eye size={16} />, status: 'Public' },
                { label: 'Search Preferences', description: 'Manage how recruiters find you', icon: <Globe size={16} /> },
            ]
        }
    ];

    return (
        <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 bg-[radial-gradient(circle_at_bottom_right,_var(--tw-gradient-stops))] from-blue-50 via-white to-slate-50">
            <div className="max-w-3xl mx-auto">
                <header className="mb-10">
                    <h1 className="text-3xl font-black text-slate-800 tracking-tighter flex items-center gap-3">
                        <SettingsIcon className="text-primary" size={32} /> Settings
                    </h1>
                    <p className="text-slate-500 font-medium mt-1">Manage your account preferences and security settings.</p>
                </header>

                <div className="space-y-6">
                    {sections.map((section, idx) => (
                        <div key={idx} className="bg-white rounded-3xl p-6 shadow-xl shadow-blue-100/50 border border-blue-50">
                            <h2 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-6 flex items-center gap-2">
                                {section.icon} {section.title}
                            </h2>
                            <div className="space-y-2">
                                {section.items.map((item, itemIdx) => (
                                    <button 
                                        key={itemIdx}
                                        className="w-full group flex items-center justify-between p-4 rounded-2xl hover:bg-slate-50 transition-all text-left"
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-white group-hover:text-primary transition-all">
                                                {item.icon}
                                            </div>
                                            <div>
                                                <p className="text-sm font-black text-slate-700">{item.label}</p>
                                                <p className="text-[11px] font-medium text-slate-400">{item.description}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            {item.status && (
                                                <span className={`px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-widest ${item.status === 'On' || item.status === 'Public' ? 'bg-green-100 text-green-600' : 'bg-slate-100 text-slate-400'}`}>
                                                    {item.status}
                                                </span>
                                            )}
                                            <ChevronRight size={16} className="text-slate-300 group-hover:text-primary transition-colors" />
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-12 text-center">
                    <p className="text-xs text-slate-400 font-medium">Joined JobsNde on {new Date().toLocaleDateString()}</p>
                    <p className="text-[10px] text-slate-300 font-bold uppercase tracking-widest mt-1">v1.0.4-stable</p>
                </div>
            </div>
        </div>
    );
};

export default Settings;
