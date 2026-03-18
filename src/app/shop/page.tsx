'use client';

import Link from 'next/link';

export default function Shop() {
  return (
    <main>
      {/* Page Header */}
      <section className="py-16 pb-8 border-b border-white/5">
        <div className="w-[90%] max-w-[1200px] mx-auto text-center fade-in">
          <h1 className="text-4xl md:text-[3rem] leading-[1.2] mb-6 font-heading font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-accent-gold drop-shadow-[0_0_30px_rgba(201,161,74,0.3)]">
            Cosmic Apothecary
          </h1>
          <p className="text-base md:text-[1.2rem] text-text-muted m-0 font-light tracking-[2px]">
            Energized crystals and gemstones for healing and manifestation.
          </p>
        </div>
      </section>

      {/* Shop Content */}
      <section className="py-24 pt-16">
        <div className="w-[90%] max-w-[1200px] mx-auto flex flex-col md:flex-row gap-12 fade-in">
          
          {/* Sidebar */}
          <aside className="w-full md:w-[250px] shrink-0 bg-[#15163a]/40 p-8 rounded-xl border border-white/5 h-fit">
            <h3 className="text-accent-gold text-[1.2rem] mb-4 pb-2 border-b border-accent-gold/30 font-heading font-bold">Categories</h3>
            <ul className="list-none mb-8">
              <li className="mb-3"><label className="flex items-center gap-2 text-text-light cursor-pointer hover:text-accent-gold transition-colors"><input type="checkbox" defaultChecked className="accent-accent-gold" /> All Products (24)</label></li>
              <li className="mb-3"><label className="flex items-center gap-2 text-text-light cursor-pointer hover:text-accent-gold transition-colors"><input type="checkbox" className="accent-accent-gold" /> Crystals (8)</label></li>
              <li className="mb-3"><label className="flex items-center gap-2 text-text-light cursor-pointer hover:text-accent-gold transition-colors"><input type="checkbox" className="accent-accent-gold" /> Gemstones (6)</label></li>
              <li className="mb-3"><label className="flex items-center gap-2 text-text-light cursor-pointer hover:text-accent-gold transition-colors"><input type="checkbox" className="accent-accent-gold" /> Bracelets (5)</label></li>
              <li className="mb-3"><label className="flex items-center gap-2 text-text-light cursor-pointer hover:text-accent-gold transition-colors"><input type="checkbox" className="accent-accent-gold" /> Crystal Trees (5)</label></li>
            </ul>
            
            <h3 className="text-accent-gold text-[1.2rem] mb-4 pb-2 border-b border-accent-gold/30 font-heading font-bold">Intentions</h3>
            <ul className="list-none">
              <li className="mb-3"><label className="flex items-center gap-2 text-text-light cursor-pointer hover:text-accent-gold transition-colors"><input type="checkbox" className="accent-accent-gold" /> Wealth & Success</label></li>
              <li className="mb-3"><label className="flex items-center gap-2 text-text-light cursor-pointer hover:text-accent-gold transition-colors"><input type="checkbox" className="accent-accent-gold" /> Love & Relationships</label></li>
              <li className="mb-3"><label className="flex items-center gap-2 text-text-light cursor-pointer hover:text-accent-gold transition-colors"><input type="checkbox" className="accent-accent-gold" /> Health & Healing</label></li>
              <li className="mb-3"><label className="flex items-center gap-2 text-text-light cursor-pointer hover:text-accent-gold transition-colors"><input type="checkbox" className="accent-accent-gold" /> Protection</label></li>
            </ul>
          </aside>
          
          {/* Products */}
          <div className="flex-1 grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-8">
            
            {[
              { type: 'Crystal', name: 'Amethyst Cluster', desc: 'For intuition, anxiety relief, and spiritual protection.', price: '$45.00', img: 'https://images.unsplash.com/photo-1599839619722-39751411ea63?auto=format&fit=crop&q=80&w=400' },
              { type: 'Bracelet', name: 'Citrine Wealth Bracelet', desc: 'Attract prosperity, career growth, and financial abundance.', price: '$35.00', img: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=400' },
              { type: 'Tree', name: 'Rose Quartz Tree', desc: 'Enhance self-love, heal emotional wounds, and attract romance.', price: '$65.00', img: 'https://images.unsplash.com/photo-1596773327663-d143c7b9bc0f?auto=format&fit=crop&q=80&w=400' },
              { type: 'Gemstone', name: 'Certified Blue Sapphire', desc: "Saturn's stone. Extremely powerful for career authority and discipline.", price: '$850.00', img: 'https://images.unsplash.com/photo-1606013324647-7b6c59b66bb9?auto=format&fit=crop&q=80&w=400' },
              { type: 'Crystal', name: 'Clear Quartz Point', desc: 'Master healer. Amplifies energy, thought, and intentions.', price: '$28.00', img: 'https://images.unsplash.com/photo-1597893113979-d754e0b0eaba?auto=format&fit=crop&q=80&w=400' },
              { type: 'Bracelet', name: "Tiger's Eye Protection", desc: 'A stone of protection that may also bring good luck to the wearer.', price: '$32.00', img: 'https://images.unsplash.com/photo-1573408301145-b98c6b755db6?auto=format&fit=crop&q=80&w=400' },
            ].map((product, index) => (
              <div key={index} className="bg-[#15163a]/60 border border-white/5 rounded-xl p-0 transition-all duration-400 backdrop-blur-sm relative overflow-hidden group hover:-translate-y-2.5 hover:shadow-[0_15px_30px_rgba(0,0,0,0.5),0_0_15px_rgba(138,43,226,0.2)] hover:border-accent-glow/30 before:content-[''] before:absolute before:top-0 before:-left-full before:w-full before:h-[2px] before:bg-gradient-to-r before:from-transparent before:to-accent-glow before:transition-all before:duration-500 group-hover:before:left-full flex flex-col text-left">
                <div className="w-full h-[250px] bg-[#1a1a3a] flex items-center justify-center bg-cover bg-center" style={{ backgroundImage: `url('${product.img}')` }}></div>
                <div className="p-6 flex flex-col flex-1">
                  <span className="text-[0.8rem] text-accent-glow uppercase font-semibold">{product.type}</span>
                  <h3 className="text-[1.4rem] my-2 text-white font-heading font-bold">{product.name}</h3>
                  <p className="text-text-muted text-[0.95rem] mb-4 flex-1">{product.desc}</p>
                  <p className="text-accent-gold font-bold text-[1.2rem] mb-4">{product.price}</p>
                  <button className="btn btn-primary w-full border-none text-[0.9rem] !py-3" onClick={() => alert('Added to cart!')}>Add to Cart</button>
                </div>
              </div>
            ))}

          </div>
        </div>
      </section>
    </main>
  );
}
