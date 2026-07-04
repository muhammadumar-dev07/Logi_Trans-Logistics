import React from 'react';
import { motion } from 'motion/react';
import { FLEET } from '../data/mockData';
import { SectionHeading } from '../components/SectionHeading';
import { FleetCard } from '../components/FleetCard';
import { LucideIcon } from '../components/Icons';

export const Fleet: React.FC = () => {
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
            The LogiTrans Fleet
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg text-slate-300 mt-4 max-w-3xl mx-auto leading-relaxed"
          >
            Certified, tech-driven transport units optimized for load weight, thermal stability, and maximum regional range.
          </motion.p>
        </div>
      </section>

      {/* Fleet Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Sleek Commercial Transport Assets"
            subtitle="Explore our actively serviced vehicle configurations. All units undergo regular safety inspections and carry advanced GPS tracking telemetry."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {FLEET.map((vehicle, idx) => (
              <FleetCard key={vehicle.id} vehicle={vehicle} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* Maintenance & Quality Protocols */}
      <section className="py-16 relative z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-panel rounded-3xl p-8 shadow-md flex flex-col md:flex-row items-center gap-8 hover:bg-white/55 transition-all duration-300">
            <div className="h-16 w-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm border border-blue-50">
              <LucideIcon name="ShieldCheck" size={32} className="stroke-2" />
            </div>
            <div>
              <h3 className="text-xl font-extrabold text-slate-950 mb-2">Our Strict Fleet Compliance Safeguards</h3>
              <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                Every truck and sprinter van in the LogiTrans fleet undergoes certified multipoint diagnostic audits every 8,000 miles. We enforce active emission standards, run computerized cabin comfort checks for our drivers, and replace tire configurations quarterly to assure zero transit breakdowns on the road.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
