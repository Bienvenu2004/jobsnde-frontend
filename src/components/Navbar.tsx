import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Briefcase, 
  Home, 
  Users, 
  FileText, 
  Rss, 
  Mail, 
  Menu,
  Bell,
  User,
  LayoutDashboard
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
// Assuming UserProfileDropdown is the wrapper for the avatar/menu
import UserProfileDropdown from './UserProfileDropdown';

const Navbar: React.FC = () => {
  const { isAuthenticated, user } = useAuth(); // Assuming 'user' contains email/role
  const location = useLocation();

  const isActive = (path: string) => {
    if (path === '/dashboard') {
      return location.pathname.startsWith('/dashboard');
    }
    return location.pathname === path;
  };

  const navItemClasses = (path: string) => `
    flex flex-col items-center justify-center min-w-[64px] h-full gap-1 group transition-colors duration-200
    ${isActive(path) ? 'text-text-primary border-b-2 border-text-primary' : 'text-text-secondary hover:text-text-primary'}
  `;

  return (
    <nav className="bg-card-bg border-b border-slate-200 sticky top-0 z-50 px-4 md:px-8">
      <div className="max-w-7xl mx-auto flex items-center justify-between h-[64px] pr-0 sm:pr-2">
        
        {/* Left & Center sections remain the same... */}
        <div className="flex items-center gap-2">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary-blue rounded-sm flex items-center justify-center">
              <Briefcase className="text-white" size={18} />
            </div>
            <span className="text-xl font-display font-bold tracking-tight text-text-primary hidden sm:block">
              Jobs<span className="text-primary-blue">Nde</span>
            </span>
          </Link>
        </div>

        <div className="hidden lg:flex items-center h-full">
           {/* Navigation Links (Home, Jobs, etc.) */}
           <Link to="/" className={navItemClasses('/')}><Home size={22}/><span className="text-[11px]">Home</span></Link>
           <Link to="/jobs" className={navItemClasses('/jobs')}><Briefcase size={22}/><span className="text-[11px]">Jobs</span></Link>
           {isAuthenticated && (
             <Link to="/dashboard" className={navItemClasses('/dashboard')}>
               <LayoutDashboard size={22}/>
               <span className="text-[11px]">Dashboard</span>
             </Link>
           )}
        </div>

        {/* Refactored Right Corner */}
        <div className="flex items-center gap-6">
          {!isAuthenticated ? (
            <div className="flex items-center gap-2">
              <Link to="/login" className="text-text-secondary font-bold text-sm px-4 py-2 hover:bg-slate-100 rounded-full">Login</Link>
              <Link to="/signup" className="border border-primary-blue text-primary-blue px-5 py-1.5 rounded-full font-bold text-sm">Sign in</Link>
            </div>
          ) : (
            <div className="flex items-center gap-5">
              {/* Notification Bell */}
              <button className="text-text-secondary hover:text-text-primary transition-colors relative">
                <Bell size={24} strokeWidth={1.5} />
                {/* Optional dot if you want to indicate new alerts */}
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-text-secondary rounded-full"></span>
              </button>

              {/* User Identity Section */}
              <div className="flex items-center gap-3">
                <div className="hidden md:flex flex-col items-end">
                  <span className="text-sm font-bold text-text-primary leading-tight">
                    {user?.email || 'kidsglory1@gmail.com'}
                  </span>
                  <span className="text-xs text-text-secondary leading-tight">
                    {user?.role || 'Recruiter'}
                  </span>
                </div>
                
                {/* Avatar / Dropdown */}
                <div className="relative">
                   <UserProfileDropdown />
                </div>
              </div>
            </div>
          )}

          <div className="lg:hidden text-text-secondary p-1">
            <Menu size={24} />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;