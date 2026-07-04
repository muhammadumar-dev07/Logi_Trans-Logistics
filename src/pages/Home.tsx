import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  HERO_IMAGE_URL,
  SERVICES,
  FLEET,
  TESTIMONIALS,
  FAQS,
  COMPANY_STATS
} from '../data/mockData';
import { SectionHeading } from '../components/SectionHeading';
import { Button } from '../components/Button';
import { ServiceCard } from '../components/ServiceCard';
import { FleetCard } from '../components/FleetCard';
import { StatisticCard } from '../components/StatisticCard';
import { TestimonialCard } from '../components/TestimonialCard';
import { FAQAccordion } from '../components/FAQAccordion';
import { LucideIcon } from '../components/Icons';

export const Home: React.FC = () => {
  return (
    <div className="pt-0">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center bg-slate-950 overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src={HERO_IMAGE_URL}
            alt="Logistics background"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-35 transform scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/90 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Hero Content */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-flex items-center space-x-2 bg-blue-500/10 border border-blue-500/20 text-blue-400 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-4">
                <span className="h-1.5 w-1.5 bg-blue-400 rounded-full animate-pulse" />
                <span>Smart Transport & Delivery Hub</span>
              </span>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight leading-none">
                Logistics Engineered with <span className="text-blue-500">Absolute Precision</span>.
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-lg text-slate-300 leading-relaxed max-w-2xl"
            >
              LogiTrans coordinates overland, cold-chain, and global cargo logistics with full GPS telemetry. We minimize supply-chain friction, ensuring secure shipments deliver on schedule.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-wrap gap-4 pt-2"
            >
              <Link to="/book">
                <Button variant="primary" size="lg" className="group">
                  Book Shipment
                  <LucideIcon name="ArrowRight" size={18} className="ml-2.5 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <Link to="/track">
                <Button variant="outline" size="lg" className="border-white/25 text-white hover:bg-white/10">
                  Track Cargo
                </Button>
              </Link>
            </motion.div>
          </div>

          {/* Quick Tracking Widget on Hero */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-5 bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-6 sm:p-8 shadow-2xl"
          >
            <h3 className="text-xl font-bold text-white mb-2">Instant Dispatch Tracker</h3>
            <p className="text-xs text-slate-300 mb-6">Enter your consignment tracking identifier for real-time telemetry updates.</p>
            
            <form onSubmit={(e) => {
              e.preventDefault();
              const trackId = (e.currentTarget.elements.namedItem('trackId') as HTMLInputElement).value;
              window.location.hash = `#/track?id=${trackId}`;
            }}>
              <div className="space-y-4">
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <LucideIcon name="Search" size={18} />
                  </div>
                  <input
                    type="text"
                    name="trackId"
                    required
                    placeholder="e.g. LT-78923-US"
                    className="w-full bg-slate-900/60 border border-white/10 rounded-xl pl-11 pr-4 py-3 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 font-mono"
                  />
                </div>
                <Button variant="primary" size="md" fullWidth type="submit" className="bg-blue-500 hover:bg-blue-600">
                  Locate Cargo
                </Button>
              </div>
            </form>
            <div className="mt-4 flex justify-between text-[11px] text-slate-300 border-t border-white/5 pt-4 font-mono">
              <span>Demo IDs:</span>
              <span className="underline hover:text-blue-400 cursor-pointer" onClick={() => {
                const input = document.getElementsByName('trackId')[0] as HTMLInputElement;
                if (input) input.value = 'LT-78923-US';
              }}>LT-78923-US</span>
              <span className="underline hover:text-blue-400 cursor-pointer" onClick={() => {
                const input = document.getElementsByName('trackId')[0] as HTMLInputElement;
                if (input) input.value = 'LT-45612-EU';
              }}>LT-45612-EU</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Company Statistics Grid */}
      <section className="bg-slate-50/10 backdrop-blur-md border-b border-white/20 py-16 relative -mt-10 z-20 rounded-t-3xl shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {COMPANY_STATS.map((stat, idx) => (
              <StatisticCard key={idx} index={idx} value={stat.value} label={stat.label} />
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-white" id="services">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Professional Supply-Chain Solutions"
            subtitle="We engineer tailored transport networks and warehousing services to support enterprise distributors, food grids, and critical medical cold chains."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.slice(0, 3).map((service, idx) => (
              <ServiceCard key={service.id} service={service} index={idx} />
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link to="/services">
              <Button variant="outline" size="md" className="group">
                View All Logistics Services
                <LucideIcon name="ChevronRight" size={16} className="ml-1.5 transition-transform group-hover:translate-x-0.5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-24 bg-slate-950/85 backdrop-blur-md border-y border-white/10 text-white relative overflow-hidden">
        {/* Subtle decorative background pattern */}
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Engineered for Premium Reliability"
            subtitle="Why logistics directors and supply chain managers select LogiTrans for high-stakes priority cargo transport."
            light
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: 'Award',
                title: '99.8% On-Time Record',
                description: 'We construct active routing back-ups and leverage advanced dispatch analytics to assure punctual distribution.'
              },
              {
                icon: 'ShieldCheck',
                title: 'Cargo Liability Plans',
                description: 'Every container, pallet, and package is fully insured with customizable transit liability coverage structures.'
              },
              {
                icon: 'Cpu',
                title: 'Full Telematics & GPS',
                description: 'Continuously broadcast temperature logs, cargo weights, and vehicle coordinates live to your tracking dashboard.'
              },
              {
                icon: 'Leaf',
                title: 'Eco-Forward Optimizations',
                description: 'We eliminate empty cargo miles via intelligent loading algorithms and pilot hydrogen and electric sprinters.'
              }
            ].map((reason, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="glass-panel-dark rounded-2xl p-6 hover:bg-slate-900/60 hover:shadow-lg hover:border-white/15 transition-all duration-300"
              >
                <div className="h-12 w-12 bg-blue-600/10 border border-blue-500/20 text-blue-400 rounded-lg flex items-center justify-center mb-5">
                  <LucideIcon name={reason.icon} size={24} />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{reason.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{reason.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Fleet Preview Section */}
      <section className="py-24 bg-white" id="fleet">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="The Modern LogiTrans Fleet"
            subtitle="Explore our certified, impeccably maintained fleet of transport vehicles, engineered to support national shipping networks."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {FLEET.map((vehicle, idx) => (
              <FleetCard key={vehicle.id} vehicle={vehicle} index={idx} />
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link to="/fleet">
              <Button variant="secondary" size="md">
                View Fleet Specs
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Trusted by Supply Chain Leaders"
            subtitle="Read reports from logistics directors, laboratory managers, and retail partners using our freight networks daily."
          />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {TESTIMONIALS.map((testimonial, idx) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-white" id="faq">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Logistics Intelligence & FAQs"
            subtitle="Have questions about cargo guidelines, customs clearance, transit insurance, or fleet leases? Read our answers below."
          />
          <div className="mt-8 space-y-2">
            {FAQS.map((faq, idx) => (
              <FAQAccordion key={faq.id} faq={faq} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA Section */}
      <section className="py-20 bg-blue-900/80 backdrop-blur-md text-white border-t border-white/15 relative overflow-hidden shadow-2xl">
        {/* Absolute design accents */}
        <div className="absolute right-0 top-0 h-full w-1/3 opacity-15 pointer-events-none hidden lg:block">
          <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
            <polygon points="100,0 30,100 100,100" fill="white" />
          </svg>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-3 max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">Need a Customized Logistics Strategy?</h2>
            <p className="text-blue-100 text-base md:text-lg leading-relaxed">
              Connect with our enterprise consulting department for high-volume commercial contracts, integrated warehousing operations, or specialized hazardous shipping.
            </p>
          </div>
          <div className="flex flex-shrink-0 space-x-4">
            <Link to="/contact">
              <Button variant="secondary" size="lg" className="bg-slate-900 hover:bg-slate-800 text-white">
                Contact Enterprise Desk
              </Button>
            </Link>
            <Link to="/book">
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/15">
                Quick Book
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
