import React from 'react';
import { motion } from 'motion/react';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  title,
  subtitle,
  centered = true,
  light = false,
}) => {
  return (
    <div className={`mb-12 max-w-3xl ${centered ? 'mx-auto text-center' : ''}`}>
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.5 }}
      >
        <span className={`inline-block text-sm font-semibold uppercase tracking-widest ${light ? 'text-blue-300' : 'text-blue-600'} mb-3`}>
          LogiTrans Solutions
        </span>
        <h2 className={`text-3xl md:text-4xl font-bold tracking-tight ${light ? 'text-white' : 'text-slate-900'} mb-4`}>
          {title}
        </h2>
        {subtitle && (
          <p className={`text-lg ${light ? 'text-slate-300' : 'text-slate-600'} leading-relaxed`}>
            {subtitle}
          </p>
        )}
        <div className={`h-1.5 w-16 bg-blue-600 mt-5 rounded-full ${centered ? 'mx-auto' : ''}`} />
      </motion.div>
    </div>
  );
};
