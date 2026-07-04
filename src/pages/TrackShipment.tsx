import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { MOCK_SHIPMENTS } from '../data/mockData';
import { ShipmentDetails } from '../types';
import { SectionHeading } from '../components/SectionHeading';
import { Button } from '../components/Button';
import { LucideIcon } from '../components/Icons';

export const TrackShipment: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [trackId, setTrackId] = useState('');
  const [shipment, setShipment] = useState<ShipmentDetails | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  // Auto-search if ID is provided in URL query parameters (e.g., from home widget)
  useEffect(() => {
    const idParam = searchParams.get('id');
    if (idParam) {
      setTrackId(idParam);
      handleSearch(idParam);
    }
  }, [searchParams]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackId.trim()) return;
    setSearchParams({ id: trackId.trim() });
    handleSearch(trackId.trim());
  };

  const handleSearch = (id: string) => {
    setErrorMsg('');
    const found = MOCK_SHIPMENTS[id.toUpperCase()];
    if (found) {
      setShipment(found);
    } else {
      setShipment(null);
      setErrorMsg(`Consignment ID "${id}" could not be located in our tracking grids. Please verify the code and retry.`);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Delivered':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'In Transit':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'Out for Delivery':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'Pending':
        return 'bg-slate-50 text-slate-700 border-slate-200';
      default:
        return 'bg-rose-50 text-rose-700 border-rose-200';
    }
  };

  return (
    <div className="pt-24 bg-slate-50/20 min-h-screen">
      {/* Header Banner */}
      <section className="relative py-20 bg-slate-950/85 backdrop-blur-md overflow-hidden text-center text-white border-b border-white/10">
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
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">Consignment Live Tracker</h1>
          <p className="text-sm md:text-base text-slate-300 mt-2 max-w-2xl mx-auto">
            Broadcasting live GPS coordinates, climate logs, and delivery milestones.
          </p>
        </div>
      </section>

      {/* Main Panel */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        {/* Tracker Input Bar */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-panel rounded-3xl p-6 sm:p-8 shadow-lg mb-8"
        >
          <form onSubmit={handleSearchSubmit} className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-grow">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                <LucideIcon name="Search" size={20} />
              </div>
              <input
                type="text"
                required
                value={trackId}
                onChange={(e) => setTrackId(e.target.value)}
                placeholder="Enter Consignment Tracking Code (e.g. LT-78923-US)"
                className="w-full glass-input rounded-xl pl-12 pr-4 py-3.5 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500 font-mono text-base shadow-xs"
              />
            </div>
            <Button variant="primary" size="lg" type="submit" className="whitespace-nowrap sm:w-auto">
              Locate Cargo
            </Button>
          </form>

          {/* Quick links to sample identifiers */}
          <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-slate-500 border-t border-slate-100 pt-4">
            <span className="font-semibold flex items-center">
              <LucideIcon name="Info" size={14} className="mr-1 text-blue-500" />
              Quick Demo Codes:
            </span>
            {Object.keys(MOCK_SHIPMENTS).map((id) => (
              <button
                key={id}
                onClick={() => {
                  setTrackId(id);
                  setSearchParams({ id });
                  handleSearch(id);
                }}
                className="bg-blue-50 hover:bg-blue-100 text-blue-700 font-mono px-2.5 py-1 rounded-md transition-colors border border-blue-100 font-semibold"
              >
                {id}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Error Feedback */}
        {errorMsg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-rose-50 border border-rose-100 rounded-xl p-5 flex items-start space-x-3 text-rose-800 text-sm md:text-base shadow-xs mb-8"
          >
            <LucideIcon name="AlertCircle" className="text-rose-600 flex-shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </motion.div>
        )}

        {/* Shipment Details Dashboard */}
        {shipment && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            {/* Header Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* ID & Status */}
              <div className="glass-panel rounded-2xl p-6 shadow-md space-y-2 hover:bg-white/55 transition-colors">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Consignment Code</span>
                <span className="text-xl font-mono font-black text-slate-900">{shipment.id}</span>
                <div className="pt-1.5">
                  <span className={`inline-flex items-center px-3 py-1 border backdrop-blur-md rounded-full text-xs font-semibold ${getStatusBadge(shipment.status)}`}>
                    <span className="h-1.5 w-1.5 bg-currentColor rounded-full mr-1.5 inline-block" />
                    {shipment.status}
                  </span>
                </div>
              </div>

              {/* Estimate Delivery */}
              <div className="glass-panel rounded-2xl p-6 shadow-md space-y-2 hover:bg-white/55 transition-colors">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Estimated Delivery</span>
                <span className="text-base font-extrabold text-slate-950 block">{shipment.estimatedDelivery}</span>
                <span className="text-xs text-slate-500 leading-none">Subject to regional weather and traffic flows.</span>
              </div>

              {/* Active Operator */}
              <div className="glass-panel rounded-2xl p-6 shadow-md space-y-2 hover:bg-white/55 transition-colors">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Active Vehicle & Operator</span>
                <span className="text-base font-bold text-slate-900 block">{shipment.driver}</span>
                <span className="text-xs text-blue-600 font-mono tracking-wide">{shipment.vehicle}</span>
              </div>
            </div>

            {/* Expanded Shipment specifications */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Map/Addresses Panel */}
              <div className="lg:col-span-7 glass-panel rounded-3xl p-6 sm:p-8 shadow-md space-y-6">
                <h3 className="text-lg font-bold text-slate-900 flex items-center">
                  <LucideIcon name="Map" size={20} className="text-blue-600 mr-2.5" />
                  Route & Consignment Manifest
                </h3>

                <div className="relative pl-6 space-y-8 border-l border-slate-200 ml-3 py-1">
                  {/* Origin */}
                  <div className="relative">
                    <div className="absolute -left-[31px] top-1.5 h-4 w-4 rounded-full border-2 border-slate-400 bg-white" />
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Sender / Origin Hub</span>
                    <span className="text-sm font-bold text-slate-800">{shipment.sender}</span>
                    <p className="text-xs text-slate-500 mt-1">{shipment.pickupAddress}</p>
                  </div>

                  {/* Destination */}
                  <div className="relative">
                    <div className="absolute -left-[31px] top-1.5 h-4 w-4 rounded-full border-2 border-blue-600 bg-blue-500 shadow-md shadow-blue-500/20" />
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Receiver / Destination Hub</span>
                    <span className="text-sm font-bold text-slate-800">{shipment.receiver}</span>
                    <p className="text-xs text-slate-500 mt-1">{shipment.deliveryAddress}</p>
                  </div>
                </div>

                <div className="border-t border-slate-200/50 pt-5 grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Cargo Classification</span>
                    <span className="text-sm font-bold text-slate-800">{shipment.packageType}</span>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Gross Weight</span>
                    <span className="text-sm font-bold text-slate-800 font-mono">{shipment.weight}</span>
                  </div>
                </div>
              </div>

              {/* Live Timeline logs */}
              <div className="lg:col-span-5 glass-panel rounded-3xl p-6 sm:p-8 shadow-md">
                <h3 className="text-lg font-bold text-slate-900 flex items-center mb-6">
                  <LucideIcon name="Clock" size={20} className="text-blue-600 mr-2.5" />
                  Tracking Milestones
                </h3>

                <div className="relative pl-5 space-y-6 border-l-2 border-slate-100 ml-2 py-1">
                  {shipment.timeline.map((item, idx) => {
                    const isLatest = idx === 0;
                    return (
                      <div key={idx} className="relative">
                        {/* Dot indicator */}
                        <div className={`absolute -left-[27px] top-1.5 h-3.5 w-3.5 rounded-full border-2 bg-white ${isLatest ? 'border-blue-500 ring-4 ring-blue-50' : 'border-slate-300'}`} />
                        
                        <div className="space-y-1">
                          <div className="flex items-center justify-between">
                            <span className={`text-xs font-bold leading-none ${isLatest ? 'text-blue-600 font-extrabold' : 'text-slate-800'}`}>
                              {item.status}
                            </span>
                            <span className="text-[10px] text-slate-400 font-mono">{item.timestamp}</span>
                          </div>
                          <span className="block text-[10px] font-semibold text-slate-500 uppercase tracking-wider">{item.location}</span>
                          <p className="text-xs text-slate-600 leading-relaxed pt-1">{item.description}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </section>
    </div>
  );
};
