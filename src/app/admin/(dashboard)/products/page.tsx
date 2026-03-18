export default function ManageProducts() {
  return (
    <div className="p-8 fade-in">
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/5">
        <div>
          <h1 className="text-3xl font-heading font-bold text-white mb-2">Products</h1>
          <p className="text-text-muted">Manage the mystical inventory of crystals and gemstones.</p>
        </div>
        <button className="bg-accent-gold text-[#15163a] px-6 py-2 rounded-lg font-bold hover:shadow-[0_0_15px_rgba(201,161,74,0.4)] transition-all">
          + Add Product
        </button>
      </div>

      <div className="bg-[#15163a]/60 border border-white/5 rounded-xl p-6 shadow-[0_5px_20px_rgba(0,0,0,0.3)]">
        <div className="flex gap-4 mb-6">
          <input type="text" placeholder="Search products..." className="bg-[#0b0c2a]/80 border border-white/10 rounded-lg px-4 py-2 text-white text-sm w-64 focus:outline-none focus:border-accent-gold" />
          <select className="bg-[#0b0c2a]/80 border border-white/10 rounded-lg px-4 py-2 text-white text-sm focus:outline-none focus:border-accent-gold">
            <option>All Categories</option>
            <option>Crystals</option>
            <option>Gemstones</option>
            <option>Bracelets</option>
          </select>
        </div>
        <div className="text-center py-16 text-text-muted border border-dashed border-white/10 rounded-lg bg-black/20">
          <span className="text-4xl block mb-4 opacity-50">💎</span>
          <p>Product inventory will be displayed here.</p>
        </div>
      </div>
    </div>
  );
}
