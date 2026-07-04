import React from 'react';
import { motion } from 'motion/react';
import { FleetVehicle } from '../types';
import { LucideIcon } from './Icons';

interface FleetCardProps {
  vehicle: FleetVehicle;
  index: number;
}

export const FleetCard: React.FC<FleetCardProps> = ({ vehicle, index }) => {
  const getAvailabilityColor = (status: string) => {
    switch (status) {
      case 'Available':
        return 'bg-emerald-50 text-emerald-700 border-emerald-100';
      case 'In Transit':
        return 'bg-amber-50 text-amber-700 border-amber-100';
      case 'Maintenance':
        return 'bg-rose-50 text-rose-700 border-rose-100';
      default:
        return 'bg-slate-50 text-slate-700 border-slate-100';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
      className="glass-panel rounded-3xl overflow-hidden flex flex-col justify-between h-full hover:shadow-xl hover:bg-white/55 transition-all duration-300"
    >
      <div>
        <div className="relative h-56 overflow-hidden bg-slate-150">
          <img
            src={vehicle.imageUrl}
            alt={vehicle.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-4 right-4">
            <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border backdrop-blur-md ${getAvailabilityColor(vehicle.availability)}`}>
              <span className="h-1.5 w-1.5 rounded-full bg-currentColor mr-1.5 inline-block animate-pulse" />
              {vehicle.availability}
            </span>
          </div>
          <div className="absolute bottom-4 left-4 bg-slate-900/75 backdrop-blur-md px-3 py-1 rounded-md text-white text-xs font-medium tracking-wide border border-white/10">
            {vehicle.type}
          </div>
        </div>

        <div className="p-6">
          <h3 className="text-xl font-bold text-slate-950 mb-2">{vehicle.name}</h3>
          <p className="text-slate-600 text-sm leading-relaxed mb-6">{vehicle.description}</p>
          
          <div className="border-t border-slate-200/50 pt-5">
            <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-3">Vehicle Specifications</h4>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="bg-white/50 border border-white/50 rounded-xl p-2.5 shadow-xs">
                <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-0.5">Capacity</span>
                <span className="font-bold text-slate-800 text-xs sm:text-sm">{vehicle.capacity}</span>
              </div>
              <div className="bg-white/50 border border-white/50 rounded-xl p-2.5 shadow-xs">
                <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-0.5">Range</span>
                <span className="font-bold text-slate-800 text-xs sm:text-sm">{vehicle.specs.range}</span>
              </div>
              <div className="bg-white/50 border border-white/50 rounded-xl p-2.5 shadow-xs">
                <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-0.5">Payload</span>
                <span className="font-bold text-slate-800 text-xs sm:text-sm">{vehicle.specs.payload}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 pt-0">
        <div className="flex items-center space-x-2.5 text-xs text-slate-500 bg-blue-50/40 rounded-xl p-3 border border-blue-50/50 mt-2">
          <LucideIcon name="ShieldCheck" size={16} className="text-blue-600 flex-shrink-0" />
          <span>Equipped with smart dual-GPS telematics & safety logs.</span>
        </div>
      </div>
    </motion.div>
  );
};
