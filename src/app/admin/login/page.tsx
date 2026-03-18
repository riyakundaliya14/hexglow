import Link from 'next/link';

export default function AdminLogin() {
  return (
    <main className="min-h-screen flex items-center justify-center p-4 bg-[#0b0c2a] relative overflow-hidden fade-in">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent-glow/10 blur-[100px] rounded-full pointer-events-none"></div>

      <div className="w-full max-w-[450px] bg-[#15163a]/80 border border-accent-gold/20 rounded-2xl p-10 pt-12 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] relative z-10">
        <div className="text-center mb-8">
          <Link href="/" className="font-heading text-3xl font-bold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-white to-accent-gold drop-shadow-[0_0_15px_rgba(201,161,74,0.3)] inline-block mb-2">
            HEXGLOW
          </Link>
          <p className="text-text-muted text-sm uppercase tracking-[3px] font-semibold text-accent-glow">Admin Portal</p>
        </div>
        
        <form>
          <div className="mb-6">
            <label className="block mb-2 text-text-light text-sm font-medium">Administrator Email</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted">✉️</span>
              <input type="email" required className="w-full pl-12 pr-4 py-3 bg-[#0b0c2a]/80 border border-white/5 rounded-lg text-white font-body focus:outline-none focus:border-accent-gold/50 focus:shadow-[0_0_15px_rgba(201,161,74,0.15)] transition-all" placeholder="admin@hexglow.com" />
            </div>
          </div>
          
          <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
              <label className="text-text-light text-sm font-medium">Password</label>
            </div>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted">🔒</span>
              <input type="password" required className="w-full pl-12 pr-4 py-3 bg-[#0b0c2a]/80 border border-white/5 rounded-lg text-white font-body focus:outline-none focus:border-accent-gold/50 focus:shadow-[0_0_15px_rgba(201,161,74,0.15)] transition-all" placeholder="••••••••" />
            </div>
          </div>
          
          <button type="submit" className="btn btn-glow w-full border-none text-[1.05rem] !py-3.5 mb-6 relative overflow-hidden group">
            <span className="relative z-10 font-semibold tracking-wide flex items-center justify-center gap-2">
              Authenticate <span>→</span>
            </span>
          </button>
        </form>
        
        <div className="mt-8 pt-6 border-t border-white/5 text-center">
          <p className="text-xs text-text-muted flex items-center justify-center gap-2">
            <span>🛡️</span> Secure Cosmic Connection
          </p>
        </div>
      </div>
    </main>
  );
}
