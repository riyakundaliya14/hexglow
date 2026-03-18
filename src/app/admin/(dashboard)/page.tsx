export default function AdminDashboard() {
  const stats = [
    { label: 'Total Revenue', value: '$12,450', trend: '+14%', isPositive: true },
    { label: 'Active Bookings', value: '42', trend: '+5%', isPositive: true },
    { label: 'Products Sold', value: '128', trend: '-2%', isPositive: false },
    { label: 'New Users', value: '89', trend: '+22%', isPositive: true },
  ];

  const recentBookings = [
    { id: 'BK-1042', user: 'Sarah Jenkins', service: 'Vastu Consultation', date: 'Mar 19, 2026', status: 'Pending' },
    { id: 'BK-1041', user: 'Michael Chen', service: 'Career Guidance', date: 'Mar 18, 2026', status: 'Completed' },
    { id: 'BK-1040', user: 'Emma Thorne', service: 'Lal Kitab Remedies', date: 'Mar 16, 2026', status: 'Completed' },
    { id: 'BK-1039', user: 'David Kumar', service: 'Numerology', date: 'Mar 15, 2026', status: 'Cancelled' },
  ];

  return (
    <div className="p-8 fade-in">
      <div className="mb-8">
        <h1 className="text-3xl font-heading font-bold text-white mb-2">Welcome to the Nexus</h1>
        <p className="text-text-muted">Here's what's happening in your cosmic empire today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {stats.map((stat, i) => (
          <div key={i} className="bg-[#15163a]/60 border border-white/5 rounded-xl p-6 shadow-[0_5px_20px_rgba(0,0,0,0.3)] hover:border-accent-gold/30 transition-colors">
            <p className="text-sm text-text-muted mb-1">{stat.label}</p>
            <div className="flex items-end justify-between">
              <h3 className="text-3xl font-bold font-heading text-white">{stat.value}</h3>
              <span className={`text-sm font-medium ${stat.isPositive ? 'text-[#25D366]' : 'text-red-400'}`}>
                {stat.trend}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Bookings Chart/List */}
        <div className="lg:col-span-2 bg-[#15163a]/60 border border-white/5 rounded-xl p-6 shadow-[0_5px_20px_rgba(0,0,0,0.3)]">
          <div className="flex items-center justify-between mb-6 border-b border-white/5 pb-4">
            <h3 className="text-xl font-heading font-semibold text-white">Recent Consultations</h3>
            <button className="text-sm text-accent-gold hover:text-white transition-colors">View All</button>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="text-text-muted text-sm border-b border-white/5">
                  <th className="pb-3 font-medium">ID</th>
                  <th className="pb-3 font-medium">Client</th>
                  <th className="pb-3 font-medium">Service</th>
                  <th className="pb-3 font-medium">Date</th>
                  <th className="pb-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {recentBookings.map((booking, i) => (
                  <tr key={i} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                    <td className="py-4 text-text-muted">{booking.id}</td>
                    <td className="py-4 font-medium text-white">{booking.user}</td>
                    <td className="py-4 text-text-light">{booking.service}</td>
                    <td className="py-4 text-text-muted">{booking.date}</td>
                    <td className="py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium bg-black/40 border ${
                        booking.status === 'Completed' ? 'text-[#25D366] border-[#25D366]/30' : 
                        booking.status === 'Pending' ? 'text-accent-gold border-accent-gold/30' : 
                        'text-red-400 border-red-400/30'
                      }`}>
                        {booking.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-[#15163a]/60 border border-accent-glow/20 rounded-xl p-6 shadow-[0_5px_20px_rgba(0,0,0,0.3)] h-fit relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-accent-glow/10 blur-[50px] rounded-full pointer-events-none"></div>
          <h3 className="text-xl font-heading font-semibold text-white mb-6">Quick Actions</h3>
          
          <div className="space-y-4 relative z-10">
            <button className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-accent-gold to-[#e8c06b] hover:shadow-[0_0_15px_rgba(201,161,74,0.4)] text-[#15163a] py-3 rounded-lg font-bold transition-all">
              <span>+</span> Add New Product
            </button>
            <button className="w-full flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white py-3 rounded-lg font-medium transition-all">
              <span>✍️</span> Draft Blog Post
            </button>
            <button className="w-full flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white py-3 rounded-lg font-medium transition-all">
              <span>📅</span> Manage Schedule
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
