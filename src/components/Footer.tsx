import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[#050614] py-16 pb-8 border-t border-accent-glow/20">
      <div className="w-[90%] max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <h3 className="font-heading text-2xl font-bold tracking-[2px] text-text-light mb-6" style={{ textShadow: '0 0 10px rgba(201, 161, 74, 0.5)' }}>HEXGLOW</h3>
            <p className="text-text-muted text-[0.9rem] leading-relaxed">Combining ancient astrology with modern life guidance. Align your energy with the universe.</p>
          </div>
          
          <div>
            <h4 className="text-white text-[1.2rem] font-heading mb-6">Quick Links</h4>
            <ul className="m-0 p-0 list-none text-[1rem]">
              <li className="mb-[0.8rem]"><Link href="/about" className="text-text-muted hover:text-accent-gold hover:pl-[5px] transition-all">About Us</Link></li>
              <li className="mb-[0.8rem]"><Link href="/shop" className="text-text-muted hover:text-accent-gold hover:pl-[5px] transition-all">Shop</Link></li>
              <li className="mb-[0.8rem]"><Link href="/blog" className="text-text-muted hover:text-accent-gold hover:pl-[5px] transition-all">Blog</Link></li>
              <li className="mb-[0.8rem]"><Link href="/contact" className="text-text-muted hover:text-accent-gold hover:pl-[5px] transition-all">Contact</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white text-[1.2rem] font-heading mb-6">Services</h4>
            <ul className="m-0 p-0 list-none text-[1rem]">
              <li className="mb-[0.8rem]"><Link href="/services" className="text-text-muted hover:text-accent-gold hover:pl-[5px] transition-all">Numerology</Link></li>
              <li className="mb-[0.8rem]"><Link href="/services" className="text-text-muted hover:text-accent-gold hover:pl-[5px] transition-all">Lal Kitab Remedies</Link></li>
              <li className="mb-[0.8rem]"><Link href="/services" className="text-text-muted hover:text-accent-gold hover:pl-[5px] transition-all">Vastu Consultation</Link></li>
              <li className="mb-[0.8rem]"><Link href="/services" className="text-text-muted hover:text-accent-gold hover:pl-[5px] transition-all">Career Guidance</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white text-[1.2rem] font-heading mb-6">Newsletter</h4>
            <p className="text-text-muted text-[0.9rem] mb-4">Get cosmic insights delivered to your inbox.</p>
            <form className="flex gap-2">
              <input type="email" placeholder="Your email address" className="p-[0.8rem] rounded border-none focus:outline-none focus:ring-1 focus:ring-accent-gold bg-white/10 flex-1 text-white" />
              <button type="submit" className="btn btn-primary !p-[0.8rem] !rounded text-[inherit]">Subscribe</button>
            </form>
          </div>
        </div>
        
        <div className="text-center pt-8 border-t border-white/5 text-text-muted text-[0.9rem]">
          <p>&copy; {new Date().getFullYear()} Hexglow. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
