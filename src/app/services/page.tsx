import Link from 'next/link';

export default function Services() {
  return (
    <main>
      {/* Page Header */}
      <section className="py-16 pb-8 border-b border-white/5">
        <div className="w-[90%] max-w-[1200px] mx-auto text-center fade-in">
          <h1 className="text-4xl md:text-[3rem] leading-[1.2] mb-6 font-heading font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-accent-gold drop-shadow-[0_0_30px_rgba(201,161,74,0.3)]">
            Cosmic Consultations
          </h1>
          <p className="text-base md:text-[1.2rem] text-text-muted m-0 font-light tracking-[2px]">
            Bespoke spiritual services to unblock your path to success.
          </p>
        </div>
      </section>

      {/* Services List */}
      <section className="py-24 pt-16">
        <div className="w-[90%] max-w-[1200px] mx-auto">
          <div className="flex flex-col gap-12">
            
            {/* Numerology */}
            <div className="flex flex-col md:flex-row gap-8 bg-[#15163a]/40 border border-white/5 rounded-xl p-6 md:p-12 items-center even:md:flex-row-reverse fade-in">
              <div className="flex-1 w-full h-[300px] rounded-lg bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1542475769-d9711736ad97?auto=format&fit=crop&q=80&w=800')" }}></div>
              <div className="flex-[1.5]">
                <h2 className="text-[2rem] font-heading text-accent-gold font-bold mb-2">Numerology Consultation</h2>
                <h4 className="text-text-muted font-body mb-4 font-normal">Expert: Dr. Hittisha</h4>
                <div className="inline-block bg-accent-gold/10 text-accent-gold py-2 px-4 rounded font-semibold text-[1.2rem] mb-6 border border-accent-gold/30">
                  $149 / Session
                </div>
                <p className="text-text-muted text-[0.95rem] mb-6 leading-relaxed">
                  Your birth date and name hold a numerical frequency that dictates your destiny. Understanding your core numbers helps in making critical life decisions regarding career switches, investments, and marriage.
                </p>
                <ul className="list-none mb-8 text-text-light">
                  <li className="mb-2 relative pl-6 before:content-['✨'] before:absolute before:left-0 before:text-accent-gold md:text-[0.95rem]">Name correction for luck enhancement</li>
                  <li className="mb-2 relative pl-6 before:content-['✨'] before:absolute before:left-0 before:text-accent-gold md:text-[0.95rem]">Lucky numbers, colors, and dates</li>
                  <li className="mb-2 relative pl-6 before:content-['✨'] before:absolute before:left-0 before:text-accent-gold md:text-[0.95rem]">Career path identification based on lifepath number</li>
                </ul>
                <Link href="/booking" className="btn btn-primary">Book Now</Link>
              </div>
            </div>

            {/* Lal Kitab */}
            <div className="flex flex-col md:flex-row gap-8 bg-[#15163a]/40 border border-white/5 rounded-xl p-6 md:p-12 items-center even:md:flex-row-reverse fade-in">
              <div className="flex-1 w-full h-[300px] rounded-lg bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&q=80&w=800')" }}></div>
              <div className="flex-[1.5]">
                <h2 className="text-[2rem] font-heading text-accent-gold font-bold mb-2">Lal Kitab Remedies</h2>
                <h4 className="text-text-muted font-body mb-4 font-normal">Expert: Dr. Hittisha</h4>
                <div className="inline-block bg-accent-gold/10 text-accent-gold py-2 px-4 rounded font-semibold text-[1.2rem] mb-6 border border-accent-gold/30">
                  $199 / Session
                </div>
                <p className="text-text-muted text-[0.95rem] mb-6 leading-relaxed">
                  Lal Kitab offers simple, non-ritualistic remedies for complex life problems. By analyzing the planetary positions in your horoscope, we prescribe highly effective karmic actions that shift the timeline of malefic planets.
                </p>
                <ul className="list-none mb-8 text-text-light">
                  <li className="mb-2 relative pl-6 before:content-['✨'] before:absolute before:left-0 before:text-accent-gold md:text-[0.95rem]">Overcome sudden financial losses</li>
                  <li className="mb-2 relative pl-6 before:content-['✨'] before:absolute before:left-0 before:text-accent-gold md:text-[0.95rem]">Fast dispute resolution strategies</li>
                  <li className="mb-2 relative pl-6 before:content-['✨'] before:absolute before:left-0 before:text-accent-gold md:text-[0.95rem]">Mitigate ancestral karmic debts</li>
                </ul>
                <Link href="/booking" className="btn btn-primary">Book Now</Link>
              </div>
            </div>

            {/* Vastu */}
            <div className="flex flex-col md:flex-row gap-8 bg-[#15163a]/40 border border-white/5 rounded-xl p-6 md:p-12 items-center even:md:flex-row-reverse fade-in">
              <div className="flex-1 w-full h-[300px] rounded-lg bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=800')" }}></div>
              <div className="flex-[1.5]">
                <h2 className="text-[2rem] font-heading text-accent-gold font-bold mb-2">Vastu Consultation</h2>
                <h4 className="text-text-muted font-body mb-4 font-normal">Expert: Dr. Hittisha</h4>
                <div className="inline-block bg-accent-gold/10 text-accent-gold py-2 px-4 rounded font-semibold text-[1.2rem] mb-6 border border-accent-gold/30">
                  $299 / Assessment
                </div>
                <p className="text-text-muted text-[0.95rem] mb-6 leading-relaxed">
                  The structural energy of your living and workspace significantly impacts your wealth and health. Through Vastu Shastra, we map the directional geometry of your space to ensure maximum flow of positive cosmic energy.
                </p>
                <ul className="list-none mb-8 text-text-light">
                  <li className="mb-2 relative pl-6 before:content-['✨'] before:absolute before:left-0 before:text-accent-gold md:text-[0.95rem]">Home & Office blueprint analysis</li>
                  <li className="mb-2 relative pl-6 before:content-['✨'] before:absolute before:left-0 before:text-accent-gold md:text-[0.95rem]">Remedies without demolition</li>
                  <li className="mb-2 relative pl-6 before:content-['✨'] before:absolute before:left-0 before:text-accent-gold md:text-[0.95rem]">Color optimization and element balancing</li>
                </ul>
                <Link href="/booking" className="btn btn-primary">Book Now</Link>
              </div>
            </div>

            {/* Career Guidance */}
            <div className="flex flex-col md:flex-row gap-8 bg-[#15163a]/40 border border-white/5 rounded-xl p-6 md:p-12 items-center even:md:flex-row-reverse fade-in">
              <div className="flex-1 w-full h-[300px] rounded-lg bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=800')" }}></div>
              <div className="flex-[1.5]">
                <h2 className="text-[2rem] font-heading text-accent-gold font-bold mb-2">Career & Wealth Astrology</h2>
                <h4 className="text-text-muted font-body mb-4 font-normal">Expert: Nishant Surani</h4>
                <div className="inline-block bg-accent-gold/10 text-accent-gold py-2 px-4 rounded font-semibold text-[1.2rem] mb-6 border border-accent-gold/30">
                  $149 / Session
                </div>
                <p className="text-text-muted text-[0.95rem] mb-6 leading-relaxed">
                  Stuck in your job? Looking to start a business? Analyze the 10th house of your chart to discover what profession guarantees success and fame. Get precise timeline predictions for promotions and wealth creation.
                </p>
                <ul className="list-none mb-8 text-text-light">
                  <li className="mb-2 relative pl-6 before:content-['✨'] before:absolute before:left-0 before:text-accent-gold md:text-[0.95rem]">Job vs. Business compatibility</li>
                  <li className="mb-2 relative pl-6 before:content-['✨'] before:absolute before:left-0 before:text-accent-gold md:text-[0.95rem]">Timeline mapping for financial peaks</li>
                  <li className="mb-2 relative pl-6 before:content-['✨'] before:absolute before:left-0 before:text-accent-gold md:text-[0.95rem]">Custom gemstone recommendations for ambition</li>
                </ul>
                <Link href="/booking" className="btn btn-primary">Book Now</Link>
              </div>
            </div>

            {/* Relationship Guidance */}
            <div className="flex flex-col md:flex-row gap-8 bg-[#15163a]/40 border border-white/5 rounded-xl p-6 md:p-12 items-center even:md:flex-row-reverse fade-in">
              <div className="flex-1 w-full h-[300px] rounded-lg bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1511216335778-7cb8f49fa7a3?auto=format&fit=crop&q=80&w=800')" }}></div>
              <div className="flex-[1.5]">
                <h2 className="text-[2rem] font-heading text-accent-gold font-bold mb-2">Relationship Guidance</h2>
                <h4 className="text-text-muted font-body mb-4 font-normal">Expert: Nishant Surani</h4>
                <div className="inline-block bg-accent-gold/10 text-accent-gold py-2 px-4 rounded font-semibold text-[1.2rem] mb-6 border border-accent-gold/30">
                  $149 / Session
                </div>
                <p className="text-text-muted text-[0.95rem] mb-6 leading-relaxed">
                  Navigate the complexities of love and marriage safely. By comparing astrological charts (Kundali matching), we analyze the crucial factors determining compatibility, communication, and long-term happiness.
                </p>
                <ul className="list-none mb-8 text-text-light">
                  <li className="mb-2 relative pl-6 before:content-['✨'] before:absolute before:left-0 before:text-accent-gold md:text-[0.95rem]">Pre-marital chart compatibility</li>
                  <li className="mb-2 relative pl-6 before:content-['✨'] before:absolute before:left-0 before:text-accent-gold md:text-[0.95rem]">Resolving ongoing marital conflicts</li>
                  <li className="mb-2 relative pl-6 before:content-['✨'] before:absolute before:left-0 before:text-accent-gold md:text-[0.95rem]">Identifying favorable periods for marriage</li>
                </ul>
                <Link href="/booking" className="btn btn-primary">Book Now</Link>
              </div>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
}
