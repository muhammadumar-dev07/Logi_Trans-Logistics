import React, { useState } from 'react';
import { motion } from 'motion/react';
import { SectionHeading } from '../components/SectionHeading';
import { Button } from '../components/Button';
import { LucideIcon } from '../components/Icons';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'general',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    // Simulate API delivery
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setShowSuccess(true);
      setFormData({ name: '', email: '', subject: 'general', message: '' });
      setTimeout(() => setShowSuccess(false), 5000);
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="pt-24 bg-slate-50/20 min-h-screen">
      {/* Header Banner */}
      <section className="relative py-24 bg-slate-950/85 backdrop-blur-md overflow-hidden text-center text-white border-b border-white/10">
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
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">Connect with LogiTrans</h1>
          <p className="text-sm md:text-base text-slate-300 mt-2 max-w-2xl mx-auto">
            Get in touch with our support dispatcher or request enterprise accounts quotes.
          </p>
        </div>
      </section>

      {/* Main Grid Content */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Office Contact Info Panels */}
          <div className="lg:col-span-5 space-y-8">
            <div className="glass-panel rounded-3xl p-8 shadow-md space-y-6 hover:bg-white/55 transition-all duration-300">
              <h3 className="text-xl font-bold text-slate-950 border-b border-slate-200/50 pb-4">
                Operations Headquarters
              </h3>

              <div className="space-y-6 text-sm md:text-base text-slate-600">
                {/* Physical Location */}
                <div className="flex items-start">
                  <div className="h-10 w-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center mr-4 flex-shrink-0">
                    <LucideIcon name="MapPin" size={18} />
                  </div>
                  <div>
                    <span className="block font-bold text-slate-800 text-sm uppercase tracking-wide">Primary Port Office</span>
                    <p className="mt-1">840 Terminal Blvd, Sector 4C</p>
                    <p>Seattle, WA 98101</p>
                  </div>
                </div>

                {/* Hotlines */}
                <div className="flex items-start">
                  <div className="h-10 w-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center mr-4 flex-shrink-0">
                    <LucideIcon name="Phone" size={18} />
                  </div>
                  <div>
                    <span className="block font-bold text-slate-800 text-sm uppercase tracking-wide">Logistics & Support Hotlines</span>
                    <p className="mt-1 font-mono">+1 (800) 555-LOGI (Toll Free)</p>
                    <p className="font-mono">+1 (206) 555-0144 (Direct Dispatch)</p>
                  </div>
                </div>

                {/* Emails */}
                <div className="flex items-start">
                  <div className="h-10 w-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center mr-4 flex-shrink-0">
                    <LucideIcon name="Mail" size={18} />
                  </div>
                  <div>
                    <span className="block font-bold text-slate-800 text-sm uppercase tracking-wide">Digital Cargo Support</span>
                    <p className="mt-1">dispatch@logitrans-solutions.com</p>
                    <p>enterprise@logitrans-solutions.com</p>
                  </div>
                </div>

                {/* Business Hours */}
                <div className="flex items-start">
                  <div className="h-10 w-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center mr-4 flex-shrink-0">
                    <LucideIcon name="Clock" size={18} />
                  </div>
                  <div>
                    <span className="block font-bold text-slate-800 text-sm uppercase tracking-wide">Hours of Operation</span>
                    <p className="mt-1 font-semibold text-slate-700">Dispatch: 24/7 / 365 Days</p>
                    <p className="text-xs">Corporate Office: Mon - Fri: 8:00 AM - 6:00 PM EST</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Styled Maps Placeholder */}
            <div className="glass-panel rounded-3xl p-6 shadow-md overflow-hidden space-y-4 hover:bg-white/55 transition-all duration-300">
              <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center">
                <LucideIcon name="Navigation" size={16} className="text-blue-600 mr-2" />
                Seattle Marine Terminal Map
              </h4>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Terminal+46,+Port+of+Seattle,+WA"
                target="_blank"
                rel="noreferrer"
                className="block relative h-48 rounded-xl bg-slate-100/50 overflow-hidden border border-white/50 flex flex-col items-center justify-center text-center p-6 space-y-3 shadow-inner hover:border-blue-300 hover:shadow-md transition-all duration-300 group/map"
              >
                {/* Decorative map graphics grid */}
                <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:16px_16px] group-hover/map:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px] group-hover/map:scale-105 transition-transform duration-500" />
                
                {/* Hover overlay hint */}
                <div className="absolute inset-0 bg-blue-600/5 opacity-0 group-hover/map:opacity-100 transition-opacity duration-300 z-5" />

                <div className="h-12 w-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center relative z-10 shadow-sm group-hover/map:scale-110 transition-transform duration-300">
                  <LucideIcon name="MapPin" size={24} className="animate-bounce" />
                </div>
                
                <div className="relative z-10 space-y-1">
                  <span className="block font-bold text-slate-800 text-xs">Terminal 46, Port of Seattle</span>
                  <p className="text-[10px] text-slate-500">Latitude: 47.5937° N | Longitude: -122.3400° W</p>
                </div>
                
                <span className="relative z-10 inline-flex items-center text-xs font-bold text-blue-600 group-hover/map:text-blue-700 group-hover/map:underline">
                  Open in Google Maps
                  <LucideIcon name="ExternalLink" size={12} className="ml-1" />
                </span>
              </a>
            </div>
          </div>

          {/* Contact Form Panel */}
          <div className="lg:col-span-7 glass-panel rounded-3xl p-6 sm:p-10 shadow-lg">
            <h3 className="text-xl font-bold text-slate-900 border-b border-slate-200/50 pb-5 mb-8 flex items-center">
              <LucideIcon name="Mail" size={22} className="text-blue-600 mr-2.5" />
              Inquire Corporate Rate Quote
            </h3>

            {showSuccess && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6 p-4 bg-emerald-500/10 border border-emerald-500/20 backdrop-blur-md rounded-xl text-emerald-800 text-sm font-semibold flex items-center"
              >
                <LucideIcon name="CheckCircle" size={18} className="mr-2 text-emerald-600 flex-shrink-0 animate-pulse" />
                Inquiry successfully dispatched to our support desk.
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">Full Legal / Business Name *</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Sterling Logistics Director"
                  className="w-full glass-input border border-white/20 rounded-xl px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                />
              </div>

              {/* Email */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">Corporate Business Email *</label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your.name@company.com"
                  className="w-full glass-input border border-white/20 rounded-xl px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                />
              </div>

              {/* Subject */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">Subject of Inquiry</label>
                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full glass-input border border-white/20 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                >
                  <option value="general">Dry Overland Freight Rates</option>
                  <option value="cold">Temperature Controlled Cold Chain</option>
                  <option value="lease">Fleet Leases & Rental Agreements</option>
                  <option value="global">Customs Clearance & Global Air/Sea</option>
                  <option value="careers">Careers & Driver Recruitment</option>
                </select>
              </div>

              {/* Message */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">Detailed Message *</label>
                <textarea
                  name="message"
                  required
                  rows={6}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Outline your supply corridor, typical pallet configuration, estimated weight, and frequency."
                  className="w-full glass-input border border-white/20 rounded-xl px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 resize-none"
                />
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <Button variant="primary" size="lg" fullWidth type="submit" disabled={submitted}>
                  {submitted ? (
                    <span className="flex items-center justify-center">
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Dispatching inquiry...
                    </span>
                  ) : (
                    'Submit Cargo Inquiry'
                  )}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};
