import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { sendWaitlistEmail } from '@/lib/emailConfig';

export default function WaitlistPopup() {
  const [show, setShow] = useState(false);
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const dismissed = sessionStorage.getItem('darc_waitlist_dismissed');
    if (!dismissed) {
      const t = setTimeout(() => setShow(true), 5000);
      return () => clearTimeout(t);
    }
  }, []);

  const dismiss = () => {
    sessionStorage.setItem('darc_waitlist_dismissed', '1');
    setShow(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await sendWaitlistEmail({ email });
      setDone(true);
      setTimeout(dismiss, 2500);
    } catch (err) {
      console.error('Waitlist error:', err);
      // Still mark as done even if email fails
      setDone(true);
      setTimeout(dismiss, 2500);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-ink/60 backdrop-blur-sm"
          onClick={(e) => { if (e.target === e.currentTarget) dismiss(); }}
        >
          <motion.div
            initial={{ scale: 0.95, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.97, opacity: 0 }}
            className="bg-ivory border border-taupe/30 shadow-2xl p-8 md:p-12 max-w-md w-full relative"
          >
            <button onClick={dismiss} className="absolute top-4 right-4 text-ink/30 hover:text-ink transition-colors">
              <X className="w-4 h-4" />
            </button>

            <div className="text-center">
              <p className="font-body text-[9px] tracking-[0.5em] uppercase text-gold mb-4">New Drop Alert</p>
              <h3 className="font-heading text-2xl md:text-3xl text-ink mb-3 leading-tight">
                Be First to Shop<br />the Next PROWL BAE
              </h3>
              <p className="font-body text-[12px] text-ink/50 leading-relaxed mb-8">
                A new edition is coming. Join the list for exclusive early access, launch discounts, and behind-the-scenes from Ms. Wonu.
              </p>
              {done ? (
                <p className="font-body text-sm text-gold font-medium">✦ You're on the list. Welcome to the tribe!</p>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                  <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Enter your email address" required
                    className="bg-white border border-taupe/40 px-4 py-3 font-body text-sm text-ink placeholder-ink/30 focus:outline-none focus:border-gold/60 transition-colors w-full" />
                  <button type="submit"
                    className="bg-ink text-ivory font-body text-[11px] tracking-[0.3em] uppercase py-3.5 font-medium hover:bg-ink/85 transition-colors">
                    Join the Waitlist
                  </button>
                  <button type="button" onClick={dismiss} className="font-body text-[11px] text-ink/30 hover:text-ink/60 transition-colors tracking-wider">
                    No thanks
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}