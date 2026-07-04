import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { SectionHeading } from '../components/SectionHeading';
import { Button } from '../components/Button';
import { BookingFormData } from '../types';
import { LucideIcon } from '../components/Icons';

export const BookShipment: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<BookingFormData>({
    senderName: '',
    receiverName: '',
    pickupAddress: '',
    deliveryAddress: '',
    packageType: 'general',
    weight: '',
    pickupDate: '',
    contactNumber: '',
    notes: '',
  });

  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successCode, setSuccessCode] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error
    if (formErrors[name]) {
      setFormErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!formData.senderName.trim()) errors.senderName = 'Sender Name is required';
    if (!formData.receiverName.trim()) errors.receiverName = 'Receiver Name is required';
    if (!formData.pickupAddress.trim()) errors.pickupAddress = 'Pickup Address is required';
    if (!formData.deliveryAddress.trim()) errors.deliveryAddress = 'Delivery Address is required';
    if (!formData.weight.trim()) errors.weight = 'Approximate weight is required';
    if (!formData.pickupDate) errors.pickupDate = 'Pickup Date is required';
    if (!formData.contactNumber.trim()) errors.contactNumber = 'Contact Number is required';
    return errors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setIsSubmitting(true);

    // Simulate server delay
    setTimeout(() => {
      // Generate a dynamic tracking code
      const generatedCode = `LT-${Math.floor(10000 + Math.random() * 90000)}-US`;
      setSuccessCode(generatedCode);
      setIsSubmitting(false);
    }, 1200);
  };

  const handleReset = () => {
    setFormData({
      senderName: '',
      receiverName: '',
      pickupAddress: '',
      deliveryAddress: '',
      packageType: 'general',
      weight: '',
      pickupDate: '',
      contactNumber: '',
      notes: '',
    });
    setSuccessCode('');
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
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">Schedule a Shipment</h1>
          <p className="text-sm md:text-base text-slate-300 mt-2 max-w-2xl mx-auto">
            Book rapid mid-mile freight, express distribution, or temperature-regulated transit.
          </p>
        </div>
      </section>

      {/* Booking Layout Container */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto">
        {successCode ? (
          // Success Feedback
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-panel rounded-3xl p-8 shadow-xl text-center space-y-6 hover:bg-white/55 transition-colors"
          >
            <div className="h-16 w-16 bg-emerald-50/80 border border-emerald-100 rounded-full flex items-center justify-center mx-auto shadow-sm backdrop-blur-md">
              <LucideIcon name="Check" size={32} className="stroke-3 animate-bounce animate-duration-1000 text-emerald-600" />
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl font-black text-slate-950">Shipment request submitted successfully.</h2>
              <p className="text-slate-600 text-sm md:text-base max-w-md mx-auto leading-relaxed">
                Your cargo request has been processed and locked into our dispatch calendar. A logistics agent will verify loading details shortly.
              </p>
            </div>

            {/* Simulated Tracking ID Display */}
            <div className="bg-white/40 border border-white/50 backdrop-blur-md rounded-2xl p-5 max-w-sm mx-auto space-y-2 shadow-xs">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Consignment Tracking ID</span>
              <span className="text-2xl font-mono font-black text-blue-600 tracking-wider block select-all">{successCode}</span>
              <p className="text-[10px] text-slate-500">Copy this code to track your package live in our telemetry panel.</p>
            </div>

            <div className="flex flex-col sm:flex-row justify-center gap-3 pt-4">
              <Button
                variant="outline"
                size="md"
                onClick={() => {
                  navigate(`/track?id=${successCode}`);
                }}
                className="font-bold text-blue-600 border-blue-200 hover:bg-blue-50"
              >
                Track Live Telemetry
              </Button>
              <Button variant="primary" size="md" onClick={handleReset}>
                Book Another Shipment
              </Button>
            </div>
          </motion.div>
        ) : (
          // Booking Form
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-panel rounded-3xl p-6 sm:p-10 shadow-lg"
          >
            <h3 className="text-xl font-bold text-slate-900 border-b border-slate-200/50 pb-5 mb-8 flex items-center">
              <LucideIcon name="FileText" size={22} className="text-blue-600 mr-2.5" />
              Consignment Logistics Specification
            </h3>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Sender & Receiver Inputs */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">Sender Business Name *</label>
                  <input
                    type="text"
                    name="senderName"
                    value={formData.senderName}
                    onChange={handleChange}
                    placeholder="e.g. Apex Electronics Ltd."
                    className={`w-full glass-input border ${formErrors.senderName ? 'border-rose-400 focus:border-rose-500' : 'border-white/20 focus:border-blue-500'} rounded-xl px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 ${formErrors.senderName ? 'focus:ring-rose-400' : 'focus:ring-blue-500'}`}
                  />
                  {formErrors.senderName && <span className="block text-xs font-semibold text-rose-500">{formErrors.senderName}</span>}
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">Receiver Business Name *</label>
                  <input
                    type="text"
                    name="receiverName"
                    value={formData.receiverName}
                    onChange={handleChange}
                    placeholder="e.g. Sterling Parts Warehouse"
                    className={`w-full glass-input border ${formErrors.receiverName ? 'border-rose-400 focus:border-rose-500' : 'border-white/20 focus:border-blue-500'} rounded-xl px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 ${formErrors.receiverName ? 'focus:ring-rose-400' : 'focus:ring-blue-500'}`}
                  />
                  {formErrors.receiverName && <span className="block text-xs font-semibold text-rose-500">{formErrors.receiverName}</span>}
                </div>
              </div>

              {/* Addresses */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">Pickup Address *</label>
                <input
                  type="text"
                  name="pickupAddress"
                  value={formData.pickupAddress}
                  onChange={handleChange}
                  placeholder="Street Address, City, State, ZIP"
                  className={`w-full glass-input border ${formErrors.pickupAddress ? 'border-rose-400 focus:border-rose-500' : 'border-white/20 focus:border-blue-500'} rounded-xl px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 ${formErrors.pickupAddress ? 'focus:ring-rose-400' : 'focus:ring-blue-500'}`}
                />
                {formErrors.pickupAddress && <span className="block text-xs font-semibold text-rose-500">{formErrors.pickupAddress}</span>}
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">Delivery Address *</label>
                <input
                  type="text"
                  name="deliveryAddress"
                  value={formData.deliveryAddress}
                  onChange={handleChange}
                  placeholder="Street Address, City, State, ZIP"
                  className={`w-full glass-input border ${formErrors.deliveryAddress ? 'border-rose-400 focus:border-rose-500' : 'border-white/20 focus:border-blue-500'} rounded-xl px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 ${formErrors.deliveryAddress ? 'focus:ring-rose-400' : 'focus:ring-blue-500'}`}
                />
                {formErrors.deliveryAddress && <span className="block text-xs font-semibold text-rose-500">{formErrors.deliveryAddress}</span>}
              </div>

              {/* Package Type & Weight */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">Package Classification *</label>
                  <select
                    name="packageType"
                    value={formData.packageType}
                    onChange={handleChange}
                    className="w-full glass-input border border-white/20 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  >
                    <option value="general">Dry General Freight (Dry Van)</option>
                    <option value="refrigerated">Temperature Controlled Cold Chain</option>
                    <option value="hazmat">Hazmat / Regulated Chemical</option>
                    <option value="electronics">Delicate Electronics Pallets</option>
                    <option value="bulk">Overweight Bulk Load</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">Gross Weight (e.g. 1,500 kg) *</label>
                  <input
                    type="text"
                    name="weight"
                    value={formData.weight}
                    onChange={handleChange}
                    placeholder="Approximate weight"
                    className={`w-full glass-input border ${formErrors.weight ? 'border-rose-400 focus:border-rose-500' : 'border-white/20 focus:border-blue-500'} rounded-xl px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 ${formErrors.weight ? 'focus:ring-rose-400' : 'focus:ring-blue-500'}`}
                  />
                  {formErrors.weight && <span className="block text-xs font-semibold text-rose-500">{formErrors.weight}</span>}
                </div>
              </div>

              {/* Date & Contact */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">Target Pickup Date *</label>
                  <input
                    type="date"
                    name="pickupDate"
                    value={formData.pickupDate}
                    onChange={handleChange}
                    className={`w-full glass-input border ${formErrors.pickupDate ? 'border-rose-400 focus:border-rose-500' : 'border-white/20 focus:border-blue-500'} rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-1 ${formErrors.pickupDate ? 'focus:ring-rose-400' : 'focus:ring-blue-500'}`}
                  />
                  {formErrors.pickupDate && <span className="block text-xs font-semibold text-rose-500">{formErrors.pickupDate}</span>}
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">Primary Contact Number *</label>
                  <input
                    type="tel"
                    name="contactNumber"
                    value={formData.contactNumber}
                    onChange={handleChange}
                    placeholder="e.g. +1 (555) 123-4567"
                    className={`w-full glass-input border ${formErrors.contactNumber ? 'border-rose-400 focus:border-rose-500' : 'border-white/20 focus:border-blue-500'} rounded-xl px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 ${formErrors.contactNumber ? 'focus:ring-rose-400' : 'focus:ring-blue-500'}`}
                  />
                  {formErrors.contactNumber && <span className="block text-xs font-semibold text-rose-500">{formErrors.contactNumber}</span>}
                </div>
              </div>

              {/* Notes */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">Additional Delivery Specifications (Optional)</label>
                <textarea
                  name="notes"
                  rows={4}
                  value={formData.notes}
                  onChange={handleChange}
                  placeholder="Include any specific temperature setpoints, hazard warnings, gate codes, or unloading equipment guidelines."
                  className="w-full glass-input border border-white/20 rounded-xl px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 resize-none"
                />
              </div>

              {/* Submit Button */}
              <div className="pt-4">
                <Button variant="primary" size="lg" fullWidth type="submit" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <span className="flex items-center justify-center">
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Locking Schedule...
                    </span>
                  ) : (
                    'Register Cargo Booking'
                  )}
                </Button>
              </div>
            </form>
          </motion.div>
        )}
      </section>
    </div>
  );
};
