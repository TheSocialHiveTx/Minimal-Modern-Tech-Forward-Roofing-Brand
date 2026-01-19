
import React, { useState } from 'react';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Project inquiry received. Our engineers will review your request.");
  };

  return (
    <section id="contact" className="py-32 bg-white">
      <div className="max-w-3xl mx-auto px-6 reveal-on-scroll">
        <div className="text-center mb-16">
          <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-4 block">Initiate</span>
          <h2 className="text-4xl font-bold text-slate-900 mb-4 tracking-tight">Request a Specification</h2>
          <p className="text-slate-500">Enter your project details for a custom drone survey and estimate.</p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Full Name</label>
              <input 
                type="text" 
                required
                className="w-full bg-slate-50 border-none rounded-xl px-6 py-4 focus:ring-2 focus:ring-slate-900 transition-all outline-none"
                placeholder="John Doe"
                value={formState.name}
                onChange={e => setFormState({...formState, name: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Email Address</label>
              <input 
                type="email" 
                required
                className="w-full bg-slate-50 border-none rounded-xl px-6 py-4 focus:ring-2 focus:ring-slate-900 transition-all outline-none"
                placeholder="john@example.com"
                value={formState.email}
                onChange={e => setFormState({...formState, email: e.target.value})}
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Project Parameters</label>
            <textarea 
              rows={4}
              className="w-full bg-slate-50 border-none rounded-xl px-6 py-4 focus:ring-2 focus:ring-slate-900 transition-all outline-none resize-none"
              placeholder="Tell us about your property..."
              value={formState.message}
              onChange={e => setFormState({...formState, message: e.target.value})}
            />
          </div>
          
          <button 
            type="submit"
            className="w-full py-5 bg-slate-900 text-white font-bold uppercase tracking-widest text-xs rounded-xl shadow-xl hover:bg-slate-800 transition-all"
          >
            Deploy Request
          </button>
        </form>
        
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 text-center border-t border-slate-100 pt-16">
           <div>
             <h5 className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">San Francisco</h5>
             <p className="text-sm text-slate-900">42 Tech Plaza, CA 94103</p>
           </div>
           <div>
             <h5 className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">Email</h5>
             <p className="text-sm text-slate-900 underline">hello@apexroof.tech</p>
           </div>
           <div>
             <h5 className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">Connect</h5>
             <p className="text-sm text-slate-900">@apexroof_global</p>
           </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
