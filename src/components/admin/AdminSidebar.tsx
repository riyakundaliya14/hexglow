import Link from 'next/link';

export default function AdminSidebar() {
  return (
    <aside className="w-64 bg-[#15163a]/80 border-r border-white/5 h-screen sticky top-0 flex flex-col backdrop-blur-md">
      <div className="p-6 border-b border-white/5">
        <Link href="/admin" className="font-heading text-2xl font-bold text-accent-gold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-white to-accent-gold drop-shadow-[0_0_15px_rgba(201,161,74,0.3)] block">
          HEXGLOW
        </Link>
        <span className="block text-xs uppercase tracking-widest text-accent-glow mt-1 font-semibold">Admin Panel</span>
      </div>
      
      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        <div className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-2 ml-2 mt-4">Dashboard</div>
        <Link href="/admin" className="flex items-center gap-3 px-4 py-3 text-text-light hover:text-white hover:bg-white/5 rounded-lg transition-colors bg-white/5 text-white shadow-[inset_2px_0_0_var(--color-accent-gold)]">
          <span>📊</span> Overview
        </Link>
        
        <div className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-2 ml-2 mt-6">Management</div>
        <Link href="/admin/bookings" className="flex items-center gap-3 px-4 py-3 text-text-light hover:text-white hover:bg-white/5 rounded-lg transition-colors">
          <span>📅</span> Bookings
        </Link>
        <Link href="/admin/products" className="flex items-center gap-3 px-4 py-3 text-text-light hover:text-white hover:bg-white/5 rounded-lg transition-colors">
          <span>💎</span> Products
        </Link>
        <Link href="/admin/blog" className="flex items-center gap-3 px-4 py-3 text-text-light hover:text-white hover:bg-white/5 rounded-lg transition-colors">
          <span>📝</span> Blog Posts
        </Link>
        <Link href="/admin/users" className="flex items-center gap-3 px-4 py-3 text-text-light hover:text-white hover:bg-white/5 rounded-lg transition-colors">
          <span>👥</span> Users
        </Link>
      </nav>
      
      <div className="p-4 border-t border-white/5">
        <Link href="/" className="flex items-center gap-3 px-4 py-3 text-text-muted hover:text-white rounded-lg transition-colors">
          <span>↩️</span> Back to Site
        </Link>
      </div>
    </aside>
  );
}
