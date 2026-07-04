import React from 'react';
import { motion } from 'motion/react';

interface StatisticCardProps {
  value: string;
  label: string;
  index: number;
}

export const StatisticCard: React.FC<StatisticCardProps> = ({ value, label, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="glass-panel rounded-2xl p-6 shadow-md hover:shadow-xl text-center relative overflow-hidden group hover:bg-white/60 hover:border-blue-200/50 transition-all duration-300"
    >
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-blue-500 to-indigo-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
      <div className="text-3xl md:text-4xl font-extrabold text-blue-600 mb-2 font-mono tracking-tight">
        {value}
      </div>
      <div className="text-sm font-semibold text-slate-600 uppercase tracking-wide">
        {label}
      </div>
    </motion.div>
  );
};
