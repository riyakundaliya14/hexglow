import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center py-6 border-b border-white/5 backdrop-blur-md sticky top-0 z-50 bg-[#0B0C2A]/80">
      <div className="w-[90%] max-w-[1200px] mx-auto flex justify-between items-center">
        <Link href="/" className="font-heading text-3xl font-bold tracking-[2px] text-text-light" style={{ textShadow: '0 0 10px rgba(201, 161, 74, 0.5)' }}>
          HEXGLOW
        </Link>
        <ul className="hidden md:flex gap-8 list-none m-0 p-0">
          <li><Link href="/" className="text-[0.95rem] font-medium uppercase tracking-[1px] hover:text-accent-gold transition-colors block">Home</Link></li>
          <li><Link href="/about" className="text-[0.95rem] font-medium uppercase tracking-[1px] hover:text-accent-gold transition-colors block">About</Link></li>
          <li><Link href="/services" className="text-[0.95rem] font-medium uppercase tracking-[1px] hover:text-accent-gold transition-colors block">Services</Link></li>
          <li><Link href="/shop" className="text-[0.95rem] font-medium uppercase tracking-[1px] hover:text-accent-gold transition-colors block">Shop</Link></li>
          <li><Link href="/blog" className="text-[0.95rem] font-medium uppercase tracking-[1px] hover:text-accent-gold transition-colors block">Blog</Link></li>
        </ul>
        <Link href="/booking" className="btn btn-outline py-2 px-[1.2rem] text-[0.8rem]">
          Book Consult
        </Link>
      </div>
    </nav>
  );
}
