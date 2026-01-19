
import React from 'react';

interface HeaderProps {
  isScrolled: boolean;
}

const Header: React.FC<HeaderProps> = ({ isScrolled }) => {
  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'glass-nav py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center">
            <div className="w-4 h-4 border-2 border-white transform rotate-45 -translate-y-0.5"></div>
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900 uppercase">ApexRoof</span>
        </div>
        
        <div className="hidden md:flex items-center space-x-12">
          <a href="#services" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors uppercase tracking-widest">Systems</a>
          <a href="#tech" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors uppercase tracking-widest">Innovation</a>
          <a href="#contact" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors uppercase tracking-widest">Contact</a>
        </div>

        <div>
          <a 
            href="#contact" 
            className="px-6 py-2.5 bg-slate-900 text-white text-xs font-bold uppercase tracking-widest rounded-full hover:bg-slate-800 transition-all shadow-lg shadow-slate-200"
          >
            Get Estimate
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Header;
