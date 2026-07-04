import React from 'react';
import { motion } from 'motion/react';
import { Testimonial } from '../types';
import { LucideIcon } from './Icons';

interface TestimonialCardProps {
  testimonial: Testimonial;
  index: number;
}

export const TestimonialCard: React.FC<TestimonialCardProps> = ({ testimonial, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="glass-panel rounded-3xl p-8 shadow-md hover:shadow-lg hover:bg-white/55 transition-all duration-300 flex flex-col justify-between h-full relative"
    >
      <div className="absolute top-6 right-8 text-slate-200 pointer-events-none select-none">
        <svg width="45" height="36" viewBox="0 0 45 36" fill="currentColor">
          <path d="M13.4 36c-2.4 0-4.6-.6-6.6-1.8C4.8 33 3.1 31.3 1.9 29 1.1 27.2.7 25.1.7 22.8c0-3.3.9-6.7 2.6-10.2C5 9.1 7.2 5.8 10 2.8 11.4 1.3 13 .3 14.8 0l1.6 3.1c-1.6.8-3.1 1.9-4.5 3.3C10.5 7.8 9.4 9.5 8.6 11.5c1.4-.4 2.8-.6 4.3-.6 3.3 0 6.1 1.1 8.4 3.2 2.3 2.1 3.5 4.9 3.5 8.3 0 3.7-1.2 6.7-3.7 9.1-2.4 2.3-5.3 3.5-7.7 3.5zm20.8 0c-2.4 0-4.6-.6-6.6-1.8C25.6 33 23.9 31.3 22.7 29c-.8-1.8-1.2-3.9-1.2-6.2 0-3.3.9-6.7 2.6-10.2 1.7-3.5 3.9-6.8 6.7-9.8 1.4-1.5 3-.5 4.8-.2l1.6 3.1c-1.6.8-3.1 1.9-4.5 3.3-1.4 1.4-2.5 3.1-3.3 5.1 1.4-.4 2.8-.6 4.3-.6 3.3 0 6.1 1.1 8.4 3.2 2.3 2.1 3.5 4.9 3.5 8.3 0 3.7-1.2 6.7-3.7 9.1-2.4 2.3-5.3 3.5-7.7 3.5z" />
        </svg>
      </div>

      <div>
        <div className="flex items-center space-x-1 mb-5">
          {[...Array(testimonial.rating)].map((_, i) => (
            <LucideIcon
              key={i}
              name="Star"
              size={16}
              className="text-amber-400 fill-amber-400"
            />
          ))}
        </div>

        <p className="text-slate-700 italic leading-relaxed mb-6 relative z-10 text-sm md:text-base">
          "{testimonial.feedback}"
        </p>
      </div>

      <div className="flex items-center space-x-3.5 border-t border-slate-200/50 pt-5 mt-auto">
        <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-sm">
          {testimonial.name.split(' ').map((n) => n[0]).join('')}
        </div>
        <div>
          <h4 className="font-bold text-slate-900 text-sm">{testimonial.name}</h4>
          <p className="text-xs text-slate-500 font-medium">{testimonial.role}, <span className="text-blue-600 font-semibold">{testimonial.company}</span></p>
        </div>
      </div>
    </motion.div>
  );
};
