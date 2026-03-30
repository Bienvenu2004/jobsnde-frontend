import React from 'react';
import { Link } from 'react-router-dom';
import { Briefcase } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import UserProfileDropdown from './UserProfileDropdown';

const Navbar: React.FC = () => {
  const { isAuthenticated } = useAuth();
  
  return (
    <nav className="flex items-center justify-between px-8 py-5 bg-card-bg border-b border-slate-100 sticky top-0 z-50 shadow-md transition-all duration-300">
      {/* Logo Section */}
      <Link to="/" className="flex items-center gap-2 group">
        <div className="w-10 h-10 bg-primary-blue rounded-xl flex items-center justify-center group-hover:bg-secondary-blue transition-all duration-300 transform group-hover:rotate-6">
          <Briefcase className="text-white" size={22} />
        </div>
        <span className="text-2xl font-black tracking-tighter text-text-primary">
          Jobs<span className="text-primary-green">Nde</span>
        </span>
      </Link>
      
      {/* Navigation Links - Center */}
      <div className="hidden lg:flex items-center gap-7 text-text-secondary font-bold text-sm uppercase tracking-wider">
        <Link to="/" className="hover:text-primary-blue transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-primary-blue hover:after:w-full after:transition-all">Home</Link>
        <Link to="/jobs" className="hover:text-primary-blue transition-colors">Jobs</Link>
        <Link to="/candidates" className="hover:text-primary-blue transition-colors">Candidates</Link>
        <Link to="/employers" className="hover:text-primary-blue transition-colors">Employers</Link>
        <Link to="/blog" className="hover:text-primary-blue transition-colors">Blog</Link>
        <Link to="/contact" className="hover:text-primary-blue transition-colors">Contact</Link>
      </div>

      {/* Auth Section - Right */}
      <div className="hidden md:flex items-center gap-4">
        {!isAuthenticated ? (
          <>
            <Link 
                to="/login" 
                className="flex items-center gap-2 text-text-primary font-bold text-sm uppercase tracking-wide px-5 py-2.5 rounded-xl hover:bg-slate-50 transition-all border border-transparent hover:border-slate-200"
            >
                <span className="w-2 h-2 bg-primary-blue rounded-full"></span>
                Login
            </Link>
            <Link 
              to="/signup" 
              className="bg-primary-green text-white px-7 py-3 rounded-xl font-extrabold text-sm uppercase tracking-widest hover:bg-accent-green transition-all shadow-lg shadow-green-100 active:transform active:scale-95 flex items-center gap-2"
            >
              Sign Up
            </Link>
          </>
        ) : (
          <div className="flex items-center gap-6">
            <Link to="/dashboard" className="text-text-secondary hover:text-primary-blue transition-colors font-bold text-sm uppercase tracking-wide">
              Dashboard
            </Link>
            <UserProfileDropdown />
          </div>
        )}
      </div>

      {/* Mobile Menu Icon */}
      <div className="lg:hidden text-text-primary p-2 hover:bg-slate-50 rounded-lg cursor-pointer transition-colors">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
        </svg>
      </div>
    </nav>
  );
};

export default Navbar;