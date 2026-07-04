import React from 'react';
import { motion } from 'motion/react';
import { SectionHeading } from '../components/SectionHeading';
import { CORE_VALUES, TEAM_MEMBERS, TIMELINE_MILESTONES } from '../data/mockData';
import { LucideIcon } from '../components/Icons';

export const About: React.FC = () => {
  return (
    <div className="pt-24 bg-white">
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
            About LogiTrans Solutions
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg text-slate-300 mt-4 max-w-3xl mx-auto leading-relaxed"
          >
            Pioneering digital integrations, transparent active telematics, and flawless route execution in corporate transportation since 2011.
          </motion.p>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="space-y-6"
            >
              <span className="text-sm font-bold text-blue-600 uppercase tracking-widest">Our Operations Profile</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-950 tracking-tight">
                Over a decade of bridging supply chain hurdles.
              </h2>
              <p className="text-slate-600 leading-relaxed text-base">
                LogiTrans was established in response to a persistent industry bottleneck: the lack of transparency and dynamic response in mid-mile overland transport. We realized that by combining a modern, highly regulated fleet with cellular-linked telemetry and real-time mapping dispatch, we could eliminate delays and provide complete supply chain confidence.
              </p>
              <p className="text-slate-600 leading-relaxed text-base">
                Today, LogiTrans serves as a primary logistical partner for national retail distributors, global bio-chemical laboratories, automotive manufacturers, and high-growth e-commerce fulfillment systems. We operate multiple deep-dock cargo hubs across major shipping corridors, executing shipments on schedule.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative rounded-2xl overflow-hidden shadow-2xl bg-slate-100 border border-slate-100 aspect-4/3"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/10 to-transparent z-10" />
              {/* Fallback pattern or placeholder image, we can use a high quality Picsum */}
              <img
                src="https://picsum.photos/seed/transport_logistics_hub/800/600"
                alt="LogiTrans Dispatch Office"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-6 left-6 right-6 bg-slate-950/80 backdrop-blur-md p-6 rounded-xl border border-white/10 z-20 text-white">
                <span className="block text-xl font-bold mb-1">99.8% Reliability Rate</span>
                <p className="text-xs text-slate-300 leading-relaxed">Continuous telematics and redundant regional trucks ensure active backups on every corridor.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass-panel rounded-3xl p-8 shadow-md space-y-4 hover:bg-white/55 transition-all duration-300"
          >
            <div className="h-12 w-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
              <LucideIcon name="ShieldCheck" size={24} />
            </div>
            <h3 className="text-2xl font-bold text-slate-950">Our Mission Statement</h3>
            <p className="text-slate-600 leading-relaxed text-sm md:text-base">
              To engineer secure, transparent, and flawless transport and logistics systems utilizing cutting-edge fleet telematics. We focus on removing logistical friction for our partners so they can focus on scaling their primary businesses.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="glass-panel rounded-3xl p-8 shadow-md space-y-4 hover:bg-white/55 transition-all duration-300"
          >
            <div className="h-12 w-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
              <LucideIcon name="TrendingUp" size={24} />
            </div>
            <h3 className="text-2xl font-bold text-slate-950">Our Core Vision</h3>
            <p className="text-slate-600 leading-relaxed text-sm md:text-base">
              To serve as the global standard for smart transportation networks. We aim to establish a fully decentralized tracking pipeline, integrate autonomous freight corridors, and transition our entire fleet to eco-friendly, zero-emission technologies.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Our Core Foundation Values"
            subtitle="The philosophies driving every route we plan, every container we load, and every interaction we handle."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {CORE_VALUES.map((val, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="space-y-3 glass-panel rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300"
              >
                <div className="h-10 w-10 rounded-lg bg-blue-600/10 text-blue-600 flex items-center justify-center">
                  <LucideIcon name="Check" size={20} className="stroke-2" />
                </div>
                <h4 className="text-lg font-bold text-slate-950">{val.title}</h4>
                <p className="text-sm text-slate-600 leading-relaxed">{val.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-24 bg-slate-950 text-white overflow-hidden relative border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="The LogiTrans Journey"
            subtitle="Over a decade of strategic network expansion, technological breakthroughs, and client trust."
            light
          />

          {/* Vertical Timeline Design */}
          <div className="relative mt-16 max-w-4xl mx-auto">
            {/* Center line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-blue-600/30 transform -translate-x-1/2" />

            <div className="space-y-12">
              {TIMELINE_MILESTONES.map((milestone, idx) => {
                const isEven = idx % 2 === 0;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.5 }}
                    className={`flex flex-col md:flex-row items-start ${isEven ? 'md:flex-row-reverse' : ''} relative`}
                  >
                    {/* Circle Indicator */}
                    <div className="absolute left-4 md:left-1/2 h-6 w-6 rounded-full border-4 border-slate-950 bg-blue-500 transform -translate-x-1/2 z-10 shadow-lg shadow-blue-500/50" />

                    {/* Content Box */}
                    <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-8">
                      <div className={`bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl ${isEven ? 'md:text-right' : ''}`}>
                        <span className="inline-block text-xl font-black text-blue-500 font-mono tracking-tight mb-2">
                          {milestone.year}
                        </span>
                        <h4 className="text-lg font-bold text-white mb-2">{milestone.title}</h4>
                        <p className="text-sm text-slate-400 leading-relaxed">{milestone.description}</p>
                      </div>
                    </div>

                    {/* Dummy spacing */}
                    <div className="hidden md:block w-1/2" />
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="The LogiTrans Leadership"
            subtitle="Meet the veteran transportation dispatchers and logistics analysts coordinating our national networks."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {TEAM_MEMBERS.map((member, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="glass-panel rounded-2xl p-6 shadow-md flex flex-col items-center text-center hover:bg-white/60 hover:shadow-lg transition-all duration-300"
              >
                <div className="h-20 w-20 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center font-extrabold text-2xl mb-4 shadow-inner">
                  {member.name.split(' ').map((n) => n[0]).join('')}
                </div>
                <h4 className="text-lg font-bold text-slate-950 mb-1">{member.name}</h4>
                <span className="block text-xs font-semibold text-blue-600 uppercase tracking-wider mb-4">{member.role}</span>
                <p className="text-slate-600 text-xs leading-relaxed">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
