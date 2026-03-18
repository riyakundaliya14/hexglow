import Link from 'next/link';

export default function Blog() {
  return (
    <main>
      {/* Page Header */}
      <section className="py-16 pb-8 border-b border-white/5">
        <div className="w-[90%] max-w-[1200px] mx-auto text-center fade-in">
          <h1 className="text-4xl md:text-[3rem] leading-[1.2] mb-6 font-heading font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-accent-gold drop-shadow-[0_0_30px_rgba(201,161,74,0.3)]">
            Cosmic Insights
          </h1>
          <p className="text-base md:text-[1.2rem] text-text-muted m-0 font-light tracking-[2px]">
            Attract abundance and decode your destiny with our free astrology and wellness guides.
          </p>
        </div>
      </section>

      {/* Blog Content */}
      <section className="py-24 pt-16">
        <div className="w-[90%] max-w-[1200px] mx-auto">
          
          {/* Featured Article */}
          <div className="rounded-[15px] overflow-hidden mb-16 bg-[#15163a]/60 border border-accent-glow/30 grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] shadow-[0_10px_40px_rgba(0,0,0,0.5)] fade-in">
            <div className="bg-cover bg-center min-h-[300px] lg:min-h-[400px]" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1515942400420-2b98fed1f515?auto=format&fit=crop&q=80&w=1000')" }}></div>
            <div className="p-10 lg:p-16 flex flex-col justify-center">
              <span className="text-accent-gold text-[0.85rem] mb-3 font-medium">Featured Insight • March 12, 2026</span>
              <h2 className="text-[2.2rem] mb-6 font-heading font-bold text-accent-gold leading-[1.2] text-left">
                Top 5 Lal Kitab Remedies for Immediate Career Growth
              </h2>
              <p className="text-text-muted text-[1.1rem] mb-8 leading-relaxed">
                Feeling stuck in a dead-end job? Ancient Lal Kitab texts offer simple, inexpensive karmic actions you can take today to shift the planetary energy in your 10th house of profession.
              </p>
              <Link href="#" className="btn btn-primary self-start">Read Full Guide</Link>
            </div>
          </div>

          {/* Recent Articles Grid */}
          <div className="text-left mb-8 fade-in">
            <h3 className="text-white text-[1.8rem] font-heading font-bold">Latest Articles</h3>
            <div className="h-[2px] w-[60px] bg-accent-glow mt-2 shadow-[0_0_10px_var(--color-accent-glow)]"></div>
          </div>

          <div className="grid grid-cols-[repeat(auto-fill,minmax(320px,1fr))] gap-10">
            
            {[
              { category: 'Numerology', date: 'March 08, 2026', title: 'What Your Life Path Number Says About Your Finances', excerpt: 'Decoding the financial frequencies hidden within your birth date. Discover if you represent the builder (4), the visionary (11), or the material master (8).', img: 'https://images.unsplash.com/photo-1542475769-d9711736ad97?auto=format&fit=crop&q=80&w=600' },
              { category: 'Relationships', date: 'March 02, 2026', title: 'Kundali Matching: Beyond the Gunas', excerpt: "Why scoring 36/36 Gunas doesn't guarantee a perfect marriage. Learn how modern astrologers evaluate true compatibility and emotional harmony.", img: 'https://images.unsplash.com/photo-1511216335778-7cb8f49fa7a3?auto=format&fit=crop&q=80&w=600' },
              { category: 'Vastu', date: 'February 25, 2026', title: '5 Vastu Mistakes Blocking Wealth In Your Home', excerpt: 'Is your home layout accidentally repelling money? Check these five common architectural flaws and learn how to fix them without breaking walls.', img: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=600' },
              { category: 'Gemology', date: 'February 18, 2026', title: 'Blue Sapphire: The Stone of Instant Karma', excerpt: 'Famous for its dramatic, fast-acting results. Find out why Neelam (Blue Sapphire) should never be worn without a precise Saturn (Shani) chart analysis.', img: 'https://images.unsplash.com/photo-1621245059737-88af7bfbd274?auto=format&fit=crop&q=80&w=600' },
              { category: 'Crystals', date: 'February 10, 2026', title: 'How to Cleanse and Charge Your Bracelets', excerpt: 'Crystals absorb negative energy over time. Learn the exact methods using moonlight, salt, and sage to ensure your protective stones remain powerful.', img: 'https://images.unsplash.com/photo-1598514982205-f36b96d1ea8d?auto=format&fit=crop&q=80&w=600' },
              { category: 'Career', date: 'January 29, 2026', title: 'Job vs. Business: What Your 10th House Says', excerpt: "Stop struggling in the wrong lane. This beginner's guide helps you identify whether your planetary alignment favors corporate climbing or entrepreneurship.", img: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=600' },
            ].map((post, index) => (
              <div key={index} className="bg-[#15163a]/40 border border-white/5 rounded-xl overflow-hidden transition-all duration-400 flex flex-col group hover:-translate-y-2 hover:shadow-[0_15px_30px_rgba(0,0,0,0.5),0_0_15px_rgba(201,161,74,0.2)] hover:border-accent-gold/30 fade-in">
                <div className="h-[220px] bg-cover bg-center relative" style={{ backgroundImage: `url('${post.img}')` }}>
                  <span className="absolute top-4 left-4 bg-accent-glow text-white py-1 px-3 rounded-full text-[0.75rem] uppercase tracking-[1px] font-semibold">{post.category}</span>
                </div>
                <div className="p-7 flex-1 flex flex-col">
                  <span className="text-accent-gold text-[0.85rem] mb-3 font-medium">{post.date}</span>
                  <h3 className="text-[1.3rem] text-white mb-4 leading-[1.4] font-heading font-bold">{post.title}</h3>
                  <p className="text-text-muted text-[0.95rem] mb-6 flex-1 leading-relaxed">{post.excerpt}</p>
                  <Link href="#" className="text-accent-gold font-semibold inline-flex items-center gap-2 uppercase text-[0.85rem] tracking-[1px] after:content-['→'] after:transition-transform after:duration-300 group-hover:after:translate-x-1.5">
                    Read Article
                  </Link>
                </div>
              </div>
            ))}

          </div>
          
          <div className="text-center mt-16 fade-in">
            <button className="btn btn-outline py-4 px-12">Load More Articles</button>
          </div>
          
        </div>
      </section>
    </main>
  );
}
