'use client';

import { useState } from 'react';
import { createClient } from '@/utils/supabase/client';

export default function Booking() {
  const [formData, setFormData] = useState({
    astrologer_id: '',
    service_id: '',
    booking_date: '',
    time_slot: '',
    full_name: '',
    email: '',
    phone: '',
    birth_details: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');
    
    const supabase = createClient();
    
    try {
      const { error } = await supabase.from('bookings').insert([formData]);
      
      if (error) throw error;
      
      setSuccess(true);
    } catch (err: any) {
      setError(err.message || 'An error occurred while booking.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (success) {
    return (
      <main className="py-24 fade-in min-h-[60vh] flex items-center justify-center">
        <div className="text-center bg-[#15163a]/60 border border-accent-glow/30 p-12 rounded-xl max-w-[600px] mx-auto shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
          <span className="text-6xl block mb-6">✨</span>
          <h2 className="text-3xl font-heading font-bold text-accent-gold mb-4">Cosmic Connection Secured</h2>
          <p className="text-text-muted text-lg mb-8">
            Your booking has been received. Our team will review your details and send a confirmation to <strong className="text-white">{formData.email}</strong> shortly.
          </p>
          <button onClick={() => window.location.href = '/'} className="btn btn-primary px-8 py-3">Return to Earth (Home)</button>
        </div>
      </main>
    );
  }

  return (
    <main>
      <section className="py-24">
        <div className="w-[90%] max-w-[1200px] mx-auto fade-in">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-[2.5rem] leading-[1.2] mb-4 font-heading font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-accent-gold drop-shadow-[0_0_30px_rgba(201,161,74,0.3)]">
              Schedule Your Session
            </h1>
            <p className="text-base md:text-[1.2rem] text-text-muted m-0 font-light tracking-[2px]">
              Secure your 1:1 online video consultation.
            </p>
          </div>
          
          <div className="max-w-[800px] mx-auto bg-[#15163a]/60 border border-accent-glow/30 rounded-[15px] p-6 sm:p-12 backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
            {error && (
              <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-4 rounded-lg mb-8 text-center font-medium">
                {error}
              </div>
            )}
            
            <form onSubmit={handleSubmit}>
              
              <div className="mb-8">
                <label className="block mb-3 font-heading text-accent-gold text-[1.1rem]">1. Select Astrologer</label>
                <select name="astrologer_id" value={formData.astrologer_id} onChange={handleChange} className="w-full p-4 bg-[#0b0c2a]/80 border border-white/10 rounded-lg text-white font-body text-[1rem] transition-all focus:outline-none focus:border-accent-glow focus:shadow-[0_0_10px_rgba(138,43,226,0.2)] appearance-none cursor-pointer" required>
                  <option value="">-- Choose an Expert --</option>
                  <option value="Dr. Hittisha">Dr. Hittisha (Numerology, Lal Kitab, Vastu)</option>
                  <option value="Nishant Surani">Nishant Surani (Career, Astrology, Gemstones)</option>
                </select>
              </div>
              
              <div className="mb-8">
                <label className="block mb-3 font-heading text-accent-gold text-[1.1rem]">2. Select Service</label>
                <select name="service_id" value={formData.service_id} onChange={handleChange} className="w-full p-4 bg-[#0b0c2a]/80 border border-white/10 rounded-lg text-white font-body text-[1rem] transition-all focus:outline-none focus:border-accent-glow focus:shadow-[0_0_10px_rgba(138,43,226,0.2)] appearance-none cursor-pointer" required>
                  <option value="">-- Choose a Service --</option>
                  <option value="Numerology Consultation">Numerology Consultation ($149)</option>
                  <option value="Lal Kitab Remedies">Lal Kitab Remedies ($199)</option>
                  <option value="Vastu Consultation">Vastu Consultation ($299)</option>
                  <option value="Career Guidance">Career Guidance ($149)</option>
                </select>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                <div>
                  <label className="block mb-3 font-heading text-accent-gold text-[1.1rem]">3. Preferred Date</label>
                  <input type="date" name="booking_date" value={formData.booking_date} onChange={handleChange} className="w-full p-4 bg-[#0b0c2a]/80 border border-white/10 rounded-lg text-white font-body text-[1rem] transition-all focus:outline-none focus:border-accent-glow focus:shadow-[0_0_10px_rgba(138,43,226,0.2)]" required />
                </div>
                <div>
                  <label className="block mb-3 font-heading text-accent-gold text-[1.1rem]">Time Slot</label>
                  <select name="time_slot" value={formData.time_slot} onChange={handleChange} className="w-full p-4 bg-[#0b0c2a]/80 border border-white/10 rounded-lg text-white font-body text-[1rem] transition-all focus:outline-none focus:border-accent-glow focus:shadow-[0_0_10px_rgba(138,43,226,0.2)] appearance-none cursor-pointer" required>
                    <option value="">-- Choose Time --</option>
                    <option value="10:00 AM EST">10:00 AM EST</option>
                    <option value="12:00 PM EST">12:00 PM EST</option>
                    <option value="02:00 PM EST">02:00 PM EST</option>
                    <option value="04:00 PM EST">04:00 PM EST</option>
                  </select>
                </div>
              </div>
              
              <hr className="border-0 border-t border-white/5 my-8" />
              
              <h3 className="text-white mb-6 text-[1.5rem] font-bold">Your Details</h3>
              
              <div className="mb-8">
                <label className="block mb-3 font-heading text-accent-gold text-[1.1rem]">Full Name</label>
                <input type="text" name="full_name" value={formData.full_name} onChange={handleChange} className="w-full p-4 bg-[#0b0c2a]/80 border border-white/10 rounded-lg text-white font-body text-[1rem] transition-all focus:outline-none focus:border-accent-glow focus:shadow-[0_0_10px_rgba(138,43,226,0.2)]" placeholder="Enter your full name" required />
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                <div>
                  <label className="block mb-3 font-heading text-accent-gold text-[1.1rem]">Email Address</label>
                  <input type="email" name="email" value={formData.email} onChange={handleChange} className="w-full p-4 bg-[#0b0c2a]/80 border border-white/10 rounded-lg text-white font-body text-[1rem] transition-all focus:outline-none focus:border-accent-glow focus:shadow-[0_0_10px_rgba(138,43,226,0.2)]" placeholder="For video link & confirmation" required />
                </div>
                <div>
                  <label className="block mb-3 font-heading text-accent-gold text-[1.1rem]">Phone Number</label>
                  <input type="tel" name="phone" value={formData.phone} onChange={handleChange} className="w-full p-4 bg-[#0b0c2a]/80 border border-white/10 rounded-lg text-white font-body text-[1rem] transition-all focus:outline-none focus:border-accent-glow focus:shadow-[0_0_10px_rgba(138,43,226,0.2)]" placeholder="For WhatsApp reminders" required />
                </div>
              </div>
              
              <div className="mb-8">
                <label className="block mb-3 font-heading text-accent-gold text-[1.1rem]">Birth Details (Optional but Recommended)</label>
                <input type="text" name="birth_details" value={formData.birth_details} onChange={handleChange} className="w-full p-4 bg-[#0b0c2a]/80 border border-white/10 rounded-lg text-white font-body text-[1rem] transition-all focus:outline-none focus:border-accent-glow focus:shadow-[0_0_10px_rgba(138,43,226,0.2)]" placeholder="Date of Birth, Time of Birth, Place of Birth" />
              </div>
              
              <button type="submit" disabled={isSubmitting} className="btn btn-glow w-full border-none text-[1.1rem] !py-[1.2rem] mt-4 disabled:opacity-50 disabled:cursor-not-allowed">
                {isSubmitting ? 'Securing Connection...' : 'Confirm Consultation Booking'}
              </button>
              
              <p className="text-center text-text-muted text-[0.8rem] mt-6">
                Payments processed securely. You will be contacted regarding your payment upon confirmation.
              </p>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
