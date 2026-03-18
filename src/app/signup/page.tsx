import Link from 'next/link';

export default function Signup() {
  return (
    <main className="min-h-[calc(100vh-80px)] flex items-center justify-center py-24 fade-in">
      <div className="w-[90%] max-w-[500px] bg-[#15163a]/60 border border-accent-glow/30 rounded-[15px] p-8 sm:p-12 backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
        <h1 className="text-3xl mb-2 font-heading font-bold text-accent-gold text-center">
          Join the Cosmos
        </h1>
        <p className="text-text-muted text-center mb-8">Create your Hexglow account.</p>
        
        <form>
          <div className="mb-6">
            <label className="block mb-2 text-accent-gold font-medium">Full Name</label>
            <input type="text" required className="w-full p-4 bg-[#0b0c2a]/80 border border-white/10 rounded-lg text-white font-body focus:outline-none focus:border-accent-gold transition-colors" />
          </div>
          <div className="mb-6">
            <label className="block mb-2 text-accent-gold font-medium">Email Address</label>
            <input type="email" required className="w-full p-4 bg-[#0b0c2a]/80 border border-white/10 rounded-lg text-white font-body focus:outline-none focus:border-accent-gold transition-colors" />
          </div>
          <div className="mb-8">
            <label className="block mb-2 text-accent-gold font-medium">Password</label>
            <input type="password" required className="w-full p-4 bg-[#0b0c2a]/80 border border-white/10 rounded-lg text-white font-body focus:outline-none focus:border-accent-gold transition-colors" />
          </div>
          
          <button type="submit" className="btn btn-primary w-full border-none !py-4 text-[1rem]">Sign Up</button>
        </form>
        
        <p className="text-center text-text-muted mt-6">
          Already have an account? <Link href="/login" className="text-accent-gold hover:underline">Sign in</Link>
        </p>
      </div>
    </main>
  );
}
