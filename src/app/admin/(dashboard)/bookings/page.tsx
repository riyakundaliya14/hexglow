'use client';

import { createClient } from '@/utils/supabase/client';
import { useEffect, useState } from 'react';

export default function ManageBookings() {
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchBookings = async () => {
      const supabase = createClient();
      try {
        const { data, error } = await supabase
          .from('bookings')
          .select('*')
          .order('created_at', { ascending: false });
          
        if (error) throw error;
        setBookings(data || []);
      } catch (err: any) {
        console.error(err);
        setError(err.message || 'Failed to fetch bookings from the Database.');
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, []);

  return (
    <div className="p-8 fade-in">
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/5">
        <div>
          <h1 className="text-3xl font-heading font-bold text-white mb-2">Bookings</h1>
          <p className="text-text-muted">Manage all incoming cosmic consultations.</p>
        </div>
        <button className="bg-accent-gold text-[#15163a] px-6 py-2 rounded-lg font-bold hover:shadow-[0_0_15px_rgba(201,161,74,0.4)] transition-all">
          + New Booking
        </button>
      </div>

      <div className="bg-[#15163a]/60 border border-white/5 rounded-xl p-6 shadow-[0_5px_20px_rgba(0,0,0,0.3)]">
        <div className="flex gap-4 mb-6">
          <input type="text" placeholder="Search bookings..." className="bg-[#0b0c2a]/80 border border-white/10 rounded-lg px-4 py-2 text-white text-sm w-64 focus:outline-none focus:border-accent-gold" />
          <select className="bg-[#0b0c2a]/80 border border-white/10 rounded-lg px-4 py-2 text-white text-sm focus:outline-none focus:border-accent-gold">
            <option>All Statuses</option>
            <option>Pending</option>
            <option>Completed</option>
            <option>Cancelled</option>
          </select>
        </div>
        
        {loading ? (
          <div className="text-center py-16 text-text-muted">Loading bookings from database...</div>
        ) : error ? (
           <div className="text-center py-16 text-red-400 bg-red-500/10 border border-red-500/30 rounded-lg font-medium">
             {error}
           </div>
        ) : bookings.length === 0 ? (
          <div className="text-center py-16 text-text-muted border border-dashed border-white/10 rounded-lg bg-black/20">
            <span className="text-4xl block mb-4 opacity-50">📅</span>
            <p>The booking records are currently empty. Waiting for clients to book!</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="text-text-muted text-sm border-b border-white/5">
                  <th className="pb-3 font-medium">Date & Time</th>
                  <th className="pb-3 font-medium">Client Detail</th>
                  <th className="pb-3 font-medium">Service Info</th>
                  <th className="pb-3 font-medium">Astrologer</th>
                  <th className="pb-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {bookings.map((b) => (
                  <tr key={b.id} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                    <td className="py-4 text-text-muted whitespace-nowrap">{b.booking_date} @ {b.time_slot}</td>
                    <td className="py-4 font-medium text-white">
                      {b.full_name}
                      <span className="block text-xs font-normal text-text-muted mt-1">{b.email}</span>
                      <span className="block text-xs font-normal text-text-muted mt-0.5">{b.phone}</span>
                    </td>
                    <td className="py-4 text-text-light">
                      {b.service_id}
                      {b.birth_details && (
                         <span className="block text-xs text-text-muted mt-1 max-w-[200px] truncate" title={b.birth_details}>
                           <i>Birth: {b.birth_details}</i>
                         </span>
                      )}
                    </td>
                    <td className="py-4 text-text-muted">{b.astrologer_id}</td>
                    <td className="py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium bg-black/40 border ${
                        b.status === 'Completed' ? 'text-[#25D366] border-[#25D366]/30' : 
                        b.status === 'Pending' ? 'text-accent-gold border-accent-gold/30' : 
                        'text-red-400 border-red-400/30'
                      }`}>
                        {b.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
