
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-40 pb-20 lg:pt-56 lg:pb-40 overflow-hidden">
      <div className="absolute top-0 right-0 -z-10 w-1/2 h-full bg-slate-50 opacity-50"></div>
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="reveal-on-scroll">
          <span className="inline-block px-3 py-1 rounded-full bg-slate-100 text-slate-500 text-[10px] font-bold uppercase tracking-widest mb-6">
            Future of Shelter
          </span>
          <h1 className="text-5xl lg:text-7xl font-bold text-slate-900 leading-[1.1] mb-8 tracking-tight">
            Precision <br /> 
            <span className="text-slate-400">Roofing Systems.</span>
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed max-w-lg mb-12">
            Engineered for durability. Designed for aesthetics. We integrate advanced materials and drone-mapped precision to protect what matters most.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="px-10 py-5 bg-slate-900 text-white font-bold uppercase tracking-widest text-xs rounded-lg hover:shadow-2xl hover:-translate-y-1 transition-all">
              Start Project
            </button>
            <button className="px-10 py-5 bg-white border border-slate-200 text-slate-900 font-bold uppercase tracking-widest text-xs rounded-lg hover:bg-slate-50 transition-all">
              Our Materials
            </button>
          </div>
          
          <div className="mt-20 flex items-center space-x-8 opacity-40 grayscale">
             <span className="text-xs font-bold uppercase tracking-widest">ISO Certified</span>
             <span className="text-xs font-bold uppercase tracking-widest">Durable A+</span>
             <span className="text-xs font-bold uppercase tracking-widest">Lead Free</span>
          </div>
        </div>
        
        <div className="relative reveal-on-scroll delay-150">
          <div className="rounded-3xl overflow-hidden shadow-2xl">
            <img 
              src="https://picsum.photos/seed/roof1/1200/1000" 
              alt="Modern Roofing" 
              className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-700"
            />
          </div>
          <div className="absolute -bottom-8 -left-8 bg-white p-8 rounded-2xl shadow-xl max-w-xs border border-slate-100 hidden md:block">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">System Status</span>
            </div>
            <p className="text-sm font-medium text-slate-900">
              "Integrated thermal layers reduced client energy consumption by 24%."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
