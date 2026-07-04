import React from 'react';
import { Link } from 'react-router-dom';
import { LucideIcon } from './Icons';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for subscribing to our LogiTrans Logistics digest.');
    (e.target as HTMLFormElement).reset();
  };

  return (
    <footer className="bg-slate-900 text-slate-400 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Company Brief */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="h-9 w-9 bg-blue-600 rounded-lg flex items-center justify-center text-white shadow-lg shadow-blue-500/10">
                <LucideIcon name="Truck" size={18} className="stroke-2" />
              </div>
              <span className="text-lg font-black tracking-tight text-white">
                LOGI<span className="text-blue-500">TRANS</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              A premium, technology-first logistics and freight company dedicated to bridging regional and international supply chains with absolute precision, safety, and reliability.
            </p>
            {/* Social Icons */}
            <div className="flex space-x-3 pt-2">
              {['Facebook', 'Linkedin', 'Globe', 'MapPin'].map((icon, idx) => (
                <a
                  key={idx}
                  href="#"
                  className="h-8 w-8 rounded-lg bg-slate-800 hover:bg-blue-600 text-slate-300 hover:text-white flex items-center justify-center transition-colors"
                  onClick={(e) => e.preventDefault()}
                >
                  <LucideIcon name={icon} size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-6">Quick Links</h4>
            <ul className="space-y-3.5 text-sm">
              <li>
                <Link to="/" className="hover:text-white hover:underline transition-colors">Home Page</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white hover:underline transition-colors">About LogiTrans</Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-white hover:underline transition-colors">Core Services</Link>
              </li>
              <li>
                <Link to="/fleet" className="hover:text-white hover:underline transition-colors">Vehicle Fleet</Link>
              </li>
              <li>
                <Link to="/track" className="hover:text-white hover:underline transition-colors">Track Shipment</Link>
              </li>
              <li>
                <Link to="/book" className="hover:text-white hover:underline transition-colors">Book Shipment</Link>
              </li>
            </ul>
          </div>

          {/* Logistics Services */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-6">Our Services</h4>
            <ul className="space-y-3.5 text-sm">
              <li>
                <Link to="/services" className="hover:text-white hover:underline transition-colors">Heavy Overland Freight</Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-white hover:underline transition-colors">Express Courier Delivery</Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-white hover:underline transition-colors">Secure Temperature Control</Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-white hover:underline transition-colors">Warehousing & Storage</Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-white hover:underline transition-colors">Customs Clearing & Global</Link>
              </li>
            </ul>
          </div>

          {/* Newsletter / Contacts */}
          <div className="space-y-6">
            <div>
              <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Logistics Bulletin</h4>
              <p className="text-xs text-slate-400 mb-4">
                Subscribe to our mailing list for industry reports and freight rate updates.
              </p>
              <form onSubmit={handleNewsletterSubmit} className="flex">
                <input
                  type="email"
                  required
                  placeholder="Your business email..."
                  className="bg-slate-800 text-white placeholder-slate-500 rounded-l-lg px-3.5 py-2 text-xs border border-slate-700 focus:outline-none focus:border-blue-500 w-full"
                />
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white rounded-r-lg px-4 flex items-center justify-center transition-colors"
                >
                  <LucideIcon name="ArrowRight" size={14} />
                </button>
              </form>
            </div>

            <div className="pt-2 border-t border-slate-800">
              <span className="block text-xs font-semibold text-white">Emergency Logistics Line</span>
              <span className="text-blue-500 font-bold text-sm">+1 (800) 555-LOGI</span>
            </div>
          </div>
        </div>

        {/* Legal disclosures & Copyright */}
        <div className="border-t border-slate-800 pt-8 flex flex-col sm:flex-row justify-between items-center text-xs">
          <p>© {currentYear} LogiTrans Solutions Inc. All rights reserved. Designed for professional portfolios.</p>
          <div className="flex space-x-6 mt-4 sm:mt-0">
            <a href="#" className="hover:text-white transition-colors" onClick={(e) => e.preventDefault()}>Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors" onClick={(e) => e.preventDefault()}>Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors" onClick={(e) => e.preventDefault()}>Security Audit</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
