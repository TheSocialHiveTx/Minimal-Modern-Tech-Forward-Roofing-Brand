
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Year 1', efficiency: 100, cost: 80 },
  { name: 'Year 5', efficiency: 98, cost: 65 },
  { name: 'Year 10', efficiency: 95, cost: 50 },
  { name: 'Year 15', efficiency: 92, cost: 40 },
  { name: 'Year 20', efficiency: 90, cost: 35 },
  { name: 'Year 25', efficiency: 88, cost: 30 },
];

const TechSection: React.FC = () => {
  return (
    <section id="tech" className="py-32 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div className="reveal-on-scroll">
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-4 block">Performance Metrics</span>
            <h2 className="text-4xl font-bold text-slate-900 mb-8 tracking-tight">The Data Advantage</h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Traditional roofs deteriorate exponentially. Apex systems are designed for long-term stability. Our materials retain 88% thermal efficiency even after 25 years of UV exposure.
            </p>
            <div className="space-y-6">
              {[
                { label: 'Thermal Resistance', value: '94%' },
                { label: 'Wind Load Capacity', value: '250mph' },
                { label: 'Recyclability', value: '100%' }
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between border-b border-slate-200 pb-4">
                  <span className="text-sm font-medium text-slate-500 uppercase tracking-widest">{item.label}</span>
                  <span className="text-lg font-bold text-slate-900">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="h-[400px] bg-white p-8 rounded-3xl shadow-xl border border-slate-100 reveal-on-scroll delay-200">
            <div className="flex justify-between items-center mb-8">
               <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400">Longevity Forecast</h4>
               <div className="flex space-x-4">
                 <div className="flex items-center space-x-2">
                   <div className="w-2 h-2 rounded-full bg-slate-900"></div>
                   <span className="text-[10px] font-bold text-slate-600 uppercase">Efficiency</span>
                 </div>
                 <div className="flex items-center space-x-2">
                   <div className="w-2 h-2 rounded-full bg-slate-300"></div>
                   <span className="text-[10px] font-bold text-slate-600 uppercase">Maintenance</span>
                 </div>
               </div>
            </div>
            <ResponsiveContainer width="100%" height="85%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorEff" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0f172a" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#0f172a" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" fontSize={10} axisLine={false} tickLine={false} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                  labelStyle={{ fontWeight: 'bold' }}
                />
                <Area type="monotone" dataKey="efficiency" stroke="#0f172a" strokeWidth={3} fillOpacity={1} fill="url(#colorEff)" />
                <Area type="monotone" dataKey="cost" stroke="#cbd5e1" strokeWidth={2} fillOpacity={0} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechSection;
