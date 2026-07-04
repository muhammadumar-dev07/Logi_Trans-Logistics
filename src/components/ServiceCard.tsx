import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Service } from '../types';
import { LucideIcon } from './Icons';
import { Button } from './Button';

interface ServiceCardProps {
  service: Service;
  index: number;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service, index }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        whileHover={{ y: -8, transition: { duration: 0.2 } }}
        className="glass-panel rounded-3xl p-8 shadow-md hover:shadow-xl hover:bg-white/55 transition-all duration-300 flex flex-col justify-between h-full"
      >
        <div>
          <div className="h-14 w-14 bg-blue-50/75 border border-white/50 text-blue-600 rounded-xl flex items-center justify-center mb-6">
            <LucideIcon name={service.iconName} size={28} className="stroke-2" />
          </div>
          <h3 className="text-xl font-bold text-slate-950 mb-3">{service.title}</h3>
          <p className="text-slate-600 leading-relaxed text-sm mb-6">{service.description}</p>
        </div>
        
        <Button 
          variant="outline" 
          size="sm" 
          className="group text-blue-600 hover:text-blue-700 hover:bg-white/85 self-start"
          onClick={() => setIsOpen(true)}
        >
          Learn More 
          <LucideIcon name="ArrowRight" size={14} className="ml-2 transition-transform group-hover:translate-x-1" />
        </Button>
      </motion.div>
 
      {/* Modern Dialog/Modal with Glassmorphic backdrop */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-md"
              onClick={() => setIsOpen(false)}
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 350 }}
              className="relative w-full max-w-lg glass-panel-heavy rounded-3xl p-8 shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-6 right-6 p-1.5 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"
              >
                <LucideIcon name="X" size={20} />
              </button>

              <div className="flex items-center space-x-4 mb-6">
                <div className="h-12 w-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
                  <LucideIcon name={service.iconName} size={24} />
                </div>
                <h3 className="text-2xl font-extrabold text-slate-950">{service.title}</h3>
              </div>

              <div className="space-y-6">
                <div>
                  <h4 className="text-xs font-semibold text-blue-600 uppercase tracking-widest mb-2">Service Overview</h4>
                  <p className="text-slate-600 leading-relaxed text-sm">{service.longDescription}</p>
                </div>

                <div>
                  <h4 className="text-xs font-semibold text-blue-600 uppercase tracking-widest mb-3">Key Features & Capabilities</h4>
                  <ul className="space-y-2.5">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start text-sm text-slate-700">
                        <span className="text-blue-600 mr-2.5 mt-0.5">
                          <LucideIcon name="CheckCircle" size={16} className="fill-blue-50" />
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100 flex justify-end space-x-3">
                <Button variant="outline" size="sm" onClick={() => setIsOpen(false)}>
                  Close Details
                </Button>
                <a href="#book-shipment" onClick={() => { setIsOpen(false); window.location.hash = '#book-shipment'; }}>
                  <Button variant="primary" size="sm">
                    Book Service Now
                  </Button>
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
