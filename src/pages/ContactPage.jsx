import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Navbar from '../components/darc/Navbar';
import Footer from '../components/darc/Footer';
import { MessageCircle, Globe, Package } from 'lucide-react';
import { sendContactEmail } from '../lib/emailConfig';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', message: '', interest: 'General' });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setError('');
    try {
      await sendContactEmail(form);
      setSent(true);
    } catch (err) {
      setError('Failed to send message. Please try again or DM us on TikTok/Instagram.');
      console.error('Email error:', err);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="bg-ivory min-h-screen">
      <Navbar/>
      <div className="pt-28 pb-24 px-4 md:px-8 max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="mb-16">
          <p className="font-body text-[9px] tracking-[0.55em] uppercase text-gold mb-3">Get in Touch</p>
          <h1 className="font-heading text-4xl md:text-6xl text-ink">Contact Us</h1>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          {/* Info */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.1 }}>
            <div className="space-y-8">
              {[
                { icon: MessageCircle, title: 'DM for Custom Orders', desc: 'Looking for a custom color, size, or personalization? DM us on TikTok or Instagram. We love making special requests happen.', link: { label: '@darcagain on TikTok', href: 'https://tiktok.com/@darcagain' } },
                { icon: Globe, title: 'International Orders', desc: 'We ship worldwide. For large international orders or bulk inquiries, reach out directly and we\'ll arrange the best shipping option for you.', link: null },
                { icon: Package, title: 'Order Support', desc: 'For tracking, exchanges, or returns, send us a message with your order number. We typically respond within 24 hours.', link: null },
              ].map(({ icon: Icon, title, desc, link }) => (
                <div key={title} className="flex gap-4">
                  <Icon className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-heading text-sm tracking-wider text-ink mb-2">{title}</h3>
                    <p className="font-body text-sm text-ink/50 leading-relaxed mb-2">{desc}</p>
                    {link && <a href={link.href} target="_blank" rel="noopener noreferrer" className="font-body text-xs tracking-wider uppercase text-gold hover:text-gold-dark transition-colors">{link.label}</a>}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Form */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.2 }}>
            {sent ? (
              <div className="flex flex-col items-center justify-center h-full text-center py-12">
                <span className="text-gold text-4xl mb-4">✦</span>
                <h3 className="font-heading text-2xl text-ink mb-3">Message Received</h3>
                <p className="font-body text-sm text-ink/50">We'll be in touch soon, darling.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {error && (
                  <div className="bg-red-50 border border-red-200 rounded px-4 py-3 text-sm text-red-700">
                    {error}
                  </div>
                )}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="font-body text-[10px] tracking-[0.3em] uppercase text-ink/40 block mb-2">Name</label>
                    <input type="text" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                      className="w-full bg-white dark:bg-zinc-800 border border-taupe/40 px-4 py-3 font-body text-sm text-ink placeholder-ink/25 focus:outline-none focus:border-gold/60 transition-colors" />
                  </div>
                  <div>
                    <label className="font-body text-[10px] tracking-[0.3em] uppercase text-ink/40 block mb-2">Email</label>
                    <input type="email" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                      className="w-full bg-white dark:bg-zinc-800 border border-taupe/40 px-4 py-3 font-body text-sm text-ink placeholder-ink/25 focus:outline-none focus:border-gold/60 transition-colors" />
                  </div>
                </div>
                <div>
                  <label className="font-body text-[10px] tracking-[0.3em] uppercase text-ink/40 block mb-2">Topic</label>
                  <select value={form.interest} onChange={e => setForm({ ...form, interest: e.target.value })}
                    className="w-full bg-white dark:bg-zinc-800 border border-taupe/40 px-4 py-3 font-body text-sm text-ink focus:outline-none focus:border-gold/60 transition-colors appearance-none cursor-pointer">
                    {['General', 'Order Support', 'Custom Order', 'International Shipping', 'Wholesale'].map(o => <option key={o}>{o}</option>)}
                  </select>
                </div>
                <div>
                  <label className="font-body text-[10px] tracking-[0.3em] uppercase text-ink/40 block mb-2">Message</label>
                  <textarea required value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} rows={5}
                    className="w-full bg-white dark:bg-zinc-800 border border-taupe/40 px-4 py-3 font-body text-sm text-ink placeholder-ink/25 focus:outline-none focus:border-gold/60 transition-colors resize-none" />
                </div>
                <button type="submit" disabled={sending}
                  className="w-full bg-ink text-ivory font-body text-[11px] tracking-[0.3em] uppercase py-4 hover:bg-ink/80 transition-colors disabled:opacity-60">
                  {sending ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
      <Footer />
    </div>
  );
}