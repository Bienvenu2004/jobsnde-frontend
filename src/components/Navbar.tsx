import React from 'react';
import { Link } from 'react-router-dom';
import { Briefcase } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import UserProfileDropdown from './UserProfileDropdown';

const Navbar: React.FC = () => {
  const { isAuthenticated } = useAuth();
  return (
    <nav className="flex items-center justify-between px-8 py-4 bg-white border-b border-slate-100 sticky top-0 z-50 shadow-sm">
      {/* Logo Section */}
      <Link to="/" className="flex items-center gap-2 group">
        <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center group-hover:bg-primary-dark transition-colors">
          <Briefcase className="text-white" size={24} />
        </div>
        <span className="text-xl font-black tracking-tighter text-slate-800 uppercase">
          Jobs<span className="text-primary">Nde</span>
        </span>
      </Link>
      
      {/* Navigation Links */}
      <div className="hidden md:flex items-center gap-8 text-slate-600 font-bold text-sm uppercase tracking-wide">
        <Link to="/" className="hover:text-primary transition-colors">Find A Job</Link>
        <Link to="/post-job" className="hover:text-primary transition-colors">Post A Job</Link>
        
        {!isAuthenticated ? (
          <>
            <Link to="/login" className="text-slate-800 hover:text-primary transition-colors">Sign In</Link>
            <Link 
              to="/signup" 
              className="bg-primary text-white px-6 py-2.5 rounded-lg hover:bg-primary-dark transition-all shadow-lg shadow-blue-100 active:transform active:scale-95"
            >
              Register
            </Link>
          </>
        ) : (
          <div className="flex items-center gap-6">
            <Link to="/dashboard" className="text-slate-600 hover:text-primary transition-colors font-bold text-sm uppercase tracking-wide">
              Dashboard
            </Link>
            <UserProfileDropdown />
          </div>
        )}
      </div>

      {/* Mobile Menu Icon (Placeholder for now) */}
      <div className="md:hidden text-slate-800">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
        </svg>
      </div>
    </nav>
  );
};

export default Navbar;