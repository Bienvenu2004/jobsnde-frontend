import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
    LayoutDashboard, 
    Briefcase, 
    FileText, 
    Bookmark, 
    User, 
    Settings, 
    LogOut,
    PlusCircle,
    Users
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { UserRole } from '../../interfaces/auth';

interface SidebarProps {
    isOpen: boolean;
    setIsOpen: (isOpen: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, setIsOpen }) => {
    const { user, logout } = useAuth();
    const role = user?.role;

    const jobSeekerLinks = [
        { name: 'Overview', icon: LayoutDashboard, path: '/dashboard/seeker' },
        { name: 'Browse Jobs', icon: Briefcase, path: '/dashboard/seeker/jobs' },
        { name: 'My Applications', icon: FileText, path: '/dashboard/seeker/applications' },
        { name: 'Saved Jobs', icon: Bookmark, path: '/dashboard/seeker/saved' },
        { name: 'My Profile', icon: User, path: '/profile' },
    ];

    const recruiterLinks = [
        { name: 'Dashboard', path: '/dashboard/recruiter', icon: LayoutDashboard },
        { name: 'Manage Jobs', path: '/dashboard/recruiter/jobs', icon: PlusCircle },
        { name: 'Applicants', path: '/dashboard/recruiter/applicants', icon: Users },
        { name: 'Company Profile', path: '/dashboard/recruiter/profile', icon: Briefcase },
    ];

    const links = role === UserRole.RECRUITER ? recruiterLinks : jobSeekerLinks;

    return (
        <>
            {/* Mobile overlay */}
            {isOpen && (
                <div 
                    className="fixed inset-0 z-20 bg-black/50 lg:hidden"
                    onClick={() => setIsOpen(false)}
                />
            )}

            <aside className={`
                fixed inset-y-0 left-0 z-30 w-64 bg-white border-r border-gray-200 transition-transform duration-300 ease-in-out transform
                ${isOpen ? 'translate-x-0' : '-translate-x-full'}
                lg:translate-x-0 lg:static lg:inset-0
            `}>
                <div className="flex flex-col h-full">
                    {/* Sidebar Header */}
                    <div className="flex items-center justify-center h-16 border-b border-gray-200">
                        <span className="text-xl font-bold text-blue-600">JobsNde</span>
                    </div>

                    {/* Navigation Links */}
                    <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
                        {links.map((link) => (
                            <NavLink
                                key={link.path}
                                to={link.path}
                                className={({ isActive }) => `
                                    flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors
                                    ${isActive 
                                        ? 'bg-blue-50 text-blue-700' 
                                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}
                                `}
                                onClick={() => setIsOpen(false)}
                            >
                                <link.icon className="w-5 h-5 mr-3" />
                                {link.name}
                            </NavLink>
                        ))}
                    </nav>

                    {/* Sidebar Footer */}
                    <div className="p-4 border-t border-gray-200">
                        <NavLink
                            to="/settings"
                            className="flex items-center px-4 py-2 text-sm font-medium text-gray-600 rounded-lg hover:bg-gray-50 hover:text-gray-900"
                        >
                            <Settings className="w-5 h-5 mr-3" />
                            Settings
                        </NavLink>
                        <button
                            onClick={logout}
                            className="flex items-center w-full px-4 py-2 mt-1 text-sm font-medium text-red-600 rounded-lg hover:bg-red-50"
                        >
                            <LogOut className="w-5 h-5 mr-3" />
                            Logout
                        </button>
                    </div>
                </div>
            </aside>
        </>
    );
};

export default Sidebar;
