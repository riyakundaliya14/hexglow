import Link from 'next/link';

export default function Home() {
  return (
    <main>
      {/* Hero Section */}
      <section className="h-[calc(100vh-80px)] flex items-center text-center relative overflow-hidden">
        <div className="w-[90%] max-w-[1200px] mx-auto">
          <div className="max-w-[800px] mx-auto z-10 fade-in">
            <div className="float text-[3rem] mb-4 text-shadow-[0_0_20px_rgba(201,161,74,0.8)]">
              ✨ 🌙 🔮
            </div>
            <h1 className="text-4xl md:text-[4rem] leading-[1.2] mb-6 font-heading font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-accent-gold drop-shadow-[0_0_30px_rgba(201,161,74,0.3)]">
              Unlock Your Destiny<br />with Hexglow
            </h1>
            <p className="text-base md:text-[1.2rem] text-text-muted mb-10 font-light tracking-[2px]">
              Personalized astrology consultations, numerology insights, and curated spiritual products to align your energy with the universe.
            </p>
            <div className="flex gap-6 justify-center flex-col sm:flex-row">
              <Link href="/booking" className="btn btn-primary">
                Book Consultation
              </Link>
              <Link href="/services" className="btn btn-outline">
                Explore Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-24">
        <div className="w-[90%] max-w-[1200px] mx-auto">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-[2.5rem] mb-4 font-heading text-accent-gold font-bold relative inline-block after:content-[''] after:absolute after:-bottom-2.5 after:left-1/2 after:-translate-x-1/2 after:w-[60px] after:h-[2px] after:bg-accent-glow after:shadow-[0_0_10px_var(--color-accent-glow)]">
              Our Services
            </h2>
            <p className="text-text-muted max-w-[600px] mx-auto mt-6">
              Align your energy with the universe through our specialized astrology and wellness offerings.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-[#15163a]/60 border border-white/5 rounded-xl p-10 transition-all duration-400 backdrop-blur-sm text-center relative overflow-hidden group hover:-translate-y-2.5 hover:shadow-[0_15px_30px_rgba(0,0,0,0.5),0_0_15px_rgba(138,43,226,0.2)] hover:border-accent-glow/30 before:content-[''] before:absolute before:top-0 before:-left-full before:w-full before:h-[2px] before:bg-gradient-to-r before:from-transparent before:to-accent-glow before:transition-all before:duration-500 group-hover:before:left-full fade-in">
              <div className="text-[3rem] mb-6 text-accent-gold drop-shadow-[0_0_15px_rgba(201,161,74,0.4)]">🔢</div>
              <h3 className="text-[1.4rem] mb-4 text-white font-heading font-bold">Numerology</h3>
              <p className="text-text-muted text-[0.95rem] mb-6">Discover the hidden meanings of your numbers to unlock career, relationship, and life success.</p>
              <Link href="/services" className="btn btn-outline !text-[0.8rem] !py-2 !px-4">Learn More</Link>
            </div>
            
            <div className="bg-[#15163a]/60 border border-accent-gold/30 rounded-xl p-10 transition-all duration-400 backdrop-blur-sm text-center relative overflow-hidden group shadow-[0_0_20px_rgba(201,161,74,0.1)] hover:-translate-y-2.5 hover:shadow-[0_15px_30px_rgba(0,0,0,0.5),0_0_15px_rgba(138,43,226,0.2)] hover:border-accent-glow/30 before:content-[''] before:absolute before:top-0 before:-left-full before:w-full before:h-[2px] before:bg-gradient-to-r before:from-transparent before:to-accent-glow before:transition-all before:duration-500 group-hover:before:left-full fade-in">
              <div className="text-[3rem] mb-6 text-accent-gold drop-shadow-[0_0_15px_rgba(201,161,74,0.4)]">📖</div>
              <h3 className="text-[1.4rem] mb-4 text-white font-heading font-bold">Lal Kitab Remedies</h3>
              <p className="text-text-muted text-[0.95rem] mb-6">Practical, cost-effective karmic remedies to solve deep-rooted life problems quickly.</p>
              <Link href="/services" className="btn btn-primary !text-[0.8rem] !py-2 !px-4">Learn More</Link>
            </div>
            
            <div className="bg-[#15163a]/60 border border-white/5 rounded-xl p-10 transition-all duration-400 backdrop-blur-sm text-center relative overflow-hidden group hover:-translate-y-2.5 hover:shadow-[0_15px_30px_rgba(0,0,0,0.5),0_0_15px_rgba(138,43,226,0.2)] hover:border-accent-glow/30 before:content-[''] before:absolute before:top-0 before:-left-full before:w-full before:h-[2px] before:bg-gradient-to-r before:from-transparent before:to-accent-glow before:transition-all before:duration-500 group-hover:before:left-full fade-in">
              <div className="text-[3rem] mb-6 text-accent-gold drop-shadow-[0_0_15px_rgba(201,161,74,0.4)]">🏠</div>
              <h3 className="text-[1.4rem] mb-4 text-white font-heading font-bold">Vastu Shastra</h3>
              <p className="text-text-muted text-[0.95rem] mb-6">Harmonize your home or office layout to attract wealth, health, and positive planetary energy.</p>
              <Link href="/services" className="btn btn-outline !text-[0.8rem] !py-2 !px-4">Learn More</Link>
            </div>

            <div className="bg-[#15163a]/60 border border-accent-gold/30 rounded-xl p-10 transition-all duration-400 backdrop-blur-sm text-center relative overflow-hidden group shadow-[0_0_20px_rgba(201,161,74,0.1)] hover:-translate-y-2.5 hover:shadow-[0_15px_30px_rgba(0,0,0,0.5),0_0_15px_rgba(138,43,226,0.2)] hover:border-accent-glow/30 before:content-[''] before:absolute before:top-0 before:-left-full before:w-full before:h-[2px] before:bg-gradient-to-r before:from-transparent before:to-accent-glow before:transition-all before:duration-500 group-hover:before:left-full fade-in block md:hidden lg:block">
              <div className="text-[3rem] mb-6 text-accent-gold drop-shadow-[0_0_15px_rgba(201,161,74,0.4)]">💼</div>
              <h3 className="text-[1.4rem] mb-4 text-white font-heading font-bold">Career Guidance</h3>
              <p className="text-text-muted text-[0.95rem] mb-6">Discover what profession guarantees success and fame based on your planetary positions.</p>
              <Link href="/services" className="btn btn-primary !text-[0.8rem] !py-2 !px-4">Learn More</Link>
            </div>

            <div className="bg-[#15163a]/60 border border-white/5 rounded-xl p-10 transition-all duration-400 backdrop-blur-sm text-center relative overflow-hidden group hover:-translate-y-2.5 hover:shadow-[0_15px_30px_rgba(0,0,0,0.5),0_0_15px_rgba(138,43,226,0.2)] hover:border-accent-glow/30 before:content-[''] before:absolute before:top-0 before:-left-full before:w-full before:h-[2px] before:bg-gradient-to-r before:from-transparent before:to-accent-glow before:transition-all before:duration-500 group-hover:before:left-full fade-in block md:hidden lg:block text-center">
              <div className="text-[3rem] mb-6 text-accent-gold drop-shadow-[0_0_15px_rgba(201,161,74,0.4)]">❤️</div>
              <h3 className="text-[1.4rem] mb-4 text-white font-heading font-bold">Relationship Guidance</h3>
              <p className="text-text-muted text-[0.95rem] mb-6">Check birth chart compatibility to ensure long-lasting harmony in love and marriage.</p>
              <Link href="/services" className="btn btn-outline !text-[0.8rem] !py-2 !px-4">Learn More</Link>
            </div>
          </div>
        </div>
      </section>

      {/* About Astrologers */}
      <section className="py-24 bg-[#0B0C2A]/50 backdrop-blur-sm">
        <div className="w-[90%] max-w-[1200px] mx-auto">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-[2.5rem] mb-4 font-heading text-accent-gold font-bold relative inline-block after:content-[''] after:absolute after:-bottom-2.5 after:left-1/2 after:-translate-x-1/2 after:w-[60px] after:h-[2px] after:bg-accent-glow after:shadow-[0_0_10px_var(--color-accent-glow)]">
              Guided By Experts
            </h2>
            <p className="text-text-muted max-w-[600px] mx-auto mt-6">
              Consult with our leading specialists in astrology, numerology, and cosmic healing.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex flex-col bg-secondary-bg rounded-[15px] overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.3)] fade-in">
              <div className="w-full h-[350px] bg-cover bg-center relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-1/2 after:bg-gradient-to-t after:from-secondary-bg after:to-transparent" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=600')" }}></div>
              <div className="p-8 text-center bg-secondary-bg">
                <h3 className="text-[1.6rem] text-accent-gold mb-2 font-heading font-bold">Dr. Hittisha</h3>
                <div className="flex flex-wrap gap-2 justify-center mb-6">
                  <span className="bg-accent-glow/10 text-accent-glow py-1 px-3 rounded-full text-[0.8rem] border border-accent-glow/30">Numerology</span>
                  <span className="bg-accent-glow/10 text-accent-glow py-1 px-3 rounded-full text-[0.8rem] border border-accent-glow/30">Lal Kitab</span>
                  <span className="bg-accent-glow/10 text-accent-glow py-1 px-3 rounded-full text-[0.8rem] border border-accent-glow/30">Vastu</span>
                </div>
                <p className="text-text-muted text-[0.9rem] mb-6">Renowned expert in decoding numerical patterns and providing actionable karmic remedies.</p>
                <Link href="/booking" className="btn btn-outline block w-full">Consult Dr. Hittisha</Link>
              </div>
            </div>
            
            <div className="flex flex-col bg-secondary-bg rounded-[15px] overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.3)] fade-in">
              <div className="w-full h-[350px] bg-cover bg-center relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-1/2 after:bg-gradient-to-t after:from-secondary-bg after:to-transparent" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=600')" }}></div>
              <div className="p-8 text-center bg-secondary-bg">
                <h3 className="text-[1.6rem] text-accent-gold mb-2 font-heading font-bold">Nishant Surani</h3>
                <div className="flex flex-wrap gap-2 justify-center mb-6">
                  <span className="bg-accent-glow/10 text-accent-glow py-1 px-3 rounded-full text-[0.8rem] border border-accent-glow/30">Astrology</span>
                  <span className="bg-accent-glow/10 text-accent-glow py-1 px-3 rounded-full text-[0.8rem] border border-accent-glow/30">Career Guidance</span>
                  <span className="bg-accent-glow/10 text-accent-glow py-1 px-3 rounded-full text-[0.8rem] border border-accent-glow/30">Gemstones</span>
                </div>
                <p className="text-text-muted text-[0.9rem] mb-6">Guiding professionals towards immense success through birth chart analysis and gemology.</p>
                <Link href="/booking" className="btn btn-outline block w-full">Consult Nishant</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24">
        <div className="w-[90%] max-w-[1200px] mx-auto">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-[2.5rem] mb-4 font-heading text-accent-gold font-bold relative inline-block after:content-[''] after:absolute after:-bottom-2.5 after:left-1/2 after:-translate-x-1/2 after:w-[60px] after:h-[2px] after:bg-accent-glow after:shadow-[0_0_10px_var(--color-accent-glow)]">
              Spiritual Apothecary
            </h2>
            <p className="text-text-muted max-w-[600px] mx-auto mt-6">
              Authentic crystals, gemstones, and trees energized for your specific life goals.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-[#15163a]/60 border border-white/5 rounded-xl p-0 transition-all duration-400 backdrop-blur-sm relative overflow-hidden group hover:-translate-y-2.5 hover:shadow-[0_15px_30px_rgba(0,0,0,0.5),0_0_15px_rgba(138,43,226,0.2)] hover:border-accent-glow/30 before:content-[''] before:absolute before:top-0 before:-left-full before:w-full before:h-[2px] before:bg-gradient-to-r before:from-transparent before:to-accent-glow before:transition-all before:duration-500 group-hover:before:left-full fade-in flex flex-col text-left">
              <div className="w-full h-[250px] bg-[#1a1a3a] flex items-center justify-center bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1515942400420-2b98fed1f515?auto=format&fit=crop&q=80&w=400')" }}></div>
              <div className="p-6">
                <h3 className="text-[1.4rem] mb-4 text-white font-heading font-bold">Amethyst Cluster</h3>
                <p className="text-text-muted text-[0.95rem] mb-6">For intuition, anxiety relief, and spiritual protection.</p>
                <p className="color-accent-gold font-bold text-[1.2rem] my-2 text-[#C9A14A]">$45.00</p>
                <Link href="/shop" className="btn btn-primary block w-full text-center mt-4">Add to Cart</Link>
              </div>
            </div>
            
            <div className="bg-[#15163a]/60 border border-white/5 rounded-xl p-0 transition-all duration-400 backdrop-blur-sm relative overflow-hidden group hover:-translate-y-2.5 hover:shadow-[0_15px_30px_rgba(0,0,0,0.5),0_0_15px_rgba(138,43,226,0.2)] hover:border-accent-glow/30 before:content-[''] before:absolute before:top-0 before:-left-full before:w-full before:h-[2px] before:bg-gradient-to-r before:from-transparent before:to-accent-glow before:transition-all before:duration-500 group-hover:before:left-full fade-in flex flex-col text-left">
              <div className="w-full h-[250px] bg-[#1a1a3a] flex items-center justify-center bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1588801867165-27663e8a4bb8?auto=format&fit=crop&q=80&w=400')" }}></div>
              <div className="p-6">
                <h3 className="text-[1.4rem] mb-4 text-white font-heading font-bold">Citrine Wealth Bracelet</h3>
                <p className="text-text-muted text-[0.95rem] mb-6">Attract prosperity, career growth, and financial abundance.</p>
                <p className="color-accent-gold font-bold text-[1.2rem] my-2 text-[#C9A14A]">$35.00</p>
                <Link href="/shop" className="btn btn-primary block w-full text-center mt-4">Add to Cart</Link>
              </div>
            </div>
            
            <div className="bg-[#15163a]/60 border border-white/5 rounded-xl p-0 transition-all duration-400 backdrop-blur-sm relative overflow-hidden group hover:-translate-y-2.5 hover:shadow-[0_15px_30px_rgba(0,0,0,0.5),0_0_15px_rgba(138,43,226,0.2)] hover:border-accent-glow/30 before:content-[''] before:absolute before:top-0 before:-left-full before:w-full before:h-[2px] before:bg-gradient-to-r before:from-transparent before:to-accent-glow before:transition-all before:duration-500 group-hover:before:left-full fade-in flex flex-col text-left">
              <div className="w-full h-[250px] bg-[#1a1a3a] flex items-center justify-center bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1629851720883-92f746761665?auto=format&fit=crop&q=80&w=400')" }}></div>
              <div className="p-6">
                <h3 className="text-[1.4rem] mb-4 text-white font-heading font-bold">Rose Quartz Tree</h3>
                <p className="text-text-muted text-[0.95rem] mb-6">Enhance self-love, heal emotional wounds, and attract romance.</p>
                <p className="color-accent-gold font-bold text-[1.2rem] my-2 text-[#C9A14A]">$65.00</p>
                <Link href="/shop" className="btn btn-primary block w-full text-center mt-4">Add to Cart</Link>
              </div>
            </div>
          </div>
          
          <div className="text-center mt-12">
            <Link href="/shop" className="btn btn-glow inline-block">View Full Shop</Link>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 relative overflow-hidden bg-gradient-to-br from-accent-glow/20 to-accent-gold/10">
        <div className="w-[90%] max-w-[1200px] mx-auto text-center relative z-10">
          <h2 className="text-4xl md:text-[3rem] leading-[1.2] mb-6 font-heading font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-accent-gold drop-shadow-[0_0_30px_rgba(201,161,74,0.3)]">
            Guidance Written in the Stars
          </h2>
          <p className="text-base md:text-[1.2rem] text-white mb-10 font-light tracking-[2px]">
            Take the first step towards a balanced, prosperous life.
          </p>
          <Link href="/booking" className="btn btn-primary text-[1.1rem] py-4 px-10">
            Schedule Your Session Today
          </Link>
        </div>
      </section>
    </main>
  );
}
