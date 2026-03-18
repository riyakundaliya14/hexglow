import Link from 'next/link';

export default function About() {
  return (
    <main>
      {/* Page Header */}
      <section className="py-16 pb-8 border-b border-white/5">
        <div className="w-[90%] max-w-[1200px] mx-auto text-center fade-in">
          <h1 className="text-4xl md:text-[3rem] leading-[1.2] mb-6 font-heading font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-accent-gold drop-shadow-[0_0_30px_rgba(201,161,74,0.3)]">
            Our Philosophy
          </h1>
          <p className="text-base md:text-[1.2rem] text-text-muted m-0 font-light tracking-[2px]">
            Combining ancient astrology with modern life guidance
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-24">
        <div className="w-[90%] max-w-[1200px] mx-auto fade-in">
          <div className="max-w-[800px] mx-auto text-center text-text-muted text-[1.1rem] leading-[1.8]">
            <p className="mb-8">
              Welcome to Hexglow, a sanctuary where ancient wisdom meets contemporary challenges. We believe that the universe has a profound impact on our daily lives, and by understanding its language, we can navigate life's complexities with clarity and confidence.
            </p>
            <p>
              Our mission is to decode the celestial influences affecting your career, relationships, and well-being. Whether you seek the structural harmony of Vastu, the numeric alignment of Numerology, or the transformative remedies of Lal Kitab, Hexglow provides premium, spiritually grounded guidance.
            </p>
          </div>
        </div>
      </section>

      {/* Astrologers Section */}
      <section className="py-24 bg-[#0B0C2A]/50 backdrop-blur-sm">
        <div className="w-[90%] max-w-[1200px] mx-auto">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-[2.5rem] mb-4 font-heading text-accent-gold font-bold relative inline-block after:content-[''] after:absolute after:-bottom-2.5 after:left-1/2 after:-translate-x-1/2 after:w-[60px] after:h-[2px] after:bg-accent-glow after:shadow-[0_0_10px_var(--color-accent-glow)]">
              Meet Our Experts
            </h2>
            <p className="text-text-muted max-w-[600px] mx-auto mt-6">
              Dedicated professionals committed to your spiritual and material success.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <div className="flex flex-col bg-transparent shadow-none fade-in">
              <div className="w-full h-[400px] rounded-xl bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=600')" }}></div>
              <div className="text-left py-8">
                <h3 className="text-[1.6rem] text-accent-gold mb-2 font-heading font-bold">Dr. Hittisha</h3>
                <p className="text-accent-gold mb-4 font-medium">Ph.D. in Vedic Sciences</p>
                <p className="text-text-muted text-[0.9rem] mb-6 leading-relaxed">
                  With over 15 years of experience, Dr. Hittisha specializes in decoding complex life patterns through Numerology and Lal Kitab. She has helped thousands of clients overcome karmic blockages, secure financial stability, and find hidden opportunities using practical, low-cost remedies.
                </p>
                <div className="flex flex-wrap gap-2 justify-start mb-6">
                  <span className="bg-accent-glow/10 text-accent-glow py-1 px-3 rounded-full text-[0.8rem] border border-accent-glow/30">Numerology</span>
                  <span className="bg-accent-glow/10 text-accent-glow py-1 px-3 rounded-full text-[0.8rem] border border-accent-glow/30">Lal Kitab</span>
                  <span className="bg-accent-glow/10 text-accent-glow py-1 px-3 rounded-full text-[0.8rem] border border-accent-glow/30">Vastu</span>
                </div>
                <Link href="/booking" className="btn btn-outline inline-block mt-4">Book Session</Link>
              </div>
            </div>
            
            <div className="flex flex-col bg-transparent shadow-none fade-in">
              <div className="w-full h-[400px] rounded-xl bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=600')" }}></div>
              <div className="text-left py-8">
                <h3 className="text-[1.6rem] text-accent-gold mb-2 font-heading font-bold">Nishant Surani</h3>
                <p className="text-accent-gold mb-4 font-medium">Master Astrologer & Gemologist</p>
                <p className="text-text-muted text-[0.9rem] mb-6 leading-relaxed">
                  Nishant brings a modern, analytical approach to traditional astrology. He focuses on career guidance, relationship compatibility, and gemstone recommendations. His precise chart readings provide clients with actionable timelines for making critical life and business decisions.
                </p>
                <div className="flex flex-wrap gap-2 justify-start mb-6">
                  <span className="bg-accent-glow/10 text-accent-glow py-1 px-3 rounded-full text-[0.8rem] border border-accent-glow/30">Career Astrology</span>
                  <span className="bg-accent-glow/10 text-accent-glow py-1 px-3 rounded-full text-[0.8rem] border border-accent-glow/30">Gemstones</span>
                  <span className="bg-accent-glow/10 text-accent-glow py-1 px-3 rounded-full text-[0.8rem] border border-accent-glow/30">Relationships</span>
                </div>
                <Link href="/booking" className="btn btn-outline inline-block mt-4">Book Session</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
