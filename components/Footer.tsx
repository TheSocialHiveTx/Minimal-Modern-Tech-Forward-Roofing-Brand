
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-slate-100 py-12">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
        <div className="flex items-center space-x-2">
          <div className="w-6 h-6 bg-slate-900 rounded-md flex items-center justify-center">
            <div className="w-3 h-3 border-2 border-white transform rotate-45 -translate-y-0.5"></div>
          </div>
          <span className="text-sm font-bold tracking-tighter text-slate-900 uppercase">ApexRoof</span>
        </div>
        
        <div className="flex space-x-8">
           <a href="#" className="text-[10px] font-bold text-slate-400 uppercase tracking-widest hover:text-slate-900 transition-colors">Privacy</a>
           <a href="#" className="text-[10px] font-bold text-slate-400 uppercase tracking-widest hover:text-slate-900 transition-colors">Terms</a>
           <a href="#" className="text-[10px] font-bold text-slate-400 uppercase tracking-widest hover:text-slate-900 transition-colors">Support</a>
        </div>
        
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
          © 2025 ApexRoof Systems Inc. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
