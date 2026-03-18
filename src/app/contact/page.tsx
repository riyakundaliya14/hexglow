'use client';

export default function Contact() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Message sent successfully! We will get back to you soon.');
  };

  return (
    <main>
      {/* Page Header */}
      <section className="py-16 pb-8 border-b border-white/5">
        <div className="w-[90%] max-w-[1200px] mx-auto text-center fade-in">
          <h1 className="text-4xl md:text-[3rem] leading-[1.2] mb-6 font-heading font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-accent-gold drop-shadow-[0_0_30px_rgba(201,161,74,0.3)]">
            Connect With the Cosmos
          </h1>
          <p className="text-base md:text-[1.2rem] text-text-muted m-0 font-light tracking-[2px]">
            Reach out for inquiries, support, or partnership opportunities.
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-24 pt-16">
        <div className="w-[90%] max-w-[1200px] mx-auto fade-in">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
            
            {/* Contact Info */}
            <div className="bg-[#15163a]/40 p-12 rounded-xl border border-white/5">
              <h3 className="font-heading text-[1.8rem] text-accent-gold mb-8 font-bold">Our Sanctuary</h3>
              
              <div className="mb-6">
                <h4 className="text-white text-[1.1rem] mb-2 font-semibold">📍 Location</h4>
                <p className="text-text-muted leading-relaxed">108 Celestial Avenue<br />Mumbai, Maharashtra 400001<br />India</p>
              </div>
              
              <div className="mb-6">
                <h4 className="text-white text-[1.1rem] mb-2 font-semibold">📱 WhatsApp Support</h4>
                <p className="text-text-muted">+91 98765 43210</p>
              </div>
              
              <div className="mb-10">
                <h4 className="text-white text-[1.1rem] mb-2 font-semibold">✉️ Email</h4>
                <p className="text-text-muted">cosmic@hexglow.com</p>
              </div>
              
              <a href="https://wa.me/919876543210" target="_blank" rel="noreferrer" className="btn btn-outline block w-full text-center border-[#25D366] text-[#25D366] hover:bg-[#25D366]/10 hover:shadow-[0_0_15px_rgba(37,211,102,0.2)]">
                Chat on WhatsApp
              </a>
            </div>

            {/* Contact Form */}
            <div>
              <form onSubmit={handleSubmit} className="bg-[#15163a]/20 p-8 rounded-xl border border-white/5">
                <div className="mb-6">
                  <label className="block mb-2 text-accent-gold font-medium">Your Name</label>
                  <input type="text" required className="w-full p-4 bg-[#0b0c2a]/80 border border-white/10 rounded-lg text-white font-body focus:outline-none focus:border-accent-gold transition-colors" />
                </div>
                
                <div className="mb-6">
                  <label className="block mb-2 text-accent-gold font-medium">Email Address</label>
                  <input type="email" required className="w-full p-4 bg-[#0b0c2a]/80 border border-white/10 rounded-lg text-white font-body focus:outline-none focus:border-accent-gold transition-colors" />
                </div>
                
                <div className="mb-8">
                  <label className="block mb-2 text-accent-gold font-medium">Message</label>
                  <textarea rows={5} required className="w-full p-4 bg-[#0b0c2a]/80 border border-white/10 rounded-lg text-white font-body resize-y focus:outline-none focus:border-accent-gold transition-colors"></textarea>
                </div>
                
                <button type="submit" className="btn btn-primary w-full border-none !py-4 text-[1rem]">Send Message</button>
              </form>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
}
