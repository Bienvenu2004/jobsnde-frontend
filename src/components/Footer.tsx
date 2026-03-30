import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-primary text-white py-12 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">JOBS<span className="text-blue-200">NDE</span></h2>
          <p className="text-blue-100 mt-2 max-w-xs">Connecting Cameroonian talent with global opportunities.</p>
        </div>
        <div className="flex gap-8 text-sm font-medium">
          <a href="#" className="hover:text-blue-200">About Us</a>
          <a href="#" className="hover:text-blue-200">Privacy Policy</a>
          <a href="#" className="hover:text-blue-200">Contact</a>
        </div>
        <div className="text-sm text-blue-200">
          © {new Date().getFullYear()} — ALL RIGHTS RESERVED
        </div>
      </div>
    </footer>
  );
};

export default Footer;