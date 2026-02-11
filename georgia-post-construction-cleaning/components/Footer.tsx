
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 py-12 px-4 sm:px-6 lg:px-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center">
        <div className="flex items-center space-x-3 mb-8 md:mb-0">
          <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center text-white font-bold shrink-0">GA</div>
          <span className="text-white font-bold text-lg tracking-tight">Georgia Post Construction Cleaning</span>
        </div>
        
        <div className="flex space-x-8 mb-8 md:mb-0">
          <a href="#home" className="hover:text-white transition-colors">Home</a>
          <a href="#services" className="hover:text-white transition-colors">Services</a>
          <a href="#about" className="hover:text-white transition-colors">About</a>
          <a href="#contact" className="hover:text-white transition-colors">Contact</a>
        </div>

        <div className="text-center md:text-right">
          <p className="text-white font-bold text-lg mb-1">470-272-6552</p>
          <p className="text-xs">© {new Date().getFullYear()} Georgia Post Construction Cleaning. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
