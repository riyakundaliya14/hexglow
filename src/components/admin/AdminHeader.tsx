export default function AdminHeader() {
  return (
    <header className="h-20 bg-[#15163a]/40 border-b border-white/5 backdrop-blur-md px-8 flex items-center justify-between sticky top-0 z-10">
      <div>
        <h2 className="text-xl font-heading font-medium text-white">Dashboard Overview</h2>
        <p className="text-xs text-text-muted">Welcome back, Admin</p>
      </div>
      
      <div className="flex items-center gap-6">
        <button className="text-text-light hover:text-white transition-colors relative">
          <span>🔔</span>
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-accent-glow rounded-full shadow-[0_0_5px_var(--color-accent-glow)]"></span>
        </button>
        <div className="flex items-center gap-3 border-l border-white/10 pl-6 cursor-pointer">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-accent-gold to-accent-glow flex items-center justify-center text-white font-bold text-sm shadow-[0_0_15px_rgba(201,161,74,0.3)]">
            A
          </div>
          <div className="hidden md:block">
            <span className="block text-sm text-white font-medium">Cosmic Admin</span>
            <span className="block text-xs text-text-muted">admin@hexglow.com</span>
          </div>
        </div>
      </div>
    </header>
  );
}
