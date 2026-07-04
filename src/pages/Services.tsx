import React from 'react';
import { motion } from 'motion/react';
import { SERVICES } from '../data/mockData';
import { SectionHeading } from '../components/SectionHeading';
import { ServiceCard } from '../components/ServiceCard';
import { LucideIcon } from '../components/Icons';

export const Services: React.FC = () => {
  return (
    <div className="pt-24 bg-slate-50/20 min-h-screen">
      {/* Page Header Banner */}
      <section className="relative py-24 bg-slate-950/85 backdrop-blur-md overflow-hidden text-center border-b border-white/10">
        <div className="absolute inset-0 opacity-15">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100">
            <defs>
              <pattern id="dotGrid" width="20" height="20" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1.5" fill="currentColor" className="text-white" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#dotGrid)" />
          </svg>
        </div>
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl font-extrabold text-white tracking-tight"
          >
            Logistics & Transport Services
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg text-slate-300 mt-4 max-w-3xl mx-auto leading-relaxed"
          >
            Providing premium end-to-end cargo distribution, specialized warehousing, cold-chains, and international regulatory clearing.
          </motion.p>
        </div>
      </section>

      {/* Services Grid Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Comprehensive Freight Solutions"
            subtitle="Click 'Learn More' on any service card below to view detailed operation parameters, climate ratings, and custom capabilities."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service, idx) => (
              <ServiceCard key={service.id} service={service} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* Corporate Capabilities Feature Panel */}
      <section className="py-20 bg-slate-950/85 backdrop-blur-md text-white border-y border-white/10 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <span className="text-sm font-bold text-blue-500 uppercase tracking-widest">Enterprise Support Networks</span>
              <h3 className="text-3xl md:text-4xl font-extrabold tracking-tight">Heavy Logistics Infrastructure</h3>
              <p className="text-slate-400 leading-relaxed text-sm md:text-base">
                For major supply-chain clients, we provide integrated APIs, specialized cargo handlers, dedicated account management teams, and customizable standard operating protocols.
              </p>
              
              <ul className="space-y-4 pt-2">
                {[
                  { title: 'Hazmat-Certified Operations', desc: 'Our personnel are thoroughly certified under national hazardous transport regulations.' },
                  { title: 'Custom API ERP Synch', desc: 'Sync our real-time shipment GPS telematics directly into your existing warehouse ERP system.' },
                  { title: 'Dedicated Security Guarding', desc: 'Active high-value shipment protocols featuring armed transit protection options.' }
                ].map((cap, idx) => (
                  <li key={idx} className="flex items-start">
                    <span className="text-blue-500 mt-1 mr-3 flex-shrink-0">
                      <LucideIcon name="CheckCircle" size={18} className="fill-blue-500/10" />
                    </span>
                    <div>
                      <span className="block font-bold text-white text-sm md:text-base">{cap.title}</span>
                      <span className="text-xs text-slate-400">{cap.desc}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

              {/* Custom Visual Checklist Grid */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { title: 'Temperature Control', icon: 'Shield', label: 'Thermostatic telemetry' },
                { title: 'Active Route Optimization', icon: 'Cpu', label: 'AI dispatch pathing' },
                { title: 'Customs Clearance Support', icon: 'Globe', label: 'Global trade clearance' },
                { title: 'Cross-Docking Networks', icon: 'Warehouse', label: 'Zero-delay transfers' }
              ].map((item, idx) => (
                <div key={idx} className="glass-panel-dark rounded-2xl p-6 space-y-3 hover:bg-slate-900/60 hover:shadow-lg hover:border-white/15 transition-all duration-300">
                  <div className="h-10 w-10 bg-blue-600/10 text-blue-400 rounded-lg flex items-center justify-center">
                    <LucideIcon name={item.icon} size={20} />
                  </div>
                  <h4 className="font-bold text-white">{item.title}</h4>
                  <p className="text-xs text-slate-400">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
