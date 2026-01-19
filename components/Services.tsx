
import React from 'react';
import { Shield, Zap, Maximize, Ruler } from 'lucide-react';

const services = [
  {
    icon: <Shield className="w-6 h-6" />,
    title: "Armor Shield",
    desc: "Ultra-durable polymers designed to withstand extreme meteorological stress."
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: "Solar Infusion",
    desc: "Seamlessly integrated photovoltaic cells that generate power without compromising aesthetics."
  },
  {
    icon: <Maximize className="w-6 h-6" />,
    title: "Thermal Barrier",
    desc: "Advanced multi-layer insulation that regulates internal climate and lowers energy costs."
  },
  {
    icon: <Ruler className="w-6 h-6" />,
    title: "Precision Mapping",
    desc: "Drone-assisted 3D modeling for exact measurements and zero-waste installation."
  }
];

const Services: React.FC = () => {
  return (
    <section id="services" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-24 reveal-on-scroll">
          <h2 className="text-3xl font-bold text-slate-900 mb-4 tracking-tight">Modular Systems</h2>
          <div className="w-12 h-1 bg-slate-900 mx-auto"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {services.map((service, idx) => (
            <div 
              key={idx} 
              className="group p-10 rounded-3xl border border-slate-100 hover:border-slate-300 hover:shadow-xl hover:shadow-slate-100 transition-all duration-300 reveal-on-scroll"
              style={{ transitionDelay: `${idx * 100}ms` }}
            >
              <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-900 mb-8 group-hover:bg-slate-900 group-hover:text-white transition-colors">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4 tracking-tight">{service.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                {service.desc}
              </p>
              <div className="mt-8 overflow-hidden h-0.5 w-0 bg-slate-900 group-hover:w-full transition-all duration-500"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
