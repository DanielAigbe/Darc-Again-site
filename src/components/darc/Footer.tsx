import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Mail, MessageCircle } from 'lucide-react';
import { sendWaitlistEmail } from '@/lib/emailConfig';

const TikTokIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.2 8.2 0 004.79 1.52V6.76a4.85 4.85 0 01-1.02-.07z"/>
  </svg>
);

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-4 h-4">
    <rect x="2" y="2" width="20" height="20" rx="5"/>
    <circle cx="12" cy="12" r="4"/>
    <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/>
  </svg>
);

export default function Footer() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSignup = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await sendWaitlistEmail({ email });
      setSubmitted(true);
      setEmail('');
    } catch (err) {
      console.error('Waitlist signup error:', err);
      // Still mark as submitted even if email fails (graceful fallback)
      setSubmitted(true);
      setEmail('');
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer className="bg-ink text-ivory/70">
      {/* Ticker */}
      <div className="border-b border-ivory/8 py-3.5 overflow-hidden">
        <div className="animate-ticker flex whitespace-nowrap">
          {['Worldwide Delivery 🌍', 'Handcrafted with Care', 'PROWL BAE Collection', 'DM for Custom Orders', 'Secure Checkout', 'Shopped in 20+ Countries', 'Luxury Packaging Included'].concat(
            ['Worldwide Delivery 🌍', 'Handcrafted with Care', 'PROWL BAE Collection', 'DM for Custom Orders', 'Secure Checkout', 'Shopped in 20+ Countries', 'Luxury Packaging Included']
          ).map((item, i) => (
            <span key={i} className="font-body text-[9px] tracking-[0.35em] uppercase text-ivory/40 mx-10 shrink-0">{item}</span>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-8 py-16 grid grid-cols-1 md:grid-cols-12 gap-12">
        {/* Brand col */}
        <div className="md:col-span-4">
          <Link to="/" className="inline-block mb-1">
            <span className="font-heading text-2xl tracking-[0.15em] text-ivory">DARĆ AGAIN</span>
          </Link>
          <p className="font-body text-[9px] tracking-[0.45em] uppercase text-gold/70 mb-6">Timeless Elegance</p>
          <p className="font-body text-[13px] text-ivory/45 leading-relaxed mb-8 max-w-xs">
            Luxury designer-inspired handbags for the woman who moves through the world with intention. Founded by Ms. Wonu. Shipped to fashion lovers worldwide.
          </p>
          <div className="flex items-center gap-5">
            <a href="https://tiktok.com/@darcagain" target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 text-ivory/50 hover:text-gold transition-colors font-body text-[11px] tracking-wider">
              <TikTokIcon /> TikTok
            </a>
            <a href="https://www.instagram.com/shopdarcagain?igsh=am9lc2VrNnVqNTF1" target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 text-ivory/50 hover:text-gold transition-colors font-body text-[11px] tracking-wider">
              <InstagramIcon /> Instagram
            </a>
            <a href="https://wa.me/2348000000000" target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 text-ivory/50 hover:text-gold transition-colors font-body text-[11px] tracking-wider">
              <MessageCircle className="w-4 h-4" /> WhatsApp
            </a>
          </div>
        </div>

        {/* Shop Links */}
        <div className="md:col-span-2 md:col-start-6">
          <h4 className="font-body text-[10px] tracking-[0.35em] uppercase text-gold/80 mb-6">Shop</h4>
          <ul className="space-y-3">
            {[['All Bags', '/shop'], ['PROWL BAE', '/collections/prowl-bae'], ['New Arrivals', '/shop'], ['Best Sellers', '/shop'], ['Gift Sets', '/shop']].map(([label, to]) => (
              <li key={label}><Link to={to} className="font-body text-[13px] text-ivory/45 hover:text-ivory transition-colors">{label}</Link></li>
            ))}
          </ul>
        </div>

        {/* Help Links */}
        <div className="md:col-span-2">
          <h4 className="font-body text-[10px] tracking-[0.35em] uppercase text-gold/80 mb-6">Help</h4>
          <ul className="space-y-3">
            {[['About Us', '/about'], ['Contact', '/contact'], ['Shipping Info', '/contact'], ['Returns Policy', '/contact'], ['Order via DM', '/contact']].map(([label, to]) => (
              <li key={label}><Link to={to} className="font-body text-[13px] text-ivory/45 hover:text-ivory transition-colors">{label}</Link></li>
            ))}
          </ul>
        </div>

        {/* Newsletter */}
        <div className="md:col-span-3 md:col-start-10">
          <h4 className="font-body text-[10px] tracking-[0.35em] uppercase text-gold/80 mb-3">Join the DARĆ Tribe</h4>
          <p className="font-body text-[12px] text-ivory/40 mb-5 leading-relaxed">Be first to shop new drops, get exclusive discounts, and styling tips from Ms. Wonu.</p>
          {submitted ? (
            <p className="font-body text-sm text-gold">Welcome to the tribe ✦</p>
          ) : (
            <form onSubmit={handleSignup} className="space-y-2.5">
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="your@email.com" required
                className="w-full bg-ivory/5 border border-ivory/15 px-4 py-3 font-body text-[13px] text-ivory placeholder-ivory/25 focus:outline-none focus:border-gold/60 transition-colors" />
              <button type="submit" disabled={loading} className="w-full bg-gold text-ink font-body text-[11px] tracking-[0.25em] uppercase font-semibold py-3 hover:bg-gold-light transition-colors disabled:opacity-60">
                {loading ? 'Subscribing...' : 'Subscribe'}
              </button>
            </form>
          )}
          <p className="font-body text-[11px] text-ivory/25 mt-5 leading-relaxed">
            📩 DM for custom &amp; international orders<br />
            🌍 7-day return policy (defects)
          </p>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-ivory/8 px-6 md:px-8 py-5 max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="font-body text-[11px] text-ivory/25 tracking-wider">© {new Date().getFullYear()} DARĆ AGAIN. All rights reserved. Black-owned · Lagos &amp; Worldwide.</p>
        <div className="flex items-center gap-2 flex-wrap justify-center">
          {['Paystack', 'Flutterwave', 'PayPal', 'Stripe', '🔒 Secure'].map(badge => (
            <span key={badge} className="font-body text-[9px] tracking-wider uppercase border border-ivory/10 text-ivory/25 px-2.5 py-1">{badge}</span>
          ))}
        </div>
      </div>
    </footer>
  );
}